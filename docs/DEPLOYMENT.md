# Déploiement gratuit — HS-Trade & Logistics

Objectif : mettre le site en ligne avec **0 € de facturation** en utilisant uniquement des free-tiers.

## Vue d'ensemble

| Couche    | Service                | Free tier                              |
|-----------|------------------------|----------------------------------------|
| Frontend  | **Vercel**             | Illimité pour projets perso            |
| Backend   | **Render Web Service** | 750h/mois, sleep après 15 min          |
| DB        | **Aiven MySQL**        | 1 mois gratuit puis Railway free       |
| Emails    | **Brevo SMTP**         | 300 emails/jour                        |
| Domaine   | Cloudflare / Namecheap | à acheter (~10 €/an)                   |
| CI/CD     | GitHub Actions         | 2 000 min/mois                         |

## 1. Prérequis

- Repo Git (GitHub, GitLab ou Bitbucket)
- Compte Vercel, Render, Aiven, Brevo (tous gratuits à créer)

## 2. Base de données (Aiven MySQL)

1. Créer un compte sur https://aiven.io
2. Créer un service **MySQL** — plan `Startup-1` (essai 1 mois gratuit)
3. Récupérer l'URI de connexion `mysql://USER:PASS@HOST:PORT/defaultdb?ssl-mode=REQUIRED`
4. Créer la base : `CREATE DATABASE hstrade;` via la console SQL Aiven
5. Noter les identifiants pour Render.

> **Alternative gratuite à vie** : Railway MySQL, Clever Cloud, ou FreeSQLDatabase.

## 3. Backend (Render)

1. Sur https://render.com → **New → Web Service**
2. Connecter votre repo, sélectionner le dossier `backend/`
3. **Environment** : Docker (utilise `backend/Dockerfile`)
4. **Region** : Frankfurt (proche Tunisie)
5. **Instance Type** : Free
6. **Environment variables** :

   ```
   SPRING_PROFILES_ACTIVE = prod
   DATABASE_URL           = jdbc:mysql://HOST:PORT/hstrade?useSSL=true&serverTimezone=UTC
   DATABASE_USERNAME      = <aiven user>
   DATABASE_PASSWORD      = <aiven pass>
   ALLOWED_ORIGINS        = https://hstradings.com,https://www.hstradings.com
   JWT_SECRET             = <générer 32+ caractères — openssl rand -base64 48>
   ADMIN_USERNAME         = admin
   ADMIN_PASSWORD         = <mot de passe fort>
   MAIL_HOST              = smtp-relay.brevo.com
   MAIL_PORT              = 587
   MAIL_USERNAME          = <brevo login>
   MAIL_PASSWORD          = <brevo smtp key>
   MAIL_FROM              = no-reply@hstradings.com
   MAIL_TO                = contact@hstradings.com
   ```

7. **Health check path** : `/api/health`
8. Deploy → l'URL sera `https://hstrade-api.onrender.com`.

> **Notes free tier Render** : le service s'endort après 15 min d'inactivité. Le
> premier appel après réveil met ~30s. Pour l'éviter, un cron gratuit
> (Cron-Job.org ou UptimeRobot) peut pinger `/api/health` toutes les 10 min.

## 4. Frontend (Vercel)

1. Sur https://vercel.com → **New Project**
2. Importer le repo, **Root Directory = `frontend`**
3. **Framework Preset** : Angular
4. **Build Command** : `npm run build`
5. **Output Directory** : `dist/hstrade-frontend/browser`
6. **Environment variables** :

   ```
   NG_APP_API_URL = https://hstrade-api.onrender.com
   ```

   > Ou éditer `src/environments/environment.prod.ts` avec l'URL Render avant le push.

7. Deploy.

## 5. Domaine personnalisé

- Acheter `hstradings.com` (Namecheap ~10 €/an, Cloudflare ~9 €/an)
- Sur Vercel → Settings → Domains → ajouter `hstradings.com` et `www.hstradings.com`
- Sur Render → Settings → Custom Domains → ajouter `api.hstradings.com`
- Chez le registrar : ajouter les CNAME fournis par Vercel/Render

## 6. Emails (Brevo)

1. Compte Brevo (ex-Sendinblue) — plan Free (300 emails/jour)
2. **Sender & IP** → ajouter le domaine `hstradings.com` et publier les DNS (SPF, DKIM)
3. **SMTP & API** → générer une clé SMTP
4. Renseigner `MAIL_*` sur Render (voir §3)

## 7. CI/CD (optionnel)

`.github/workflows/backend.yml` :
```yaml
name: backend
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: 21 }
      - run: cd backend && mvn -B test
```

Vercel/Render se déploient automatiquement à chaque push sur `main`.

## 8. Vérifications post-déploiement

- [ ] Front accessible sur le domaine
- [ ] `curl https://api.hstradings.com/api/health` → `{ "status": "UP" }`
- [ ] Envoi d'un message via `/contact` → email reçu sur contact@hstradings.com
- [ ] Connexion admin sur `/admin/login`
- [ ] Dashboard `/admin/analytics` affiche les clics de tests

## 9. Coûts

| Poste         | Coût   |
|---------------|--------|
| Vercel        | 0 €    |
| Render        | 0 €    |
| Brevo         | 0 €    |
| Aiven (M1)    | 0 € pendant 1 mois puis basculer sur Railway (0 €) |
| Domaine .com  | ~10 €/an |
| **Total**     | **~10 €/an** |
