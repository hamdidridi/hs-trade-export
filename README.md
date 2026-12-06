# HS-Trade & Logistics — Site vitrine premium

Site vitrine luxe pour **HS-Trade & Logistics**, entreprise tunisienne d'import-export
et de logistique internationale.

## Stack

| Couche       | Technologie                                          |
|--------------|------------------------------------------------------|
| Frontend     | Angular 18 (standalone) + SCSS + Tailwind + globe.gl |
| Backend      | Spring Boot 3.3 + Java 21 + Spring Security + JPA    |
| Base         | MySQL 8 (dev via Docker) / H2 (tests)                |
| i18n         | ngx-translate (FR / EN / AR + RTL)                   |
| Analytics    | Endpoint custom + entité ClickEvent + dashboard      |
| Déploiement  | Vercel (front) + Render (back) + Aiven MySQL (DB)    |

## Démarrage rapide

```bash
# Tout local avec Docker
docker compose up --build

# Front  →  http://localhost:4200
# Back   →  http://localhost:8080
# MySQL  →  localhost:3306  (user: hstrade / pass: hstrade)
```

## Structure

```
Site Hamdi/
├── backend/            # Spring Boot 3 (API REST + Analytics + Contact)
├── frontend/           # Angular 18 (SSR ready)
├── assets/             # Documents et logos sources
├── docs/
│   ├── ARCHITECTURE.md
│   └── DEPLOYMENT.md
├── docker-compose.yml
└── README.md
```

## Documents

- [Architecture](docs/ARCHITECTURE.md)
- [Déploiement gratuit](docs/DEPLOYMENT.md)

## Contact

contact@hstradings.com
