# Dependencies — TipQA

## Backend Dependencies (Maven)

### Core Framework
| Dependency | Version | Purpose |
|---|---|---|
| org.springframework:spring-webmvc | 6.1.10 | MVC framework, REST controllers |
| org.springframework:spring-context | 6.1.10 | IoC container, dependency injection |
| org.springframework:spring-tx | 6.1.10 | Transaction management |
| org.springframework:spring-orm | 6.1.10 | ORM integration (Hibernate) |
| org.springframework.security:spring-security-web | 6.3.1 | HTTP security, filters |
| org.springframework.security:spring-security-core | 6.3.1 | Auth/authz core |
| org.springframework.security:spring-security-config | 6.3.1 | Security XML configuration |
| org.springframework.ldap:spring-ldap-core | 3.2.4 | LDAP/AD authentication |
| org.springframework.session:spring-session-jdbc | 3.x | JDBC-backed HTTP sessions |

### Persistence
| Dependency | Version | Purpose |
|---|---|---|
| org.hibernate.orm:hibernate-core | (Spring-managed) | ORM, HBM XML mappings |
| (DB Driver) | (JNDI-configured) | Oracle or SQL Server JDBC driver |
| com.h2database:h2 | 2.2.224 | In-memory DB for unit tests |

### Serialization & Processing
| Dependency | Version | Purpose |
|---|---|---|
| com.fasterxml.jackson.core:jackson-databind | 2.17.1 | JSON serialization |
| com.fasterxml.jackson.core:jackson-core | 2.17.1 | JSON streaming |
| com.fasterxml.jackson.datatype:jackson-datatype-jsr310 | 2.17.1 | Java 8 time support |
| org.apache.pdfbox:pdfbox | 2.0.31 | PDF generation/processing |
| org.apache.pdfbox:fontbox | 2.0.31 | PDF font support |
| org.apache.pdfbox:pdfbox-tools | 2.0.31 | PDF utilities |
| org.apache.tika:tika-core | 2.9.1 | Document content extraction |
| com.google.zxing:core | 3.5.3 | QR/barcode generation |
| com.google.zxing:javase | 3.5.3 | ZXing Java bridge |

### Utilities
| Dependency | Version | Purpose |
|---|---|---|
| org.apache.commons:commons-lang3 | latest | String/collection utilities |
| org.apache.commons:commons-collections4 | latest | Enhanced collections |
| commons-beanutils:commons-beanutils | latest | JavaBean reflection utilities |
| org.apache.logging.log4j:log4j-core | 2.23.1 | Logging implementation |
| org.apache.logging.log4j:log4j-api | 2.23.1 | Logging API |
| org.hibernate.validator:hibernate-validator | 8.0.1 | Bean validation |

### Testing
| Dependency | Version | Purpose |
|---|---|---|
| org.junit.jupiter:junit-jupiter | 5.10.1 | Unit test framework |
| org.mockito:mockito-core | 5.8.0 | Mocking framework |
| org.assertj:assertj-core | 3.24.2 | Fluent assertions |
| org.testcontainers:testcontainers | 1.19.3 | Docker-based integration tests |
| org.testcontainers:mssqlserver | 1.19.3 | SQL Server container |
| org.testcontainers:oracle-xe | 1.19.3 | Oracle container |
| com.h2database:h2 | 2.2.224 | Fast in-memory DB for tests |

### Deployment
| Dependency | Version | Purpose |
|---|---|---|
| org.apache.tomcat.maven:tomcat10-maven-plugin | 3.0-r1756463 | Tomcat deploy via Maven |

---

## Frontend Dependencies (npm)

### Core Framework
| Package | Version | Purpose |
|---|---|---|
| @angular/core | 20.1.7 | Angular framework |
| @angular/forms | 20.1.7 | Reactive and template-driven forms |
| @angular/router | 20.1.7 | Client-side routing |
| @angular/common/http | 20.1.7 | HTTP client |
| @angular/platform-browser | 20.1.7 | Browser platform |
| @angular-devkit/build-angular (CLI) | 20.3.0 | Build toolchain |
| rxjs | 7.8.1 | Reactive async programming |
| typescript | 5.8 | Typed JavaScript |
| zone.js | (Angular-managed) | Change detection |

### UI Components
| Package | Version | Purpose |
|---|---|---|
| bootstrap | 5.3.3 | CSS layout/utility framework |
| ngx-bootstrap | 20.0.0 | Angular Bootstrap components |
| devextreme | 24.1.3 | Rich UI widgets, Gantt, charts |
| devextreme-angular | 24.1.3 | Angular wrappers for DevExtreme |
| ag-grid-angular | 34.2.0 | High-performance data grids |
| ag-grid-community | 34.2.0 | AG Grid core |

### Rich Content
| Package | Version | Purpose |
|---|---|---|
| tinymce | 7.3.0 | Rich text editor (WYSIWYG) |
| @tinymce/tinymce-angular | 7.3.0 | Angular TinyMCE component |
| pdfjs-dist | 4.9.155 | In-browser PDF viewer |
| tesseract.js | 4.0.6 | Client-side OCR |
| qrcode | latest | QR code generation |
| jsbarcode | latest | Barcode generation |
| d3-org-chart | 2.7.0 | Organizational chart rendering |

### Data & Export
| Package | Version | Purpose |
|---|---|---|
| exceljs | latest | Excel file generation/export |
| jspdf | latest | Client-side PDF creation |
| moment | 2.29.4 | Date/time parsing and formatting |
| lodash | 4.17.21 | General utility functions |

### Communication
| Package | Version | Purpose |
|---|---|---|
| stompjs | 2.3.3 | STOMP WebSocket client |
| sockjs-client | latest | SockJS WebSocket fallback |

### Legacy / jQuery
| Package | Version | Purpose |
|---|---|---|
| jquery | latest | DOM manipulation (legacy usage) |
| jquery-ui-dist | latest | jQuery UI widgets |

### Dev Tools
| Package | Version | Purpose |
|---|---|---|
| eslint | latest | TypeScript/JavaScript linting |
| jasmine | Angular-bundled | Unit test framework |
| karma | Angular-bundled | Test runner |

---

## Dependency Risk Notes

| Risk | Detail |
|---|---|
| Java 16 (non-LTS) | Java 16 is end-of-life; LTS upgrade path would be Java 17 or 21 |
| Hibernate HBM XML | Legacy XML mapping style; modern approach is JPA annotations |
| jQuery | Retained for legacy plugin compatibility; Angular directives preferred going forward |
| Moment.js | Deprecated project; migration to date-fns or Luxon recommended long-term |
| stompjs 2.3.3 | Very old version; @stomp/stompjs v6+ recommended |
| Angular 20 (cutting-edge) | Angular major versions release frequently; requires active maintenance |
