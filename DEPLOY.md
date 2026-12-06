# Guide de déploiement Production — HS-Trade & Logistics (`hstradings.com`)

Ce guide décrit le déploiement complet en production avec Docker Compose (`mysql`, `backend` Spring Boot, `frontend` Angular + Nginx) sur le domaine **`hstradings.com`**.

---

## 1. Prérequis

- Docker Engine & Docker Compose v2 (`docker compose version`)
- Domaine `hstradings.com` et `www.hstradings.com` pointant vers l'IP publique du serveur (enregistrements DNS `A`)
- Ports `80` et `443` ouverts sur le pare-feu (`ufw allow 80,443/tcp`)

---

## 2. Configuration des variables d'environnement

Copiez le modèle à la racine du projet et renseignez des secrets forts :

```bash
cp .env.example .env
chmod 600 .env
```

Générez un secret JWT sécurisé (≥ 32 caractères) :

```bash
openssl rand -base64 48
```

Vérifiez dans `.env` :
- `SPRING_PROFILES_ACTIVE=prod`
- `MYSQL_ROOT_PASSWORD`, `MYSQL_PASSWORD`, `ADMIN_PASSWORD` (mots de passe robustes)
- `JWT_SECRET` (généré ci-dessus)
- `ALLOWED_ORIGINS=https://hstradings.com,https://www.hstradings.com`
- `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM`, `MAIL_TO=contact@hstradings.com`

---

## 3. Tester le build Docker complet en local

Dans `.env` local de test, définissez temporairement :
```dotenv
ALLOWED_ORIGINS=http://localhost:8081,http://localhost
HTTP_PORT=8081
```

Puis lancez la stack complète :

```bash
docker compose -f docker-compose.prod.yml up -d --build
```

Vérifiez l'état de santé des 3 services (`healthy`) :

```bash
docker compose -f docker-compose.prod.yml ps
```

Testez les endpoints via le reverse proxy Nginx :

```bash
curl -s http://localhost:8081/api/health
# Attendu : {"status":"UP","timestamp":"..."}

curl -I http://localhost:8081/services
# Attendu : HTTP/1.1 200 OK (routage SPA Angular)
```

Pour arrêter le test local :

```bash
docker compose -f docker-compose.prod.yml down
```

> **En cas d'erreur `Access denied for user 'hstrade'` au démarrage :** MySQL n'applique `MYSQL_USER` / `MYSQL_PASSWORD` qu'à la création initiale du volume. Si vous avez changé `MYSQL_PASSWORD` dans `.env` après un premier lancement (ou remplacé les valeurs `CHANGE_ME_*`), réinitialisez le volume puis relancez :
> ```bash
> docker compose -f docker-compose.prod.yml down -v
> docker compose -f docker-compose.prod.yml up -d --build
> ```

---

## 4. Déploiement sur serveur VPS Linux

### 4.1 Lancer les conteneurs derrière le proxy SSL de l'hôte

Sur le VPS, configurez `HTTP_PORT=8081` dans `.env` (afin que Nginx sur l'hôte gère le port `80`/`443` et les certificats SSL) et `ALLOWED_ORIGINS=https://hstradings.com,https://www.hstradings.com` :

```bash
docker compose -f docker-compose.prod.yml up -d --build
docker compose -f docker-compose.prod.yml ps
```

> **Sécurité :** Le port MySQL `3306` n'est pas exposé vers l'extérieur — `mysql` communique uniquement sur le réseau privé Docker `hstrade-internal`. Le backend `8080` n'est exposé qu'à Nginx interne.

### 4.2 Configurer HTTPS avec Nginx (hôte) + Certbot / Let's Encrypt

Installez Nginx et Certbot sur le VPS (Ubuntu / Debian) :

```bash
sudo apt update && sudo apt install -y nginx certbot python3-certbot-nginx
```

Créez `/etc/nginx/sites-available/hstradings.com` :

```nginx
server {
    listen 80;
    server_name hstradings.com www.hstradings.com;

    location / {
        proxy_pass http://127.0.0.1:8081;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Activez le site et générez le certificat SSL Let's Encrypt (avec redirection automatique HTTP → HTTPS) :

```bash
sudo ln -s /etc/nginx/sites-available/hstradings.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d hstradings.com -d www.hstradings.com --redirect
```

Vérifiez le renouvellement automatique :

```bash
sudo certbot renew --dry-run
```

---

## 5. Sauvegarde & Restauration MySQL

### Sauvegarde (`mysqldump`)

```bash
mkdir -p backups
source .env
docker exec hstrade-mysql-prod mysqldump -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" --single-transaction --routines --triggers "$MYSQL_DATABASE" | gzip > "backups/hstrade-$(date +%F_%H-%M).sql.gz"
```

### Restauration

```bash
source .env
gunzip -c backups/hstrade-YYYY-MM-DD_HH-MM.sql.gz | docker exec -i hstrade-mysql-prod mysql -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE"
```

---

## 6. Commandes d'exploitation courantes

```bash
# Logs en temps réel
docker compose -f docker-compose.prod.yml logs -f backend frontend

# Mise à jour après git pull
git pull
docker compose -f docker-compose.prod.yml up -d --build

# Vérification finale en production
curl -fsS https://hstradings.com/api/health
```
