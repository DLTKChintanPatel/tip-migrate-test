# Code Structure — TipQA

## Repository Layout

```
C:/TipGit4/TIP/
├── code/
│   ├── client/                     # Angular frontend
│   │   ├── src/sm_client/          # Angular application source
│   │   ├── dx.override.json        # DevExtreme config overrides
│   │   ├── jsconfig.json           # JS project config
│   │   ├── tsd.json                # TypeScript definitions
│   │   └── generator/              # Code generator utilities
│   │
│   ├── server/                     # Java backend (Maven multi-module)
│   │   ├── pom.xml                 # Parent POM (com.tiptech:TipQABase:1.0.0)
│   │   ├── TipQADataModel/         # Module 1: Persistence layer
│   │   ├── TipQAServices/          # Module 2: Business logic
│   │   ├── TipQAWeb/               # Module 3: REST API + WAR
│   │   └── environments/           # Environment-specific configs
│   │
│   └── tools/                      # Utility applications
│       ├── CleanDBTool/            # Database cleanup utility
│       ├── CryptoUtility/          # Encryption key management
│       ├── DbUpdater/              # Database migration tool
│       └── SQLViewUtilty/          # SQL view management
│
├── builds/                         # Build artifacts / scripts
└── aidlc-docs/                     # AIDLC documentation (this workflow)
```

## Server Module: TipQADataModel

```
TipQADataModel/
└── src/main/
    ├── java/com/tiptech/tipqadatamodel/
    │   ├── domain/         # 1,226 Hibernate entity classes
    │   │   ├── Ac*         # Access Control entities (~39 classes)
    │   │   ├── Am*         # Audit Management entities (~35 classes)
    │   │   ├── Apq*        # Advanced Product Quality (~19 classes)
    │   │   ├── Ca*         # Corrective Action (~50 classes)
    │   │   ├── Ch*         # Complaint Handling (~62 classes)
    │   │   ├── Cm*         # Change Management (~26 classes)
    │   │   ├── Dm*         # Document Management (~31 classes)
    │   │   ├── Fme*        # Failure Mode Effects (~22 classes)
    │   │   ├── G*          # Global/System reference data (~260 classes)
    │   │   ├── Gt*         # Gage & Tool (~70 classes)
    │   │   ├── Ip*         # In-Process Inspection (~47 classes)
    │   │   ├── Nc*         # Nonconformance (~70 classes)
    │   │   ├── Ri*         # Receiving Inspection (~57 classes)
    │   │   ├── Rsk*        # Risk Management (~24 classes)
    │   │   ├── Sfe*        # Shop Floor Execution (~11 classes)
    │   │   ├── Sn*         # Serial Numbers (~38 classes)
    │   │   ├── Sr*         # Source Inspection (~53 classes)
    │   │   └── Tcm*        # Temperature Controlled Materials (~11 classes)
    │   ├── dao/            # Data Access Objects (260+ DAO classes)
    │   ├── dto/            # Data Transfer Objects
    │   ├── aspect/         # AOP: Logging, audit aspects
    │   ├── enums/          # Enumeration types
    │   ├── interceptors/   # Hibernate session interceptors
    │   ├── interfaces/     # Shared contracts/interfaces
    │   └── util/           # Utilities (date, string, validation)
    └── resources/
        ├── com/tiptech/tipqadatamodel/domain/  # Hibernate HBM XML mappings
        └── tipQADataModelContext.xml            # Hibernate SessionFactory config
```

## Server Module: TipQAServices

```
TipQAServices/
└── src/main/java/com/tiptech/tipqaservices/
    ├── service/            # 100+ @Service classes
    │   ├── AccessControlService
    │   ├── NonconformanceService
    │   ├── CorrectiveActionService
    │   ├── AuditService
    │   ├── ChangeManagementService
    │   ├── ComplaintHandlingService
    │   ├── ReceivingInspectionService
    │   ├── InProcessInspectionService
    │   ├── SourceInspectionService
    │   ├── FailureModeEffectsService
    │   ├── RiskManagementService
    │   ├── GageAndToolService
    │   ├── DocumentManagementService
    │   ├── TemperatureControlledMaterialService
    │   ├── ShopFloorExecutionService
    │   ├── CustomDataCaptureService
    │   ├── NotificationService
    │   ├── ValidationService
    │   ├── BackgroundService
    │   ├── D365RestService             # ERP integration
    │   ├── DeltekInterfaceRestService  # Legacy system integration
    │   └── *ReportService (30+)        # Per-domain report generators
    └── lib/                # Vendored JARs
```

## Server Module: TipQAWeb

```
TipQAWeb/
├── src/main/
│   ├── java/com/tiptech/tipqaweb/
│   │   └── controller/     # 127 @RestController classes
│   │       ├── AccessController
│   │       ├── LoginController
│   │       ├── NonconformanceController
│   │       ├── CorrectiveActionController
│   │       ├── ComplaintHandlingController
│   │       ├── AuditController
│   │       ├── ChangeManagementController
│   │       ├── ReceivingInspectionController
│   │       ├── IPInspectionController
│   │       ├── SourceInspectionController
│   │       ├── FailureModeEffectsController
│   │       ├── RiskManagementController
│   │       ├── CharManagementController
│   │       ├── DocumentManagementController
│   │       ├── ShopFloorController
│   │       ├── GageAndToolController
│   │       ├── DashboardController
│   │       ├── QueryController
│   │       ├── ReportController (30+)
│   │       └── ...
│   └── webapp/WEB-INF/
│       ├── web.xml                  # Servlet/filter config
│       ├── TipQA-servlet.xml        # DispatcherServlet config
│       ├── customContext.xml        # Custom Spring beans
│       ├── transactionDefinitions.xml
│       ├── dela-context.xml         # DELA AI config
│       └── log4j2.xml               # Logging config
├── pom.xml                          # WAR packaging config
├── build.xml                        # Ant build (legacy)
└── proguard-ant.jar / yguard.jar    # Obfuscation tools
```

## Client Module: sm_client

```
src/sm_client/
├── app/
│   ├── app.component.ts             # Root component
│   ├── app.config.ts                # App configuration
│   ├── app.domain.ts                # Domain definitions
│   ├── app.routes.ts                # Lazy-loaded routing (48KB)
│   ├── app-shell/                   # App container component
│   ├── app-state/                   # Global state
│   │
│   ├── components/                  # Feature areas (22+)
│   │   ├── nonconformance/
│   │   ├── correctiveAction/
│   │   ├── complaintHandling/
│   │   ├── advProductQuality/
│   │   ├── receivingInspection/
│   │   ├── ipInspect/
│   │   ├── failureModeEffects/
│   │   ├── riskManagement/
│   │   ├── documentManagement/
│   │   ├── traceableConfiguration/
│   │   ├── masterData/
│   │   ├── codeMaintenance/
│   │   ├── accessControl/
│   │   ├── changeManagement/
│   │   ├── charManagement/
│   │   ├── gageAndTool/
│   │   ├── assetManagement/
│   │   ├── auditAdministration/
│   │   ├── auditProcess/
│   │   ├── sfeDashboard/
│   │   ├── serializedTestInspection/
│   │   ├── dashboard/
│   │   ├── 5WhyPopup/
│   │   ├── common/
│   │   └── error/
│   │
│   ├── common/
│   │   ├── dataservice/
│   │   │   ├── angularDataService.service.ts  # Main HTTP service
│   │   │   ├── restService.service.ts
│   │   │   ├── interceptorService.service.ts
│   │   │   └── dto/                           # 100+ DTO classes
│   │   ├── notification/
│   │   ├── services/
│   │   └── user/
│   │
│   ├── interfaces/                  # TypeScript type definitions
│   ├── utils/                       # Utility functions
│   └── services/                    # App-level services
│       ├── auth.guard.ts
│       ├── module-access.guard.ts
│       ├── breadcrumb.service.ts
│       ├── navigation.service.ts
│       ├── component-reload.service.ts
│       ├── custom-reuse-strategy.ts
│       └── unsaved-changes.guard.ts
│
└── assets/
    ├── global/plugins/              # Vendor assets (Bootstrap, DevExtreme, etc.)
    └── layouts/                     # Layout CSS/templates
```

## Naming Conventions

| Convention | Example |
|---|---|
| Domain entity prefix | `NcRecord`, `CaType`, `AmAuditReport` |
| DAO suffix | `NcRecordDAO`, `CaTypeDAO` |
| Service suffix | `NonconformanceService`, `CorrectiveActionService` |
| Controller suffix | `NonconformanceController`, `AuditController` |
| Audit/History suffix | `NcRecordHist`, `CaApprAudit` |
| Request DTO suffix | `*RequestDTO`, `*FindFormRequestDTO` |
| Response DTO suffix | `*ResponseDTO`, `*ListResponseDTO` |
| Angular service suffix | `.service.ts` |
| Angular guard suffix | `.guard.ts` |
| Angular route file | `[module].routes.ts` |
