# Technology Stack — TipQA

## Backend

| Category | Technology | Version |
|---|---|---|
| Language | Java | 16 |
| Application Framework | Spring MVC | 6.1.10 |
| Security Framework | Spring Security | 6.3.1 |
| ORM | Hibernate | (Spring-managed) |
| Session Management | Spring Session (JDBC) | 3.x |
| LDAP Integration | Spring LDAP | 3.2.4 |
| JSON Serialization | Jackson | 2.17.1 |
| Bean Validation | Hibernate Validator | 8.0.1 |
| PDF Processing | Apache PDFBox | 2.0.31 |
| Document Extraction | Apache Tika | 2.9.1 |
| QR Code / Barcode | Google ZXing | 3.5.3 |
| Logging | Log4j2 | 2.23.1 |
| Build Tool | Maven | 4.0 |
| Application Container | Apache Tomcat | 10.1 |
| Connection Pool | Tomcat DBCP | (Tomcat-bundled) |
| Testing | JUnit | 5.10.1 |
| Mocking | Mockito | 5.8.0 |
| Assertions | AssertJ | 3.24.2 |
| Integration Test DB | H2 | 2.2.224 |
| Container Testing | Testcontainers (MSSQL, Oracle) | 1.19.3 |

## Frontend

| Category | Technology | Version |
|---|---|---|
| Language | TypeScript | 5.8 |
| Framework | Angular | 20.1.7 |
| Build Tool | Angular CLI | 20.3.0 |
| CSS Framework | Bootstrap | 5.3.3 |
| UI Component Library | DevExtreme / DevExtreme-Angular | 24.1.3 |
| Data Grid | AG-Grid Angular | 34.2.0 |
| Reactive Programming | RxJS | 7.8.1 |
| Bootstrap Components | ngx-bootstrap | 20.0.0 |
| Date/Time | Moment.js | 2.29.4 |
| Utilities | Lodash | 4.17.21 |
| Rich Text Editor | TinyMCE + Angular wrapper | 7.3.0 |
| PDF Viewer | pdfjs-dist | 4.9.155 |
| OCR | Tesseract.js | 4.0.6 |
| QR Code | qrcode | latest |
| Barcode | jsbarcode | latest |
| Org Chart | d3-org-chart | 2.7.0 |
| Excel Export | exceljs | latest |
| PDF Export | jsPDF | latest |
| WebSocket Client | StompJS | 2.3.3 |
| DOM Utilities | jQuery + jQuery UI | latest |
| Code Quality | ESLint | latest |
| Unit Testing | Jasmine + Karma | Angular-bundled |

## Database

| Category | Technology | Notes |
|---|---|---|
| Production (Option 1) | Oracle | JNDI-configured |
| Production (Option 2) | Microsoft SQL Server | JNDI-configured |
| Integration Testing | H2 (in-memory) | JUnit test suites |
| Container Tests | MSSQL + Oracle (Docker) | Testcontainers |

## Infrastructure

| Category | Technology | Notes |
|---|---|---|
| App Server | Apache Tomcat 10.1 | WAR deployment |
| Authentication | LDAP / Active Directory | Spring LDAP integration |
| Session Store | JDBC session (database-backed) | Scalable session |
| AI Integration | Deltek DELA | A2A client (REST) |
| ERP Integration | Deltek D365 | REST service client |

## Development Environment

| Tool | Purpose |
|---|---|
| NetBeans / IDE | Java development (nb-configuration.xml present) |
| Maven | Java build, dependency management |
| Angular CLI | TypeScript/Angular build and dev server |
| Git | Version control |
