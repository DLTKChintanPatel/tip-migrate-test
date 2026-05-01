# Architecture — TipQA

## Architecture Style
**Multi-tier Web Application** — Three-tier: Presentation (SPA), Business Logic (REST API), Data (RDBMS)

## High-Level Architecture

```
+---------------------------+         +-----------------------------+         +------------------+
|      CLIENT (Browser)     |  HTTPS  |      SERVER (Tomcat 10.1)   |  JDBC   |  DATABASE        |
|                           | <-----> |                             | <-----> |  (Oracle /       |
|  Angular 20 SPA           |  REST   |  Spring MVC 6.1.10 (WAR)   |         |   MS SQL Server) |
|  TypeScript 5.8           |  JSON   |  Spring Security 6.3.1      |         |                  |
|  Bootstrap 5 / DevExtreme |         |  Hibernate ORM              |         |                  |
|  AG-Grid / RxJS           |         |  Java 16                    |         |                  |
+---------------------------+         +-----------------------------+         +------------------+
         |                                         |
   WebSocket (STOMP)                     JNDI DataSource
   (real-time notifications)       (java:comp/env/jdbc/tipqa)
                                              |
                                   +--------------------+
                                   |  External Systems  |
                                   |  - Deltek D365 ERP |
                                   |  - Legacy systems  |
                                   |  - LDAP / AD       |
                                   +--------------------+
```

## Server-Side Layer Decomposition

```
TipQAWeb (WAR)
  └── web.xml
      ├── Spring Security Filter Chain
      ├── CORS Filter (localhost:3000/3001/8080)
      ├── Spring Session Filter (JDBC-backed)
      ├── Request Context Filter
      └── Cache Control Filter

  └── TipQA-servlet.xml (DispatcherServlet)
      └── Component Scan: com.tiptech.*

  Layers:
  +-------------------------------------------+
  | REST Controllers (TipQAWeb)               |  <- 127 @RestController classes
  | @RequestMapping patterns: /[Domain]/[Op]  |
  +-------------------------------------------+
                    |
  +-------------------------------------------+
  | Service Layer (TipQAServices)             |  <- 100+ @Service classes
  | Business logic, validation, workflows      |
  | Report generation, notifications           |
  +-------------------------------------------+
                    |
  +-------------------------------------------+
  | Data Access Layer (TipQADataModel)        |  <- 260+ DAO classes
  | Hibernate SessionFactory                  |
  | Domain entities (1,226 @Entity classes)   |
  | Named queries, HBM mappings               |
  +-------------------------------------------+
                    |
  +-------------------------------------------+
  | Database (Oracle / MS SQL Server)         |
  | JNDI: java:comp/env/jdbc/tipqa            |
  | Max connections: 200                       |
  +-------------------------------------------+
```

## Client-Side Architecture

```
Angular 20 SPA (Standalone Components)
  ├── app.config.ts       - Providers, interceptors, guards
  ├── app.routes.ts       - Lazy-loaded feature routes
  ├── app.component.ts    - Root shell
  │
  ├── Feature Modules (lazy-loaded by route)
  │   ├── nonconformance/
  │   ├── correctiveAction/
  │   ├── complaintHandling/
  │   ├── auditManagement/
  │   ├── ... (22+ feature areas)
  │
  ├── Common Services
  │   ├── angularDataService   - HTTP client wrapper
  │   ├── interceptorService   - Auth token injection
  │   ├── user.service         - User state
  │   ├── notification.service - Toast/alert system
  │   └── modal.service        - Dialog system
  │
  └── Guards
      ├── auth.guard           - Login check
      ├── module-access.guard  - Feature permission check
      └── unsaved-changes.guard - Dirty form protection
```

## Communication Patterns

| Pattern | Technology | Usage |
|---|---|---|
| REST (request/response) | Angular HttpClient + Spring MVC | All CRUD operations |
| WebSocket | STOMP over SockJS | Real-time notifications |
| JNDI DataSource | Tomcat DBCP (max 200 connections) | Database access |
| LDAP | Spring LDAP 3.2.4 | Enterprise SSO authentication |
| HTTP Session | Spring Session (JDBC-backed) | Stateful user session |

## Security Architecture

```
Authentication:
  LDAP/AD or local credential check (LoginController)
    → JWT/session token issued
    → Spring Session stored in database

Authorization:
  AuthGuard (route-level)
    → ModuleAccessGuard (feature-level)
      → Spring Security (method/URL-level)
        → Data Segment isolation (AcIds-based row-level security)
```

## Deployment Architecture

```
Apache Tomcat 10.1
  ├── TipQAWeb.war
  │   ├── /WEB-INF/lib/         (Spring, Hibernate, Jackson JARs)
  │   ├── /WEB-INF/classes/     (Compiled Java)
  │   └── /WEB-INF/             (Spring XML configs)
  └── Static Angular Bundle
      (served from within WAR or reverse-proxied from Nginx)

Environments:
  Development: http://localhost:3000 (Angular dev server) → http://localhost:8080 (Tomcat)
  Production:  https://[server]:8080 (WAR serves both API and static assets)
```
