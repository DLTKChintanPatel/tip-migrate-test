# Component Inventory — TipQA

## Backend Components

### REST Controllers (TipQAWeb — 127 controllers)

| Controller | Domain | Key Operations |
|---|---|---|
| LoginController | Auth | Login, logout, session |
| AccessController | AC | User/role management |
| SecurityGroupController | AC | Security group admin |
| AccountController | AC | User account management |
| NonconformanceController | NC | Create, update, disposition, close, escalate |
| CorrectiveActionController | CA | CA lifecycle, action items, effectiveness |
| ComplaintHandlingController | CH | Complaint create, process, close |
| AuditController | AM | Audit scheduling, findings, closure |
| ChangeManagementController | CM | Change request workflows |
| FailureModeEffectsController | FME | FMEA records, controls |
| RiskManagementController | RSK | Risk assessment, mitigation |
| CharManagementController | CHAR | Characteristic data |
| ReceivingInspectionController | RI | Incoming inspection, AQL |
| IPInspectionController | IP | In-process inspection |
| SourceInspectionController | SR | Supplier audits |
| GageAndToolController | GT | Calibration records |
| DocumentManagementController | DM | Document lifecycle |
| ShopFloorController | SFE | Work order tracking |
| AssetManagementController | ASSET | Asset tracking |
| TemperatureControlledMaterialController | TCM | Shelf-life management |
| DashboardController | - | KPI data |
| QueryController | - | Dynamic queries |
| EmailReportController | - | Report distribution |
| CustomerController | Master | Customer management |
| SupplierMasterController | Master | Vendor data |
| ItemMasterController | Master | Part/product master |
| BusinessUnitController | Master | BU hierarchy |
| DepartmentController | Master | Org structure |
| GlobalProductSetupController | Config | Global settings |
| CommonCodeMaintController | Config | Reference codes |
| NcTypeController | Config | NC type setup |
| CaTypeController | Config | CA type setup |
| ApqTypeController | Config | APQ type setup |
| CmTypeController | Config | CM type setup |
| FmeTypeController | Config | FME type setup |
| RskTypeController | Config | RSK type setup |
| IpTypeController | Config | IP type setup |
| ApprovalGroupController | Config | Approval workflows |
| ConditionalFormatController | Config | Business rules engine |
| NotificationTemplateController | Config | Alert templates |
| DMCategoryController | DM | Document categories |
| DMDocumentController | DM | Document records |
| TraceableConfigurationController | TC | Traceability setup |
| AuditTrailController | System | Change tracking |
| RecordLockingController | System | Concurrency control |
| UserSettingsController | System | User preferences |
| ConfigurationController | System | System settings |
| ApplicationHealthController | System | Health check |
| VersionInfoController | System | Build version |
| DelaController | AI | Deltek AI assistant |
| ExportLicenseController | Compliance | Export control |
| LicenseController | Compliance | License tracking |
| TrainingManagementController | Training | Training records |
| WorkOrderController | SFE | Manufacturing orders |
| TestInspectController | Inspection | Test results |
| *ReportService (30+) | Reporting | Domain-specific reports |

### Business Services (TipQAServices — 100+ services)

| Service | Responsibility |
|---|---|
| AccessControlService | User authentication, authorization, data segment security |
| NonconformanceService | NC lifecycle: create, disposition, split, reverse, close |
| CorrectiveActionService | CA workflows, action tracking, effectiveness |
| AuditService | Audit scheduling, finding management, closure |
| ChangeManagementService | ECO workflows, impact analysis |
| ComplaintHandlingService | Customer complaint processing |
| ReceivingInspectionService | Incoming QC, AQL sampling |
| InProcessInspectionService | Manufacturing QA, lot release |
| SourceInspectionService | Supplier audits, surveillance |
| FailureModeEffectsService | FMEA analysis, control plans |
| RiskManagementService | Risk scoring, mitigation tracking |
| GageAndToolService | Calibration, out-of-tolerance alerts |
| DocumentManagementService | Document lifecycle, revision control |
| TemperatureControlledMaterialService | Shelf-life and storage management |
| ShopFloorExecutionService | SFE workflows, material routing |
| CustomDataCaptureService | Dynamic form data management |
| NotificationService | Email/in-app alerts, escalation |
| ValidationService | Business rule validation |
| BackgroundService | Async job processing |
| D365RestService | Deltek D365 ERP integration |
| DeltekInterfaceRestService | Legacy system data sync |
| *ReportService (30+) | Per-domain report generation |

### Domain Entities (TipQADataModel — 1,226 classes)

| Domain | Key Entities |
|---|---|
| Nonconformance | NcRecord, NcType, NcProcessReport, NcCriteria, NcAppr, NcCustomData |
| Corrective Action | CaRecord, CaType, CaCriteria, CaTaskPlan, CaAppr, CaAssociatedParts |
| Complaint Handling | ChRecord, ChType, ChProcessReport, ChAppr, ChCustomData |
| Audit Management | AmRecord, AmType, AmAuditReport, AmCriteria, AmResult |
| Advanced Prod Quality | ApqRecord, ApqType, ApqProcessReport, ApqAppr |
| Change Management | CmRecord, CmChangeType, CmProcessReport |
| Failure Mode Effects | FmeRecord, FmeType, FmeProcessReport |
| Risk Management | RskRecord, RskType |
| Receiving Inspection | RiRecord, RiResult, RiProcessReport, RiType |
| In-Process Inspection | IpRecord, IpResult, IpType, IpProcessReport |
| Source Inspection | SrRecord, SrResult, SrType |
| Gage & Tool | GtRecord, GtType, GtProcessReport |
| Document Management | DmCategory, DmRecord, DmNotification |
| Shop Floor Execution | SfeWorkOrder, SfeFamilyCode |
| Temperature Control | TcmInventory, TcmWoRelation |
| Access Control | AcIds, AcSecurityGroup, AcMenu, AcModuleAccess |
| Global Reference | GActionCode, GApprovalGroup, GBusinessUnit, GDepartment, GCategory |
| Serial Numbers | SerialNumber, SerialRange, SerialNumberHistory |

## Frontend Components

### Feature Modules (Angular — 22+ feature areas)

| Module | Route Area | Components |
|---|---|---|
| nonconformance | /nc | ncTypeSetup, ncProcessing, ncReports, ncEscalation, ncTaskPlanTemplate, ncNotificationTemplate |
| correctiveAction | /ca | caModuleSetup, caLetter, caReports, caEscalation, caTaskPlanTemplate |
| complaintHandling | /ch | chAdministration, chPersonOrApprovalGroup, chVoidComplaint |
| advProductQuality | /apq | apqReports |
| receivingInspection | /ri | riAdministration, riMaintenance |
| ipInspect | /ip | ipInspectAdministration, ipInspection |
| failureModeEffects | /fme | (route modules) |
| riskManagement | /rsk | (route modules) |
| documentManagement | /dm | dmCategory, dmVoidDocument, dmNotificationTemplate, dmEscalation |
| traceableConfiguration | /tc | tcSessionVariables |
| masterData | /master | (route modules) |
| codeMaintenance | /code | dmCategory, dmEscalation, dmType, keyWord, dataSegment, caHumanFactoryCategory, chEscalation, riskAssessmentLevel |
| accessControl | /ac | acSecurityGroup, loggedInUsers, massDocReassignment |
| changeManagement | /cm | (route modules) |
| charManagement | /char | (route modules) |
| gageAndTool | /gt | gtProcess |
| assetManagement | /asset | (route modules) |
| auditAdministration | /amadmin | (route modules) |
| auditProcess | /am | (route modules) |
| sfeDashboard | /sfe | (route modules) |
| serializedTestInspection | /sti | (route modules) |
| dashboard | /dashboard | chartWizard, dataManager |

### Shared/Common Components

| Component | Purpose |
|---|---|
| angularDataService | HTTP client wrapper, all backend calls |
| restService | REST helper utilities |
| interceptorService | JWT token injection, response error handling |
| notification.service | Toast notifications, alerts |
| modal.service | Centralized dialog/modal management |
| user.service | User profile, preferences, session |
| breadcrumb.service | Navigation breadcrumb state |
| navigation.service | Main menu/navigation management |
| component-reload.service | Force component refresh |
| custom-reuse-strategy | Angular route reuse caching |
| auth.guard | Route-level authentication enforcement |
| module-access.guard | Feature-level permission enforcement |
| unsaved-changes.guard | Prevent navigation with unsaved form changes |
| delaAssistant | Deltek AI assistant chat interface |
| 5WhyPopup | Root cause analysis popup workflow |
| baseControllers | Abstract base classes for feature components |
