# Architecture — HS-Trade & Logistics

## 1. Vue d'ensemble

Application 3-tiers classique, entièrement construite avec des outils **open-source et gratuits**,
déployable sur des services free-tier (Vercel, Render, Aiven).

```
                ┌──────────────────────┐
                │   Navigateur client   │
                └──────────┬───────────┘
                           │ HTTPS
                ┌──────────▼───────────┐
                │  Angular 18 (Vercel)  │  ← SSR ready, i18n FR/EN/AR
                └──────────┬───────────┘
                           │ REST / JSON
                ┌──────────▼───────────┐
                │  Spring Boot (Render) │  ← Analytics, Contact, Admin
                └──────────┬───────────┘
                           │ JDBC
                ┌──────────▼───────────┐
                │   MySQL 8 (Aiven)     │  ← Flyway migrations
                └──────────────────────┘
```

## 2. Choix techniques (simples & gratuits)

| Besoin               | Choix                       | Pourquoi                                      |
|----------------------|-----------------------------|-----------------------------------------------|
| Framework front      | Angular 18 standalone       | Demandé par le brief, écosystème mature       |
| Style                | Tailwind + SCSS custom      | Vitesse de dev + design tokens luxe           |
| Animations           | GSAP (gratuit sans club)    | Timeline précise, scroll animations           |
| Globe 3D             | globe.gl                    | Basé Three.js, superbe rendu, prêt à l'emploi |
| Traduction           | @ngx-translate/core         | JSON simple, multilingue FR/EN/IT             |
| Framework back       | Spring Boot 3.3 + Java 21   | Demandé par le brief                          |
| ORM                  | Spring Data JPA + Hibernate | Standard, migrations Flyway                   |
| Migration DB         | Flyway community            | Gratuit, versioning SQL simple                |
| Sécurité             | Spring Security + JJWT      | JWT stateless, léger                          |
| Envoi email          | Spring Mail + SMTP Brevo    | 300 emails/jour gratuits                      |
| Rate limiting        | Bucket4j (in-memory)        | Pas besoin de Redis                           |
| Base de données      | MySQL 8                     | Demandé, largement supporté free-tier         |
| Container            | Docker + docker-compose     | Dev local reproductible                       |
| Hébergement front    | Vercel free                 | Déploiement Git auto, CDN mondial             |
| Hébergement back     | Render free                 | 750h/mois, Java supporté nativement           |
| Hébergement DB       | Aiven MySQL free (1 mois)   | Fallback : Railway ou Clever Cloud            |
| CI/CD                | GitHub Actions              | 2 000 min/mois gratuit                        |

## 3. Modèle de données

### Tables

**click_event** — chaque clic tracké côté public
| colonne       | type            | description                                |
|---------------|-----------------|--------------------------------------------|
| id            | BIGINT PK       | auto                                       |
| element_id    | VARCHAR(120)    | ex: `cta.hero.quote`                       |
| element_label | VARCHAR(255)    | texte visible                              |
| page          | VARCHAR(120)    | ex: `/services`                            |
| session_id    | VARCHAR(64)     | UUID généré côté client, stocké 30j        |
| locale        | VARCHAR(8)      | `fr`, `en`, `ar`                           |
| country       | VARCHAR(2)      | dérivé de l'IP (opt.)                      |
| user_agent    | VARCHAR(255)    |                                            |
| referrer      | VARCHAR(500)    |                                            |
| created_at    | DATETIME(3)     | index                                      |

**contact_message** — formulaire de contact
| colonne     | type          |
|-------------|---------------|
| id          | BIGINT PK     |
| full_name   | VARCHAR(150)  |
| email       | VARCHAR(150)  |
| company     | VARCHAR(150)  |
| phone       | VARCHAR(40)   |
| subject     | VARCHAR(200)  |
| message     | TEXT          |
| locale      | VARCHAR(8)    |
| ip_address  | VARCHAR(45)   |
| status      | ENUM(NEW,READ,ARCHIVED) |
| created_at  | DATETIME(3)   |

**admin_user** — auth dashboard
| colonne       | type          |
|---------------|---------------|
| id            | BIGINT PK     |
| username      | VARCHAR(80) UNIQUE |
| password_hash | VARCHAR(255)  |
| role          | VARCHAR(30)   |
| enabled       | BOOLEAN       |
| created_at    | DATETIME(3)   |

## 4. Endpoints REST

### Public
- `POST /api/analytics/click` — enregistre un événement (validation + rate limit 100/min/IP)
- `POST /api/contact` — envoie un message (validation + captcha honeypot + rate limit 5/min/IP)
- `GET  /api/health` — healthcheck

### Admin (JWT)
- `POST /api/admin/auth/login` — retourne un JWT (24h)
- `GET  /api/admin/analytics/summary?from=…&to=…` — stats agrégées
- `GET  /api/admin/analytics/top-elements?limit=20` — top clics
- `GET  /api/admin/analytics/by-page` — clics par page
- `GET  /api/admin/analytics/timeline?interval=day` — série temporelle
- `GET  /api/admin/contact?status=NEW` — liste des messages
- `PATCH /api/admin/contact/{id}` — change le statut

## 5. Sécurité

- **HTTPS** partout (Vercel / Render forcent TLS)
- **CORS** whitelist explicite (origine front seulement)
- **JWT** signé HS256, secret 256 bits en variable d'env
- **BCrypt** pour les mots de passe (strength 12)
- **Rate limiting** Bucket4j sur endpoints publics
- **Validation** Jakarta Bean Validation (annotations)
- **Escape** systématique côté Angular (interpolation `{{ }}`)
- **Headers** Content-Security-Policy, X-Frame-Options, Referrer-Policy via `SecurityHeadersFilter`
- **Honeypot** anti-bot sur formulaire contact

## 6. Performance

- **Angular SSR** activable → Time-to-First-Byte rapide
- **Images WebP** + `<img loading="lazy">`
- **Fonts** self-hosted, `font-display: swap`
- **globe.gl** chargé en lazy dans un `@defer` block
- **Cache HTTP** géré par Vercel (assets versionnés)
- **DB indexes** sur `click_event.created_at`, `click_event.element_id`

## 7. i18n

- 3 langues : `fr` (défaut), `en`, `it`
- Fichiers JSON dans `frontend/src/assets/i18n/`
- Direction `ltr` et attribut `lang` mis à jour dynamiquement sur `<html>` (`fr`, `en`, `it`)
- Slug de langue dans l'URL : `/fr/services`, `/en/services`, `/it/services`

## 8. Analytics — détail du flux

1. L'utilisateur clique sur un élément portant la directive `appClickTrack="element.id"`
2. La directive appelle `AnalyticsService.track(id, label)`
3. Le service ajoute le contexte (page, sessionId, locale) et envoie via `HttpClient` en `keepAlive: true`
4. Backend valide, enrichit (country via header `CF-IPCountry` si présent), persiste
5. Admin consulte `/admin/analytics` → appels agrégés → graphs Chart.js

## 9. Environnements

| Env   | Front URL                  | Back URL                   | DB                    |
|-------|----------------------------|----------------------------|-----------------------|
| Local | http://localhost:4200      | http://localhost:8080      | Docker MySQL          |
| Prod  | https://hstradings.com     | https://api.hstradings.com | Aiven MySQL free tier |

## 10. Roadmap post-MVP

- Newsletter (Brevo API)
- Blog / actualités (CMS headless : Strapi self-hosted ou Sanity free)
- Suivi de conteneurs (API externe partenaire)
- Espace client (portail)
