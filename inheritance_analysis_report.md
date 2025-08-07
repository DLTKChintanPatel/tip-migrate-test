# LoginId Inheritance Chain Analysis Report

## Summary

- **Classes truly inheriting loginId**: 2
- **Classes declaring own loginId**: 125

## Parent Class Analysis

Analysis of parent classes to determine if they contain loginId properties:

### BaseRequestDTO
- **Has loginId**: False
- **File Path**: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/BaseRequestDTO.java`

### CustomElementDTO
- **Has loginId**: False
- **File Path**: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/CustomElementDTO.java`

### UserChangePasswordRequestDTO
- **Has loginId**: True
- **File Path**: `./code/server\TipQAServices\src\main\java\com\tiptech\tipqaservices\dto\UserChangePasswordRequestDTO.java`
- **Declaration Type**: private
- **Declaration Line**: 12
- **Has Getter**: True
- **Has Setter**: True

### PaginationRequestDTO
- **Has loginId**: False
- **File Path**: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/PaginationRequestDTO.java`

### TestInspectValidationRequestDTO
- **Has loginId**: False
- **File Path**: `./code/server\TipQAServices\src\main\java\com\tiptech\tipqaservices\dto\TestInspectValidationRequestDTO.java`

### RequestDTO
- **Has loginId**: False
- **File Path**: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/RequestDTO.java`

### AttachmentRequestDTO
- **Has loginId**: False
- **File Path**: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/AttachmentRequestDTO.java`

### GridLayoutDTO
- **Has loginId**: True
- **File Path**: `./code/server\TipQAServices\src\main\java\com\tiptech\tipqaservices\dto\GridLayoutDTO.java`
- **Declaration Type**: protected
- **Declaration Line**: 11
- **Has Getter**: True
- **Has Setter**: True

### BaseDTO
- **Has loginId**: False
- **File Path**: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/BaseDTO.java`

## Detailed Inheritance Analysis

### Classes with loginId source: declared

- **ApprovalGroupToLoginDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/ApprovalGroupToLoginDTO.java`

- **ApproveDeviceApprovalRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/ApproveDeviceApprovalRequestDTO.java`

- **AttachmentUpdateRequestDTO** extends **AttachmentRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/AttachmentUpdateRequestDTO.java`

- **CaFactoryCodeRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/CaFactoryCodeRequestDTO.java`

- **CaLinkedDocumentInsertRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/CaLinkedDocumentInsertRequestDTO.java`

- **CaSubscriptionDeleteRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/CaSubscriptionDeleteRequestDTO.java`

- **CaSubscriptionListRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/CaSubscriptionListRequestDTO.java`

- **CaSubscriptionUpdateRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/CaSubscriptionUpdateRequestDTO.java`

- **ChSubscriptionDeleteRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/ChSubscriptionDeleteRequestDTO.java`

- **ChSubscriptionListRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/ChSubscriptionListRequestDTO.java`

- **ChSubscriptionUpdateRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/ChSubscriptionUpdateRequestDTO.java`

- **CollapsiblePanelStateSettingsDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/CollapsiblePanelStateSettingsDTO.java`

- **CommCodeLoginIdRelationDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/CommCodeLoginIdRelationDTO.java`

- **CommCodeLoginIdRelationUpdateRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/CommCodeLoginIdRelationUpdateRequestDTO.java`

- **DeviceApprovalRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/DeviceApprovalRequestDTO.java`

- **DispositionManagerRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/DispositionManagerRequestDTO.java`

- **DMAttachmentRequestDTO** extends **AttachmentRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/DMAttachmentRequestDTO.java`

- **DmRecordGetRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/DmRecordGetRequestDTO.java`

- **EndUsePartModelLoginIdRelationUpdateRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/EndUsePartModelLoginIdRelationUpdateRequestDTO.java`

- **ExternalClockedInDataRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/ExternalClockedInDataRequestDTO.java`

- **FindFormLoginIdRequestDTO** extends **PaginationRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/FindFormLoginIdRequestDTO.java`

- **GetCollapsibleStateRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/GetCollapsibleStateRequestDTO.java`

- **GTransactLogRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/GTransactLogRequestDTO.java`

- **GtReprintReceiptsRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/GtReprintReceiptsRequestDTO.java`

- **gtToolCriteriaDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/gtToolCriteriaDTO.java`

- **IpCommodityToCommonCritRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/IpCommodityToCommonCritRequestDTO.java`

- **IpProcessToCommonCriteriaRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/IpProcessToCommonCriteriaRequestDTO.java`

- **ListCommCodeRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/ListCommCodeRequestDTO.java`

- **ListDMDocumentsRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/ListDMDocumentsRequestDTO.java`

- **MenuItemAccessMapRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/MenuItemAccessMapRequestDTO.java`

- **NcSubscriptionDeleteRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/NcSubscriptionDeleteRequestDTO.java`

- **NcSubscriptionListRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/NcSubscriptionListRequestDTO.java`

- **NcSubscriptionUpdateRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/NcSubscriptionUpdateRequestDTO.java`

- **OperationToCommonCriteriaRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/OperationToCommonCriteriaRequestDTO.java`

- **PartCriticalityDeleteOrReactivateRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/PartCriticalityDeleteOrReactivateRequestDTO.java`

- **PartGroupToCommonCriteriaRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/PartGroupToCommonCriteriaRequestDTO.java`

- **ProgramCodeListRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/ProgramCodeListRequestDTO.java`

- **PurchasingDetailClauseCreateRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/PurchasingDetailClauseCreateRequestDTO.java`

- **PurchasingDetailClauseDeleteRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/PurchasingDetailClauseDeleteRequestDTO.java`

- **PurchasingDetailClauseListRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/PurchasingDetailClauseListRequestDTO.java`

- **pwAdminRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/pwAdminRequestDTO.java`

- **QueryRequestDTO** extends **RequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/QueryRequestDTO.java`

- **RiPwadminRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/RiPwadminRequestDTO.java`

- **SaveChartOrdersInGDashboardUserWebRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/SaveChartOrdersInGDashboardUserWebRequestDTO.java`

- **SFEClockRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/SFEClockRequestDTO.java`

- **SkillPersonnelDataDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/SkillPersonnelDataDTO.java`

- **SnProcRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/SnProcRequestDTO.java`

- **SupplierDefaultRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/SupplierDefaultRequestDTO.java`

- **SupplierLetterDistributionRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/SupplierLetterDistributionRequestDTO.java`

- **SupplierPartCertificationsResponseDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/SupplierPartCertificationsResponseDTO.java`

- **SupplierProcessCapabilityResponseDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/SupplierProcessCapabilityResponseDTO.java`

- **TmPersonnelJobListDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/TmPersonnelJobListDTO.java`

- **TmPersonnelMasterQueryListRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/TmPersonnelMasterQueryListRequestDTO.java`

- **TmSkillsReportRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/TmSkillsReportRequestDTO.java`

- **WorkOrderApprovalValidationRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/WorkOrderApprovalValidationRequestDTO.java`

- **AmCommToCritSaveOrUpdateRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/AmCommToCritSaveOrUpdateRequestDTO.java`

- **AmPartGroupToCritSaveOrUpdateRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/AmPartGroupToCritSaveOrUpdateRequestDTO.java`

- **AmProcessToCritSaveOrUpdateRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/AmProcessToCritSaveOrUpdateRequestDTO.java`

- **ApplyCustomElementChangesToAllBatchInAGroupRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/ApplyCustomElementChangesToAllBatchInAGroupRequestDTO.java`

- **ApqCustomDataSaveRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/ApqCustomDataSaveRequestDTO.java`

- **ApqSubscriptionDeleteRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/ApqSubscriptionDeleteRequestDTO.java`

- **ApqTaskPlanSaveRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/ApqTaskPlanSaveRequestDTO.java`

- **AssetRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/AssetRequestDTO.java`

- **AssetSaveRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/AssetSaveRequestDTO.java`

- **AssetUsageIpSnResponseListDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/AssetUsageIpSnResponseListDTO.java`

- **BaseLoginIdRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/BaseLoginIdRequestDTO.java`

- **BaseNonconformanceDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/BaseNonconformanceDTO.java`

- **CaTaskPlanUpdateDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/CaTaskPlanUpdateDTO.java`

- **ChRecordGetRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/ChRecordGetRequestDTO.java`

- **CmSubscriptionDeleteRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/CmSubscriptionDeleteRequestDTO.java`

- **CmTaskPlanSaveRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/CmTaskPlanSaveRequestDTO.java`

- **ConsumableTransactionRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/ConsumableTransactionRequestDTO.java`

- **CustomDataSaveRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/CustomDataSaveRequestDTO.java`

- **CustomElementCreateRequestDTO** extends **CustomElementDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/CustomElementCreateRequestDTO.java`

- **CustomElementTraceableConfigReqDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/CustomElementTraceableConfigReqDTO.java`

- **DashboardUserTrendDeleteRequestDTO** extends **RequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/DashboardUserTrendDeleteRequestDTO.java`

- **EmailNotificationSuccessOrErrorMessageDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/EmailNotificationSuccessOrErrorMessageDTO.java`

- **EnableCustomDataCaptureRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/EnableCustomDataCaptureRequestDTO.java`

- **FindPersonOrApprGrpRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/FindPersonOrApprGrpRequestDTO.java`

- **FmeCustomDataSaveRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/FmeCustomDataSaveRequestDTO.java`

- **FmeSubscriptionDeleteRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/FmeSubscriptionDeleteRequestDTO.java`

- **FmeTaskPlanSaveRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/FmeTaskPlanSaveRequestDTO.java`

- **GetGridLayoutRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/GetGridLayoutRequestDTO.java`

- **GetInventoryRecordForTransactionOutResponseDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/GetInventoryRecordForTransactionOutResponseDTO.java`

- **GetInventoryRecordListForTransactionRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/GetInventoryRecordListForTransactionRequestDTO.java`

- **GetSplitterSettingsRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/GetSplitterSettingsRequestDTO.java`

- **GridLayoutDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/GridLayoutDTO.java`

- **GSetupDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/GSetupDTO.java`

- **GTransactLogResponseDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/GTransactLogResponseDTO.java`

- **HandHeldCheckInToolGetBUResponseDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/HandHeldCheckInToolGetBUResponseDTO.java`

- **HandHeldToolUsageGetOperationResponseDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/HandHeldToolUsageGetOperationResponseDTO.java`

- **HanHeldCheckInToolGetBUResponseDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/HanHeldCheckInToolGetBUResponseDTO.java`

- **LicenseRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/LicenseRequestDTO.java`

- **LoginIdProgramCodeAccessSaveUpdateDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/LoginIdProgramCodeAccessSaveUpdateDTO.java`

- **NcBaseDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/NcBaseDTO.java`

- **NcTypeRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/NcTypeRequestDTO.java`

- **NonconformanceGetRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/NonconformanceGetRequestDTO.java`

- **NonconformanceTaskSaveRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/NonconformanceTaskSaveRequestDTO.java`

- **NonconformCloseSaveRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/NonconformCloseSaveRequestDTO.java`

- **NonconformProcessToCloseRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/NonconformProcessToCloseRequestDTO.java`

- **PersonnelToSkillRelationQueryRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/PersonnelToSkillRelationQueryRequestDTO.java`

- **QIFUploadDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/QIFUploadDTO.java`

- **RecordLockingRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/RecordLockingRequestDTO.java`

- **ReorderDashboardTrendRequestDTO** extends **RequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/ReorderDashboardTrendRequestDTO.java`

- **RiPriorityUpdateRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/RiPriorityUpdateRequestDTO.java`

- **RskCustomDataSaveRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/RskCustomDataSaveRequestDTO.java`

- **RskSubscriptionDeleteRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/RskSubscriptionDeleteRequestDTO.java`

- **RskTaskPlanSaveRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/RskTaskPlanSaveRequestDTO.java`

- **SaveTcmTransactionInRecordRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/SaveTcmTransactionInRecordRequestDTO.java`

- **SfeBatchLockRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/SfeBatchLockRequestDTO.java`

- **SFEClockedInForWOStepRequestDTO** extends **RequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/SFEClockedInForWOStepRequestDTO.java`

- **SkillRelationListByPersonnelCommonRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/SkillRelationListByPersonnelCommonRequestDTO.java`

- **SplitterSettingsDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/SplitterSettingsDTO.java`

- **StandaloneTcCreateRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/StandaloneTcCreateRequestDTO.java`

- **SupervisedLoginIdRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/SupervisedLoginIdRequestDTO.java`

- **SupervisorAuthenticateResponseDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/SupervisorAuthenticateResponseDTO.java`

- **TestInspectCreateSetupRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/TestInspectCreateSetupRequestDTO.java`

- **TestInspectSaveRequestDTO** extends **TestInspectValidationRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/TestInspectSaveRequestDTO.java`

- **TraceableConfigurationApplyChangesRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/TraceableConfigurationApplyChangesRequestDTO.java`

- **TraceableConfigurationUpdateLowerLevelRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/TraceableConfigurationUpdateLowerLevelRequestDTO.java`

- **UpperLowerPartRevRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/UpperLowerPartRevRequestDTO.java`

- **UserChangePasswordRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/UserChangePasswordRequestDTO.java`

- **UserLoginRequestDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/UserLoginRequestDTO.java`

- **UserLoginResponseDTO** extends **BaseDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/UserLoginResponseDTO.java`

- **ValidatePermissionToDeleteRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: True
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/ValidatePermissionToDeleteRequestDTO.java`

### Classes with loginId source: neither

- **LoginIdQueryResponseDTO** extends **BaseDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/LoginIdQueryResponseDTO.java`

- **MassUpdateEndUsePartModelLoginRelRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/MassUpdateEndUsePartModelLoginRelRequestDTO.java`

- **NcReverseResponseDTO** extends **BaseDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/NcReverseResponseDTO.java`

- **SecGrpToLoginIdListResponseDTO** extends **BaseDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/SecGrpToLoginIdListResponseDTO.java`

- **SkillLevelListByLogInIdRequestDTO** extends **BaseRequestDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/SkillLevelListByLogInIdRequestDTO.java`

- **ApprovalGroupResponseDTO** extends **BaseDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/ApprovalGroupResponseDTO.java`

- **CaProcessResponseDTO** extends **BaseDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/CaProcessResponseDTO.java`

- **CaReverseResponseDTO** extends **BaseDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/CaReverseResponseDTO.java`

- **DmDocumentNextStatusResponseDTO** extends **BaseDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/DmDocumentNextStatusResponseDTO.java`

- **FindFormLoginIdResponseDTO** extends **BaseDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/FindFormLoginIdResponseDTO.java`

- **LoginIdSupplierAccessAllBusinessUnitsResponseDTO** extends **BaseDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/LoginIdSupplierAccessAllBusinessUnitsResponseDTO.java`

- **LoginIdSupplierAccessHistoryResponseDTO** extends **BaseDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/LoginIdSupplierAccessHistoryResponseDTO.java`

- **LoginIdSupplierAccessResponseDTO** extends **BaseDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/LoginIdSupplierAccessResponseDTO.java`

- **ModelNumberInfoResponseDTO** extends **BaseDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/ModelNumberInfoResponseDTO.java`

- **SaveOrUpdateLoginIdSupplierAccessResponseDTO** extends **BaseDTO**
  - Child has direct loginId: False
  - Parent has loginId: False
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/SaveOrUpdateLoginIdSupplierAccessResponseDTO.java`

### Classes with loginId source: inherited

- **GridConfigDTO** extends **GridLayoutDTO**
  - Child has direct loginId: False
  - Parent has loginId: True
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/GridConfigDTO.java`

- **OtherUserChangePasswordRequestDTO** extends **UserChangePasswordRequestDTO**
  - Child has direct loginId: False
  - Parent has loginId: True
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/OtherUserChangePasswordRequestDTO.java`

## Classes Truly Inheriting LoginId

These classes inherit loginId from their parent class and do not declare it themselves:

- **GridConfigDTO** inherits from **GridLayoutDTO**
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/GridConfigDTO.java`

- **OtherUserChangePasswordRequestDTO** inherits from **UserChangePasswordRequestDTO**
  - File: `./code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/OtherUserChangePasswordRequestDTO.java`

