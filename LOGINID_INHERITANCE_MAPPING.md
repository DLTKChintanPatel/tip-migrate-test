# LoginId Property Inheritance Mapping

## Overview

This document provides a comprehensive mapping of all loginId properties across the TIP DTO inheritance hierarchy, showing exactly how authentication properties flow through inheritance chains.

## Key Findings

- **Total classes with loginId**: 244
- **Inheritance trees with loginId**: 6
- **BaseDTO loginId descendants**: 114
- **BaseRequestDTO loginId descendants**: 0

## LoginId Distribution by Inheritance Tree

### BaseDTO
- **LoginId classes**: 114
- **Total descendants**: 2793
- **Root has loginId**: No
- **LoginId percentage**: 4.1%

**LoginId Inheritance Chain:**
```
└── BaseDTO
    ├── ApprovalGroupToLoginDTO [🔐 LOGINID]
    ├── ApproveDeviceApprovalRequestDTO [🔐 LOGINID]
    ├── BaseRequestDTO
    │   ├── CaFactoryCodeRequestDTO [🔐 LOGINID]
    │   ├── CaLinkedDocumentInsertRequestDTO [🔐 LOGINID]
    │   ├── CaSubscriptionDeleteRequestDTO [🔐 LOGINID]
    │   ├── CaSubscriptionListRequestDTO [🔐 LOGINID]
    │   ├── CaSubscriptionUpdateRequestDTO [🔐 LOGINID]
    │   ├── ChSubscriptionDeleteRequestDTO [🔐 LOGINID]
    │   ├── ChSubscriptionListRequestDTO [🔐 LOGINID]
    │   ├── ChSubscriptionUpdateRequestDTO [🔐 LOGINID]
    │   ├── CommCodeLoginIdRelationUpdateRequestDTO [🔐 LOGINID]
    │   ├── DmRecordGetRequestDTO [🔐 LOGINID]
    │   ├── EndUsePartModelLoginIdRelationUpdateRequestDTO [🔐 LOGINID]
    │   ├── ExternalClockedInDataRequestDTO [🔐 LOGINID]
    │   ├── GetCollapsibleStateRequestDTO [🔐 LOGINID]
    │   ├── GtReprintReceiptsRequestDTO [🔐 LOGINID]
    │   ├── IpCommodityToCommonCritRequestDTO [🔐 LOGINID]
    │   ├── IpProcessToCommonCriteriaRequestDTO [🔐 LOGINID]
    │   ├── ListCommCodeRequestDTO [🔐 LOGINID]
    │   ├── ListDMDocumentsRequestDTO [🔐 LOGINID]
    │   ├── MenuItemAccessMapRequestDTO [🔐 LOGINID]
    │   ├── NcSubscriptionDeleteRequestDTO [🔐 LOGINID]
    │   ├── NcSubscriptionListRequestDTO [🔐 LOGINID]
    │   ├── NcSubscriptionUpdateRequestDTO [🔐 LOGINID]
    │   ├── OperationToCommonCriteriaRequestDTO [🔐 LOGINID]
    │   ├── PaginationRequestDTO
    │   │   └── FindFormLoginIdRequestDTO [🔐 LOGINID]
    │   ├── PartCriticalityDeleteOrReactivateRequestDTO [🔐 LOGINID]
    │   ├── ProgramCodeListRequestDTO [🔐 LOGINID]
    │   ├── pwAdminRequestDTO [🔐 LOGINID]
    │   ├── RiPwadminRequestDTO [🔐 LOGINID]
    │   ├── SaveChartOrdersInGDashboardUserWebRequestDTO [🔐 LOGINID]
    │   ├── SupplierDefaultRequestDTO [🔐 LOGINID]
    │   ├── SupplierLetterDistributionRequestDTO [🔐 LOGINID]
    │   ├── TmPersonnelJobListDTO [🔐 LOGINID]
    │   ├── TmPersonnelMasterQueryListRequestDTO [🔐 LOGINID]
    │   ├── TmSkillsReportRequestDTO [🔐 LOGINID]
    │   ├── WorkOrderApprovalValidationRequestDTO [🔐 LOGINID]
    │   ├── ApplyCustomElementChangesToAllBatchInAGroupRequestDTO [🔐 LOGINID]
    │   ├── ApqCustomDataSaveRequestDTO [🔐 LOGINID]
    │   ├── ApqSubscriptionDeleteRequestDTO [🔐 LOGINID]
    │   ├── ApqTaskPlanSaveRequestDTO [🔐 LOGINID]
    │   ├── AssetRequestDTO [🔐 LOGINID]
    │   ├── AssetSaveRequestDTO [🔐 LOGINID]
    │   ├── BaseLoginIdRequestDTO [🔐 LOGINID]
    │   ├── CmSubscriptionDeleteRequestDTO [🔐 LOGINID]
    │   ├── CmTaskPlanSaveRequestDTO [🔐 LOGINID]
    │   ├── ConsumableTransactionRequestDTO [🔐 LOGINID]
    │   ├── CustomDataSaveRequestDTO [🔐 LOGINID]
    │   ├── CustomElementTraceableConfigReqDTO [🔐 LOGINID]
    │   ├── EnableCustomDataCaptureRequestDTO [🔐 LOGINID]
    │   ├── FmeCustomDataSaveRequestDTO [🔐 LOGINID]
    │   ├── FmeSubscriptionDeleteRequestDTO [🔐 LOGINID]
    │   ├── FmeTaskPlanSaveRequestDTO [🔐 LOGINID]
    │   ├── GetInventoryRecordForTransactionOutResponseDTO [🔐 LOGINID]
    │   ├── GetInventoryRecordListForTransactionRequestDTO [🔐 LOGINID]
    │   ├── LoginIdProgramCodeAccessSaveUpdateDTO [🔐 LOGINID]
    │   ├── NcBaseDTO [🔐 LOGINID]
    │   ├── RiPriorityUpdateRequestDTO [🔐 LOGINID]
    │   ├── RskCustomDataSaveRequestDTO [🔐 LOGINID]
    │   ├── RskSubscriptionDeleteRequestDTO [🔐 LOGINID]
    │   ├── RskTaskPlanSaveRequestDTO [🔐 LOGINID]
    │   ├── SaveTcmTransactionInRecordRequestDTO [🔐 LOGINID]
    │   ├── SfeBatchLockRequestDTO [🔐 LOGINID]
    │   ├── StandaloneTcCreateRequestDTO [🔐 LOGINID]
    │   ├── SupervisedLoginIdRequestDTO [🔐 LOGINID]
    │   ├── TraceableConfigurationUpdateLowerLevelRequestDTO [🔐 LOGINID]
    │   ├── UpperLowerPartRevRequestDTO [🔐 LOGINID]
    │   └── ValidatePermissionToDeleteRequestDTO [🔐 LOGINID]
    ├── CommCodeLoginIdRelationDTO [🔐 LOGINID]
    ├── CustomElementDTO
    │   └── CustomElementCreateRequestDTO [🔐 LOGINID]
    ├── DeviceApprovalRequestDTO [🔐 LOGINID]
    ├── DispositionManagerRequestDTO [🔐 LOGINID]
    ├── GTransactLogRequestDTO [🔐 LOGINID]
    ├── gtToolCriteriaDTO [🔐 LOGINID]
    ├── PartGroupToCommonCriteriaRequestDTO [🔐 LOGINID]
    ├── PurchasingDetailClauseCreateRequestDTO [🔐 LOGINID]
    ├── PurchasingDetailClauseDeleteRequestDTO [🔐 LOGINID]
    ├── PurchasingDetailClauseListRequestDTO [🔐 LOGINID]
    ├── SkillPersonnelDataDTO [🔐 LOGINID]
    ├── SnProcRequestDTO [🔐 LOGINID]
    ├── SupplierPartCertificationsResponseDTO [🔐 LOGINID]
    ├── SupplierProcessCapabilityResponseDTO [🔐 LOGINID]
    ├── AmCommToCritSaveOrUpdateRequestDTO [🔐 LOGINID]
    ├── AmPartGroupToCritSaveOrUpdateRequestDTO [🔐 LOGINID]
    ├── AmProcessToCritSaveOrUpdateRequestDTO [🔐 LOGINID]
    ├── AssetUsageIpSnResponseListDTO [🔐 LOGINID]
    ├── CaTaskPlanUpdateDTO [🔐 LOGINID]
    ├── ChRecordGetRequestDTO [🔐 LOGINID]
    ├── CustomElementSaveRequestDto [🔐 LOGINID]
    ├── EmailNotificationSuccessOrErrorMessageDTO [🔐 LOGINID]
    ├── FindPersonOrApprGrpRequestDTO [🔐 LOGINID]
    ├── GetGridLayoutRequestDTO [🔐 LOGINID]
    ├── GetSplitterSettingsRequestDTO [🔐 LOGINID]
    ├── GSetupDTO [🔐 LOGINID]
    ├── GTransactLogResponseDTO [🔐 LOGINID]
    ├── HandHeldCheckInToolGetBUResponseDTO [🔐 LOGINID]
    ├── HandHeldToolUsageGetOperationResponseDTO [🔐 LOGINID]
    ├── HanHeldCheckInToolGetBUResponseDTO [🔐 LOGINID]
    ├── LicenseRequestDTO [🔐 LOGINID]
    ├── NcTypeRequestDTO [🔐 LOGINID]
    ├── NonconformanceGetRequestDTO [🔐 LOGINID]
    ├── NonconformanceTaskSaveRequestDTO [🔐 LOGINID]
    ├── NonconformCloseSaveRequestDTO [🔐 LOGINID]
    ├── NonconformProcessToCloseRequestDTO [🔐 LOGINID]
    ├── PersonnelToSkillRelationQueryRequestDTO [🔐 LOGINID]
    ├── QIFUploadDTO [🔐 LOGINID]
    ├── RecordLockingRequestDTO [🔐 LOGINID]
    ├── SkillRelationListByPersonnelCommonRequestDTO [🔐 LOGINID]
    ├── SupervisorAuthenticateResponseDTO [🔐 LOGINID]
    ├── TestInspectCreateSetupRequestDTO [🔐 LOGINID]
    ├── TraceableConfigurationApplyChangesRequestDTO [🔐 LOGINID]
    ├── UserChangePasswordRequestDTO [🔐 LOGINID]
    ├── UserLoginRequestDTO [🔐 LOGINID]
    └── UserLoginResponseDTO [🔐 LOGINID]
```

### AttachmentRequestDTO
- **LoginId classes**: 2
- **Total descendants**: 2
- **Root has loginId**: No
- **LoginId percentage**: 100.0%

**LoginId Inheritance Chain:**
```
└── AttachmentRequestDTO
    ├── AttachmentUpdateRequestDTO [🔐 LOGINID]
    └── DMAttachmentRequestDTO [🔐 LOGINID]
```

### BaseSupplierRequestDTO
- **LoginId classes**: 1
- **Total descendants**: 3
- **Root has loginId**: Yes
- **LoginId percentage**: 33.3%

**LoginId Inheritance Chain:**
```
└── BaseSupplierRequestDTO [🔐 LOGINID]
```

### ChBaseDTO
- **LoginId classes**: 1
- **Total descendants**: 11
- **Root has loginId**: Yes
- **LoginId percentage**: 9.1%

**LoginId Inheritance Chain:**
```
└── ChBaseDTO [🔐 LOGINID]
```

### SiBaseDTO
- **LoginId classes**: 1
- **Total descendants**: 1
- **Root has loginId**: Yes
- **LoginId percentage**: 100.0%

**LoginId Inheritance Chain:**
```
└── SiBaseDTO [🔐 LOGINID]
```

### TestInspectValidationRequestDTO
- **LoginId classes**: 1
- **Total descendants**: 1
- **Root has loginId**: No
- **LoginId percentage**: 100.0%

**LoginId Inheritance Chain:**
```
└── TestInspectValidationRequestDTO
    └── TestInspectSaveRequestDTO [🔐 LOGINID]
```

