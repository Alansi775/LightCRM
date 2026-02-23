Light CRM Backend (minimal Spring Boot)

Quick start:

1. Edit `src/main/resources/application.properties` and set MySQL credentials and `jwt.secret`.
2. Build and run:

```bash
cd light-crm-backend
mvn spring-boot:run
```

Endpoints:
- `POST /api/auth/login` {"username","password"} -> returns {"token":"..."}
- `POST /api/auth/register` (requires `ROLE_SADMIN`) -> creates users

Notes:
- Default super admin created: username `Sadmin`, password `123456` (hashed). Change immediately.
- JWT tokens are signed with `jwt.secret` from properties.
