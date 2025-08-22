import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import moment from "moment";
import { ActionItemHistoryRequestDTO } from "src/sm_client/app/common/dataservice/domain/actionItemHistoryRequestDTO.model";
import { ActionItemSaveUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/actionItemSaveUpdateRequestDTO.model";
import { AttachmentRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { CustomElementGetSaveDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetSaveDataRequestDTO.model";
import { CustomElementSaveRequestDto } from "src/sm_client/app/common/dataservice/dto/customElementSaveRequestDto.model";
import { DataSegmentOverrideRequestDTO } from "src/sm_client/app/common/dataservice/dto/dataSegmentOverrideRequestDTO.model";
import { DeletePieceDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/deletePieceDataRequestDTO.model";
import { GetCustomElementsInBatchRequestDTO } from "src/sm_client/app/common/dataservice/dto/getCustomElementsInBatchRequestDTO.model";
import { GetSfeBatchRecordsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getSfeBatchRecordsRequestDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { LoginIdQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdQueryRequestDTO.model";
import { MaterialExpirSupOverrideRequestDTO } from "src/sm_client/app/common/dataservice/dto/materialExpirSupOverrideRequestDTO.model";
import { MDCategoryCodeQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/mdCategoryCodeQueryRequestDTO.model";
import { MinStepSnRequestDTO } from "src/sm_client/app/common/dataservice/dto/minStepSnRequestDTO.model";
import { OutboundRecordCreationNonTcmReqDTO } from "src/sm_client/app/common/dataservice/dto/outboundRecordCreationNonTcmReqDTO.model";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { SFEInstructionDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEInstructionDataRequestDTO.model";
import { SFELowerLevelTransactMaterialGridDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFELowerLevelTransactMaterialGridDataRequestDTO.model";
import { SFEUpdateOperationNotesRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEUpdateOperationNotesRequestDTO.model";
import { SFEWitnessTransRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEWitnessTransRequestDTO.model";
import { SFEWitnessTransSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEWitnessTransSaveRequestDTO.model";
import { SpcCriteriaListRequestDTO } from "src/sm_client/app/common/dataservice/dto/spcCriteriaListRequestDTO.model";
import { SpcNumResultsRegisterRequestDTO } from "src/sm_client/app/common/dataservice/dto/spcNumResultsRegisterRequestDTO.model";
import { SpcNumResultRegisterRequestDTO } from "src/sm_client/app/common/dataservice/dto/spcNumResultRegisterRequestDTO.model";
import { SpcSessionUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/spcSessionUpdateRequestDTO.model";
import { SpcSetupListRequestDTO } from "src/sm_client/app/common/dataservice/dto/spcSetupListRequestDTO.model";
import { TcListRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcListRequestDTO.model";
import { TestInspectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/testInspectListRequestDTO.model";
import { TimeLapseOperationDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseOperationDataRequestDTO.model";
import { TimeLapseWarningDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseWarningDataRequestDTO.model";
import { UpdateGWorkOrdersPickListRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateGWorkOrdersPickListRequestDTO.model";
import { UpdateLotTransactionRecordRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateLotTransactionRecordRequestDTO.model";
import { UpdateSnTransactionRecordRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateSnTransactionRecordRequestDTO.model";
import { UpdateWorkOrderOperationStepsRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateWorkOrderOperationStepsRequestDTO.model";
import { ValidateInventoryForSingleUseItemNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateInventoryForSingleUseItemNumberRequestDTO.model";
import { WoBOMRequestDTO } from "src/sm_client/app/common/dataservice/dto/woBOMRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { SFEClockRequestDTO } from "src/sm_client/app/common/dataservice/dto/sfeClockRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { WorkOrderOperationRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderOperationRequestDTO.model";
import { SkillLevelOverrideDTO } from "src/sm_client/app/common/dataservice/dto/skillLevelOverrideDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { SupervisorAuthenticateRequestDTO } from "src/sm_client/app/common/dataservice/dto/supervisorAuthenticateRequestDTO.model";
import { TCMInventoryFindFormQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcmInventoryFindFormQueryRequestDTO.model";
import { GetGSerialAssignRecordsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGSerialAssignRecordsRequestDTO.model";
import { SFEToolUsageRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEToolUsageRequestDTO.model";
import { ApplyCustomElementChangesToAllBatchInAGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/applyCustomElementChangesToAllBatchInAGroupRequestDTO.model";
import { CureMaterialAllocationRecordRequestDTO } from "src/sm_client/app/common/dataservice/dto/cureMaterialAllocationRecordRequestDTO.model";
import { CustomElementsSaveInBatchRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementsSaveInBatchRequestDTO.model";
import { GetCustomDataCalcRunTimeDataForSnRequestDTO } from "src/sm_client/app/common/dataservice/dto/getCustomDataCalcRunTimeDataForSnRequestDTO.model";
import { GetGUiAssetSpecDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGUiAssetSpecDataRequestDTO.model";
import { GetMaterialAllocationListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getMaterialAllocationListRequestDTO.model";
import { GetSfeBatchesByPksRequestDTO } from "src/sm_client/app/common/dataservice/dto/getSfeBatchesByPksRequestDTO.model";
import { SFEClockOnValidationsRequestDTO } from "src/sm_client/app/common/dataservice/dto/sfeClockOnValidationsRequestDTO.model";
import { SFEToolUsageDTO } from "src/sm_client/app/common/dataservice/dto/sFEToolUsageDTO.model";
import { SFETraceabilityValidationRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFETraceabilityValidationRequestDTO.model";
import { WoOperationStepCompletionQtyUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/woOperationStepCompletionQtyUpdateRequestDTO.model";
import { WoOperationStepUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/woOperationStepUpdateRequestDTO.model";
import { WorkOrderCompleteRequest } from "src/sm_client/app/common/dataservice/dto/workOrderCompleteRequest.model";
import { SFEOperationNotesRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEOperationNotesRequestDTO.model";
import { UserSettingsRequestDTO } from "src/sm_client/app/common/dataservice/dto/userSettingsRequestDTO.model";
import { BatchInformationForWorkOrdersRequestDTO } from "src/sm_client/app/common/dataservice/dto/batchInformationForWorkOrdersRequestDTO.model";
import { CustomElementGetSaveDataForMultipleStepsRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetSaveDataForMultipleStepsRequestDTO.model";
import { GetGroupManagementWoListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGroupManagementWoListRequestDTO.model";
import { GetOpStepsInfoListForGroupCreationRequestDTO } from "src/sm_client/app/common/dataservice/dto/getOpStepsInfoListForGroupCreationRequestDTO.model";
import { OperationCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/operationCodeRequestDTO.model";
import { RecordAssetNumberValidationRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordAssetNumberValidationRequestDTO.model";
import { SaveCustomDataCalcRunTimeForSnRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveCustomDataCalcRunTimeForSnRequestDTO.model";
import { SaveSfeGroupNotesRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveSfeGroupNotesRequestDTO.model";
import { SfeBatchLockRequestDTO } from "src/sm_client/app/common/dataservice/dto/sfeBatchLockRequestDTO.model";
import { SfeInstructionDataForGroupManagementRequestDTO } from "src/sm_client/app/common/dataservice/dto/sfeInstructionDataForGroupManagementRequestDTO.model";
import { SfeSetWorkingQuantityRequestDTO } from "src/sm_client/app/common/dataservice/dto/sfeSetWorkingQuantityRequestDTO.model";
import { SfeWorkOrderGroupDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/sfeWorkOrderGroupDeleteRequestDTO.model";
import { SfeWorkOrderGroupsCreateRequestDTO } from "src/sm_client/app/common/dataservice/dto/sfeWorkOrderGroupsCreateRequestDTO.model";
import { TcBOMUpperRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcBOMUpperRequestDTO.model";
import { TcCreateRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcCreateRequestDTO.model";
import { TCMInventorySaveOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/tCMInventorySaveOrUpdateRequestDTO.model";
import { TraceableConfigurationLotCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/traceableConfigurationLotCodeRequestDTO.model";
import { UpperLowerPartRevRequestDTO } from "src/sm_client/app/common/dataservice/dto/upperLowerPartRevRequestDTO.model";
import { ValidateAllRecordAssetElementDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateAllRecordAssetElementDataRequestDTO.model";
import { GetWorkOrderOperationStepsForMassUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/getWorkOrderOperationStepsForMassUpdateRequestDTO.model";
import { ShopFloorExecutionDomain } from "./shopFloorExecution.domain";
import { TcmInventoryWorkOrderDataDTO } from "src/sm_client/app/common/dataservice/dto/tcmInventoryWorkOrderDataDTO.model";
import { Observable } from "rxjs";
import { ItemMasterResponseDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterResponseDTO.model";
import { TCMInventoryListDTO } from "src/sm_client/app/common/dataservice/dto/tCMInventoryListDTO.model";
import { ManufacturingPlanRequestDTO } from "src/sm_client/app/common/dataservice/dto/manufacturingPlanRequestDTO.model";
import { GetSplitterSettingsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getSplitterSettingsRequestDTO.model";
import { SplitterSettingsDTO } from "src/sm_client/app/common/dataservice/dto/splitterSettingsDTO.model";
import { ValidateUserSkillsResponseDTO } from "src/sm_client/app/common/dataservice/dto/validateUserSkillsResponseDTO.model";
import { ShopFloorExecutionComponent } from "./shopFloorExecution.component";
import { TCMInventoryListFindFormResponseDTO } from "src/sm_client/app/common/dataservice/dto/tcmInventoryListFindFormResponseDTO.model";
import { TraceableConfigurationLotCodeResponseDTO } from "src/sm_client/app/common/dataservice/dto/traceableConfigurationLotCodeResponseDTO.model";
import { SerialNumberByStepRequestDTO } from "src/sm_client/app/common/dataservice/dto/serialNumberByStepRequestDTO.model";
import { SnToolUsageListDTO } from "src/sm_client/app/common/dataservice/dto/snToolUsageListDTO.model";

@Injectable({
    providedIn: "root"
})
export class ShopFloorExecutionService {
    constructor(private angularDataService: AngularDataService) {

    }

    saveOrUpdateSpcSession(request: SpcSessionUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateSpcSession(request).pipe(map(response => response.body));
    }

    registerSpcNumResults(request: SpcNumResultsRegisterRequestDTO) {
        return this.angularDataService.registerSpcNumResults(request).pipe(map(response => response.body));
    }

    registerSpcNumResult(request: SpcNumResultRegisterRequestDTO) {
        return this.angularDataService.registerSpcNumResult(request).pipe(map(response => response.body));
    }

    getSpcSetup(request: SpcSetupListRequestDTO) {
        return this.angularDataService.getSpcSetup(request).pipe(map(response => response.body));
    }

    listSpcCriteria(request: SpcCriteriaListRequestDTO) {
        return this.angularDataService.listSpcCriteria(request).pipe(map(response => response.body));
    }

    validateUserSkillLevelForOperation(request: TestInspectListRequestDTO): Observable<ValidateUserSkillsResponseDTO> {
        return this.angularDataService.validateUserSkillLevelForOperation(request).pipe(map(response => response.body));
    }

    getWitnessTransList(params: SFEWitnessTransRequestDTO) {//not used, for later witness work.
        return this.angularDataService.getWitnessTransList(params).pipe(map(response => response.body));
    }

    saveSFEWitnessData(params: SFEWitnessTransSaveRequestDTO) {
        return this.angularDataService.saveSFEWitnessData(params).pipe(map(response => response.body));
    }

    getOpNonWitnessedAsssignedSN(params: SFEWitnessTransRequestDTO) {
        return this.angularDataService.getOpNonWitnessedAsssignedSN(params).pipe(map(response => response.body));
    }

    getOpWitnessedComplete(params: SFEWitnessTransRequestDTO) {
        return this.angularDataService.getOpWitnessedComplete(params).pipe(map(response => response.body));
    }

    getOpNonWitnessedSn(params: SFEWitnessTransRequestDTO) {
        return this.angularDataService.getOpNonWitnessedSn(params).pipe(map(response => response.body));
    }

    getOpWitnessTransList(params: SFEWitnessTransRequestDTO) {
        return this.angularDataService.getOpWitnessTransList(params).pipe(map(response => response.body));
    }

    getOpWitnessTransListWithLoginIdDetails(params: SFEWitnessTransRequestDTO) {
        return this.angularDataService.getOpWitnessTransListWithLoginIdDetails(params).pipe(map(response => response.body));
    }

    updateOperationNotes(request: SFEUpdateOperationNotesRequestDTO) {
        return this.angularDataService.updateOperationNotes(request).pipe(map(response => response.body));
    }

    getSavedCustomElementDataForSn(request: CustomElementGetSaveDataRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForSn(request).pipe(map(response => response.body));
    }

    saveCustomElementDataForSn(request: CustomElementSaveRequestDto) {
        return this.angularDataService.saveCustomElementDataForSn(request).pipe(map(response => response.body));
    }

    getSavedCustomElementDataForSnAll(request: CustomElementGetSaveDataRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForSnAll(request).pipe(map(response => response.body));
    }

    getMinStepSn(request: MinStepSnRequestDTO) {
        return this.angularDataService.getMinStepSn(request).pipe(map(response => response.body));
    }

    getWorkOrderOperationStep(request: MinStepSnRequestDTO) {
        return this.angularDataService.getWorkOrderOperationStep(request).pipe(map(response => response.body));
    }

    startWorkOrderOperation(request: UpdateWorkOrderOperationStepsRequestDTO) {
        return this.angularDataService.startWorkOrderOperation(request).pipe(map(response => response.body));
    }

    reverseOperationStatus(params: UpdateWorkOrderOperationStepsRequestDTO) {
        return this.angularDataService.reverseOperationStatus(params).pipe(map(response => response.body));
    }

    getLoginIdQueryResult(params: LoginIdQueryRequestDTO) {
        return this.angularDataService.getLoginIdQueryResult(params).pipe(map(response => response.body));
    }

    getSFEInstructionData(request: SFEInstructionDataRequestDTO) {
        return this.angularDataService.getSFEInstructionData(request).pipe(map(response => response.body));
    }

    getTraceableConfigList ( params: TcListRequestDTO ) {
        return this.angularDataService.getTraceableConfigList( params ).pipe(map(response => response.body));
    }

    deletePieceData ( params: DeletePieceDataRequestDTO ) {
        return this.angularDataService.deletePieceData( params ).pipe(map(response => response.body));
    }

    getSavedCustomDataForAllRevision(params: CustomElementGetSaveDataRequestDTO) {
        return this.angularDataService.getSavedCustomDataForAllRevision(params).pipe(map(response => response.body));
    }

    getGCategoryList(params: MDCategoryCodeQueryRequestDTO) {
        return this.angularDataService.getGCategoryList(params).pipe(map(response => response.body));
    }

    saveOrUpdateActionItem(params: ActionItemSaveUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateActionItem(params).pipe(map(response => response.body));
    }

    getActionItemHistory(params: ActionItemHistoryRequestDTO) {
        return this.angularDataService.getActionItemHistory(params).pipe(map(response => response.body));
    }

    recordLockStatus(params: RecordLockingRequestDTO) {
        return this.angularDataService.recordLockStatus(params).pipe(map(response => response.body));
    }

    lockRecord(params: RecordLockingRequestDTO) {
        return this.angularDataService.lockRecord(params).pipe(map(response => response.body));
    }

    unLockRecord(params: RecordLockingRequestDTO) {
        return this.angularDataService.unLockRecord(params, false).pipe(map(response => response.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(map(response => response.body));
    }

    getMaterialExpirViewOverrideList(params: MaterialExpirSupOverrideRequestDTO) {
        return this.angularDataService.getMaterialExpirViewOverrideList(params).pipe(map(response => response.body));
    }

    getTimeLapseInfoGridData(params: TimeLapseOperationDataRequestDTO) {
        return this.angularDataService.getTimeLapseOperationData(params).pipe(map(response => response.body));
    }

    checkForTimeLapseWarning(params: TimeLapseWarningDataRequestDTO) {
        return this.angularDataService.getTimeLapseWarningData(params).pipe(map(response => response.body));
    }

    getLowerLevelTransactionTypeList(params: BaseRequestDTO) {
        return this.angularDataService.getLowerLevelTransactionTypeList(params).pipe(map(response => response.body));
    }

    getLowerLevelTransactMaterialGridData(params: SFELowerLevelTransactMaterialGridDataRequestDTO) {
        return this.angularDataService.getLowerLevelTransactMaterialGridData(params).pipe(map(response => response.body));
    }

    updateLotTransactionRecord(params: UpdateLotTransactionRecordRequestDTO) {
        return this.angularDataService.updateLotTransactionRecord(params).pipe(map(response => response.body));
    }

    updateSnTransactionRecord(params: UpdateSnTransactionRecordRequestDTO) {
        return this.angularDataService.updateSnTransactionRecord(params).pipe(map(response => response.body));
    }

    createOutboundRecordNonTcm(params: OutboundRecordCreationNonTcmReqDTO) {
        return this.angularDataService.createOutboundRecordNonTcm(params).pipe(map(response => response.body));
    }

    createOrUpdateGWorkOrdersPickListRecord(params: UpdateGWorkOrdersPickListRequestDTO) {
        return this.angularDataService.createOrUpdateGWorkOrdersPickListRecord(params);
    }

    getSfeBatchRecords(params: GetSfeBatchRecordsRequestDTO) {
        return this.angularDataService.getSfeBatchRecords(params).pipe(map(response => response.body));
    }

    getItemMaster(params: ItemMasterRequestDTO): Observable<ItemMasterResponseDTO> {
        return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));
    }

    overrideDataSegment(params: DataSegmentOverrideRequestDTO) {
        return this.angularDataService.overrideDataSegment(params).pipe(map(response => response.body));
    }

    getDataSegmentOverrideList(params: DataSegmentOverrideRequestDTO) {
        return this.angularDataService.getDataSegmentOverrideList(params).pipe(map(response => response.body));
    }

    getAttachment(request: AttachmentRequestDTO) {
        return this.angularDataService.getAdhocAttachment(request).pipe(map(response => response.body));
    }

    getWoBOM(request: WoBOMRequestDTO) {
        return this.angularDataService.getWoBOM(request).pipe(map(response => response.body));
    }

    getAllCustomElementsInBatch(params: GetCustomElementsInBatchRequestDTO) {
        return this.angularDataService.getAllCustomElementsInBatch(params).pipe(map(response => response.body));
    }

    validateLowerTcForSingleUseItemNumber(params: ValidateInventoryForSingleUseItemNumberRequestDTO) {
        return this.angularDataService.validateLowerTcForSingleUseItemNumber(params).pipe(map(response => response.body));
    }

    getSfeClockState(params?: SFEClockRequestDTO) {
        return this.angularDataService.getSfeClockState(params);
    }

    saveSFSessionVars(params: UserSettingsRequestDTO) {
        return this.angularDataService.saveSFSessionVars(params).pipe(map(response => response.body));
    }

    getSFEPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getSFEPwAdmin(params).pipe(map(response => response.body));
    }

    getSnSetup() {
        return this.angularDataService.getSnSetup().pipe(map(response => response.body));
    }

    getOperationsList(params: WorkOrderOperationRequestDTO) { 
        return this.angularDataService.getOperationsList(params).pipe(map(response => response.body));
    }

    checkSkillOverride(params: SkillLevelOverrideDTO) {
        return this.angularDataService.checkSkillOverride(params);
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(map(response => response.body));
    }

    supervisorAuthenticate(params: SupervisorAuthenticateRequestDTO) {
        return this.angularDataService.supervisorAuthenticate(params);
    }

    saveSkillOverride(params: SkillLevelOverrideDTO) {
        return this.angularDataService.saveSkillOverride(params).pipe(map(response => response.body));
    }

    getCurrentDBTime() {
        return this.angularDataService.getCurrentDBTime();
    }

    getAssignedSerialNumbersForWorkOrder(params: SerialNumberByStepRequestDTO) {
        return this.angularDataService.getAssignedSerialNumbersForWorkOrder(params).pipe(map(response => response.body));
    }

    findInventoryItemNumberList(params : TCMInventoryFindFormQueryRequestDTO): Observable<TCMInventoryListFindFormResponseDTO> {
        return this.angularDataService.findInventoryItemNumberList(params);
    }

    checkWorkOrderAllocationStatus(params : TcmInventoryWorkOrderDataDTO) {
        return this.angularDataService.checkWorkOrderAllocationStatus(params);
    }

    getSnTransHistForWoStep(params: GetGSerialAssignRecordsRequestDTO) {
        return this.angularDataService.getSnTransHistForWoStep(params).pipe(map(response => response.body));
    }

    getShopRecordToolsData(params: SFEToolUsageRequestDTO) {
        return this.angularDataService.getShopRecordToolsData(params).pipe(map(response => response.body));
    }

    validateToolNumber(toolNum: string, gageValidate: string, preventInactiveRecords?: boolean) {
        return this.angularDataService.validateToolNumber(toolNum, gageValidate, preventInactiveRecords).pipe(map(response => response.body));
    }
    
    snDeleteToolList(params: SnToolUsageListDTO) {
        return this.angularDataService.snDeleteToolList(params).pipe(map(response => response.body));
    }

    getSFEAssetUsageData(params: SFEToolUsageRequestDTO) {
        return this.angularDataService.getSFEAssetUsageData(params).pipe(map(response => response.body));
    }

    saveSFEAssetUsageTool(params: SFEToolUsageDTO) {
        return this.angularDataService.saveSFEAssetuUsageTool(params).pipe(map(response => response.body));
    }

    deleteSFEAssetUsageTool(params: SFEToolUsageDTO) {
        return this.angularDataService.deleteSFEAssetUsageTool(params).pipe(map(response => response.body));
    }

    getCustomDataCalcRunTimeDataForSn(params: GetCustomDataCalcRunTimeDataForSnRequestDTO) {
        return this.angularDataService.getCustomDataCalcRunTimeDataForSn(params).pipe(map(response => response.body));
    }

    getTraceabilityValidationResult(params: SFETraceabilityValidationRequestDTO) {
        return this.angularDataService.getTraceabilityValidationResult(params).pipe(map(response => response.body));
    }

    updateWoOperationStepMfgPctUpdate(params: WoOperationStepUpdateRequestDTO) {
        return this.angularDataService.updateWoOperationStepMfgPctUpdate(params).pipe(map(response => response.body));
    }

    updateCompletionQuantities(params: WoOperationStepCompletionQtyUpdateRequestDTO) { 
        return this.angularDataService.updateCompletionQuantities(params).pipe(map(response => response.body));
    }

    woCloseValidation(params: WorkOrderCompleteRequest) {
        return this.angularDataService.woCloseValidation(params).pipe(map(response => response.body));
    }

    completeWorkOrderAfterCompeteAllWoSteps(params: WoOperationStepCompletionQtyUpdateRequestDTO) { 
        return this.angularDataService.completeWorkOrderAfterCompeteAllWoSteps(params).pipe(map(response => response.body));
    }

    clockOnValidation(params: SFEClockOnValidationsRequestDTO) { 
        return this.angularDataService.clockOnValidation(params);
    }

    getGUiAssetSpecData(params: GetGUiAssetSpecDataRequestDTO) {
        return this.angularDataService.getGUiAssetSpecData(params).pipe(map(response => response.body));
    }

    getGSerialAssignRecords(params: GetGSerialAssignRecordsRequestDTO) { 
        return this.angularDataService.getGSerialAssignRecords(params);
    }

    saveCustomElementsInBatches(params: CustomElementsSaveInBatchRequestDTO) {
        return this.angularDataService.saveCustomElementsInBatches(params).pipe(map(response => response.body));
    }

    getBatchRecordsByPks(params: GetSfeBatchesByPksRequestDTO) {
        return this.angularDataService.getBatchRecordsByPks(params).pipe(map(response => response.body));
    }

    applyCustomDataChangesFromShopDataToAllBatchesInAGroup(params: ApplyCustomElementChangesToAllBatchInAGroupRequestDTO) { 
        return this.angularDataService.applyCustomDataChangesFromShopDataToAllBatchesInAGroup(params).pipe(map(response => response.body));
    }

    getMaterialAllocationListWithBlankDataSegment(params: GetMaterialAllocationListRequestDTO) { 
        return this.angularDataService.getMaterialAllocationListWithBlankDataSegment(params).pipe(map(response => response.body));
    }

    saveMaterialAllocationListForDataSegment(params: CureMaterialAllocationRecordRequestDTO) { 
        return this.angularDataService.saveMaterialAllocationListForDataSegment(params).pipe(map(response => response.body));
    }

    sfeCureMaterialAllocationRecord(params: CureMaterialAllocationRecordRequestDTO) { 
        return this.angularDataService.sfeCureMaterialAllocationRecord(params).pipe(map(response => response.body));
    }

    getOperationNotes(params: SFEOperationNotesRequestDTO) { 
        return this.angularDataService.getOperationNotes(params).pipe(map(response => response.body));
    }

    getSnPwAdmin(params: pwAdminRequestDTO) { 
        return this.angularDataService.getSnPwAdmin(params).pipe(map(response => response.body));
    }

    getUserPref(params: UserSettingsRequestDTO) {
        return this.angularDataService.getUserPref(params).pipe(map(response => response.body));
    }

    getConfigurationPartRev(params: UpperLowerPartRevRequestDTO) {
        return this.angularDataService.getConfigurationPartRev(params).pipe(map(response => response.body));
    }
    
    getTraceableBOMUpper(params: TcBOMUpperRequestDTO) {
        return this.angularDataService.getTraceableBOMUpper(params).pipe(map(response => response.body));
    }

    createTc(params: TcCreateRequestDTO) {
        return this.angularDataService.createTc(params).pipe(map(response => response.body));
    }

    saveCustomDataCalcRunTimeDataForSn(params: SaveCustomDataCalcRunTimeForSnRequestDTO) {
        return this.angularDataService.saveCustomDataCalcRunTimeDataForSn(params).pipe(map(response => response.body));
    }

    saveOrUpdateInventory(params: TCMInventorySaveOrUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateInventory(params).pipe(map(response => response.body));
    }

    getInventoryList(params: TCMInventoryFindFormQueryRequestDTO): Observable<TCMInventoryListDTO> {
        return this.angularDataService.getInventoryList(params).pipe(map(response => response.body));
    }

    lookupLotCode (params: TraceableConfigurationLotCodeRequestDTO, hideLoadPanel: boolean = false): Observable<TraceableConfigurationLotCodeResponseDTO> {
        return this.angularDataService.lookupLotCode(params, hideLoadPanel).pipe(map(response => response.body));
    }

    //TODO: migration: double check while using the method
    getInspectMachineFuncResponse(url?: string, params?: any) {
        return this.angularDataService.getInspectMachineFuncResponse(url, params);
    }

    validateRecordAssetNumber(params: RecordAssetNumberValidationRequestDTO) {
        return this.angularDataService.validateRecordAssetNumber(params).pipe(map(response => response.body));
    }

    validateAllRecordAssetElementData(params: ValidateAllRecordAssetElementDataRequestDTO) {
        return this.angularDataService.validateAllRecordAssetElementData(params).pipe(map(response => response.body));
    }

    checkEligibilityToShowRevisionChangeWarning(params: SFEInstructionDataRequestDTO) {
        return this.angularDataService.checkEligibilityToShowRevisionChangeWarning(params).pipe(map(response => response.body));
    }

    saveRevisionWarningAcknowledgment(params: SFEInstructionDataRequestDTO) {
        return this.angularDataService.saveRevisionWarningAcknowledgment(params).pipe(map(response => response.body));
    }

    materialAllocationCureValidate(params: WoOperationStepCompletionQtyUpdateRequestDTO) {
        return this.angularDataService.materialAllocationCureValidate(params).pipe(map(response => response.body));
    }

    getAllOpenGroupsByBusinessUnit(params: BaseRequestDTO) {
        return this.angularDataService.getAllOpenGroupsByBusinessUnit(params).pipe(map(response => response.body));
    }

    getSfeGroupManagemenWoListing(params: GetGroupManagementWoListRequestDTO) {
        return this.angularDataService.getSfeGroupManagemenWoListing(params).pipe(map(response => response.body));
    }

    getSfeInstructionDataForGroupManagement(params: SfeInstructionDataForGroupManagementRequestDTO) {
        return this.angularDataService.getSfeInstructionDataForGroupManagement(params).pipe(map(response => response.body));
    }

    groupManagementSetWorkingQuantity(params: SfeSetWorkingQuantityRequestDTO) {
        return this.angularDataService.groupManagementSetWorkingQuantity(params).pipe(map(response => response.body));
    }

    deleteSfeWorkOrderGroupRow(params: SfeWorkOrderGroupDeleteRequestDTO) {
        return this.angularDataService.deleteSfeWorkOrderGroupRow(params).pipe(map(response => response.body));
    }

    createSfeWorkOrderGroups(params: SfeWorkOrderGroupsCreateRequestDTO) {
        return this.angularDataService.createSfeWorkOrderGroups(params).pipe(map(response => response.body));
    }

    getSavedElementDataForMultipleSn(params: CustomElementGetSaveDataForMultipleStepsRequestDTO) {
        return this.angularDataService.getSavedElementDataForMultipleSn(params).pipe(map(response => response.body));
    }

    saveSfeGroupNotes(params: SaveSfeGroupNotesRequestDTO) {
        return this.angularDataService.saveSfeGroupNotes(params).pipe(map(response => response.body));
    }

    getCustomElementsFromBothOpAndSpecInst(params: SFEInstructionDataRequestDTO) {
        return this.angularDataService.getCustomElementsFromBothOpAndSpecInst(params).pipe(map(response => response.body));
    }

    unlockBatchRecord(params: SfeBatchLockRequestDTO, cleanup: boolean = false, hideLoadPanel?: boolean) {
        return this.angularDataService.unlockBatchRecord(params, cleanup, hideLoadPanel).pipe(map(response => response.body));
    }

    lockBatchRecord(params: SfeBatchLockRequestDTO) {
        return this.angularDataService.lockBatchRecord(params).pipe(map(response => response.body));
    }

    getSfeMultipleOperationClockOnWarningData(params: SFEClockRequestDTO) {
        return this.angularDataService.getSfeMultipleOperationClockOnWarningData(params).pipe(map(response => response.body));
    }

    getBatchInformationForWorkOrders(params: BatchInformationForWorkOrdersRequestDTO) {
        return this.angularDataService.getBatchInformationForWorkOrders(params).pipe(map(response => response.body));
    }

    validateOperationCodeForGroupCreation(params: OperationCodeRequestDTO) {
        return this.angularDataService.validateOperationCodeForGroupCreation(params).pipe(map(response => response.body));
    }

    getOpAndWoSpecificStepsListForGroupCreation(params: GetOpStepsInfoListForGroupCreationRequestDTO) {
        return this.angularDataService.getOpAndWoSpecificStepsListForGroupCreation(params).pipe(map(response => response.body));
    }

    getTcmImSetup(params: BaseRequestDTO) {
        return this.angularDataService.getTcmImSetup(params).pipe(map(response => response.body));
    }

    getSFSessionVars(params: UserSettingsRequestDTO) {
        return this.angularDataService.getSFSessionVars(params).pipe(map(response => response.body));
    }

    changeWorkOrderStatusToWIPIfRel(params: GetWorkOrderOperationStepsForMassUpdateRequestDTO) {
        return this.angularDataService.changeWorkOrderStatusToWIPIfRel(params).pipe(map(response => response.body));
    }

    getManufacturingPlan (params: ManufacturingPlanRequestDTO) {
        return this.angularDataService.getManufacturingPlan(params).pipe(map(response => response.body ));
    }

    getSplitterSettings(params: GetSplitterSettingsRequestDTO) {
        return this.angularDataService.getSplitterSettings(params).pipe(map(response => response.body ));
    }

    setSplitterSettings(params: SplitterSettingsDTO) {
        return this.angularDataService.setSplitterSettings(params).pipe(map(response => response.body ));
    }
    
    getTimeLapseNonSerializedBatchSelectGridColumns(lang: Map<string, string>): TipGridColumn[] {
        return [
            {
                "alignment": "center",
                "dataField": 'status',
                "caption":   lang["BATCH_STATUS"]
            },
            {
                "alignment": "center",
                "dataField": 'startDateTime',
                "dataType":  'datetime',
                "caption":   lang["START_DATE_TIME"]
            },
            {
                "alignment": "center",
                "dataField": 'quantity',
                "caption":   lang["QUANTITY"]
            },
            {
                "alignment": "center",
                "dataField": 'batchNumber',
                "caption":   lang["BATCH_NO"]
            }
        ];
    }

    getBomPartRevListColumns(lang: Map<string, string>): TipGridColumn[] {
        return [
            {
                "alignment": "center",
                "dataField": 'ulPartNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": "center",
                "dataField": 'ulPartRev',
                "caption":   lang["PART_REVISION"]
            },
            {
                "alignment": "center",
                "dataField": 'workOrder',
                "caption":   lang["WORK_ORDER"]
            }

        ];
    }

    getTimeLapseSerializedBatchSelectGridColumns(lang: Map<string, string>): TipGridColumn[] {
        return [
            {
                "alignment": "center",
                "dataField": 'status',
                "caption":   lang["BATCH_STATUS"]
            },
            {
                "alignment": "center",
                "dataField": 'startDateTime',
                "dataType":  'datetime',
                "caption":   lang["START_DATE_TIME"]
            },
            {
                "alignment": "center",
                "dataField": 'serialNumber',
                "caption":   lang["SERIAL_NUMBER"]
            },
            {
                "alignment": "center",
                "dataField": 'batchNumber',
                "caption":   lang["BATCH_NO"]
            }
        ];
    }

    getSerialGroupStepSelectGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang["WORK_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang["STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang["STEP_ORDER_SUB"]
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang["OPERATION_CODE_DESCRIPTION"]
            },
        ];
        return columns;
    }

    getActionItemsGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'actionItemNumber',
                "caption":   lang["ACTION_ITEM_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'status',
                "caption":   lang["STATUS"]
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang["WORK_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang["PROJECT"]
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang["CONTRACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang["CATEGORY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang["STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang["STEP_ORDER_SUB"]
            },
            {
                "alignment": 'center',
                "dataField": 'author',
                "caption":   lang["AUTHOR"]
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateCreated',
                "format":    'MM/dd/yyyy',
                "caption":   lang["DATE_CREATED"]
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateResolved',
                "format":    'MM/dd/yyyy',
                "caption":   lang["DATE_RESOLVED"]
            },
            {
                "alignment": 'center',
                "dataField": 'resolvedBy',
                "caption":   lang["RESOLVED_BY"]
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy',
                "caption":   lang["DATE_REVISED"]
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang["REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'assignedTo',
                "caption":   lang["ASSIGNED_TO"]
            }
        ];
        return columns;
    }

    getSerialListingForGroupCreationGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "allowEditing": true,
                "caption":      lang["WORK_ORDER"]
            },
            {
                "alignment":    'center',
                "dataField":    'serialNumber',
                "allowEditing": true,
                "caption":      lang["SERIAL_NUMBER"]
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrder',
                "allowEditing": true,
                "caption":      lang["STEP_ORDER"]
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderSub',
                "allowEditing": true,
                "caption":      lang["STEP_ORDER_SUB"]
            },
            {
                "alignment":    'center',
                "dataField":    'dataSegments',
                "allowEditing": false,
                "caption":      lang["DATA_SEGMENTS"]
            },
        ];
        return columns;
    }

    getSfeClock(params: SFEClockRequestDTO) {
        return this.angularDataService.getSfeClock(params).pipe(map(response => response.body));
    }

    getShopDataCollectionGridColumns(lang: Map<string, string>): TipGridColumn[]  {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang["TOOL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang["DESCRIPTION"]
            },
        ];
        return columns;
    }

    getSkillLevelInfoGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang["SKILL_LEVEL"]
            },
            {
                "alignment": 'center',
                "dataField": 'skillDesc',
                "caption":   lang["SKILL_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'skillCurrent',
                "caption":   lang["SKILL_CURRENT"]
            },
            {
                "alignment": 'center',
                "dataField": 'hasSkillObtained',
                "caption":   lang["OBTAINED"]
            },
            {
                "alignment": 'center',
                "dataField": 'hasSkillExpired',
                "caption":   lang["EXPIRED"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateExpired',
                "dataType":  'date',
                "caption":   lang["DATE_EXPIRED"]
            }
        ];
        return columns;
    }

    getWitnessHistListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'whoWitnessed',
                "caption":   lang["LOGIN_ID"],
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang["FIRST_NAME"],
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang["LAST_NAME"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateWitnessed',
                "caption":   lang["DATE_WITNESSED"],
            },
            {
                "alignment": 'center',
                "dataField": 'serialNum',
                "caption":   lang["SERIAL_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang["WITNESS_QUANTITY"],
            },
        ];
        return columns;
    }

    getOpListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang["STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'opcodeRevision',
                "caption":   lang["OPERATION_CODE_REVISION"],
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang["OPERATION_CODE_DESCRIPTION"],
            },
            {
                "alignment":    'center',
                "dataField":    'operationStatus',
                "caption":      lang["OPERATION_STATUS"],
                "calculateCellValue": (rowData) => this.calculateOperationStatusCellDislayValue(rowData, lang)
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang["OPERATION_METHOD"],
                "calculateCellValue": (rowData) => this.calculateOperationMethodCellDislayValue(rowData, lang)
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang["MFG_COMPLETION_QTY"],
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang["ACCEPTED_QTY"],
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang["SCRAPPED_QTY"],
            },
            {
                "alignment": 'center',
                "dataField": 'qtyNcr',
                "caption":   lang["NCR_QTY"],
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderQty',
                "caption":   lang["TOTAL_QTY"],
            },
            {
                "alignment":          'center',
                "dataField":          'reqToolUsage',
                "caption":            lang["REQUIRE_TOOL_NUMBER_ENTRY"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reqToolUsage == 'T' || data.reqToolUsage == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'minToolsRequired',
                "caption":   lang["MINIMUM_NUMBER_OF_TOOL_REQUIRED"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang["STEP_ORDER_DESC"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang["SUB_STEP_ORDER"],
            },

            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"],
                "visible":   false,
            },
            {
                "alignment":          'center',
                "dataField":          'preventIfPriorIncomplete',
                "caption":            lang["PREVENT_PROCESSING_IF_PRIOR_OPERATIONS_ARE_INCOMPLETE"],
                "allowEditing":       false,
                "dataType":           'boolean',
                "width":              190,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventIfPriorIncomplete == 'T' || data.preventIfPriorIncomplete == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang["INSPECTION"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang["MANUFACTURING"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang["OSP"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang["REWORK_STEP"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'reworkType',
                "caption":   lang["REWORK_TYPE"],
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "caption":   lang["DEPARTMENT_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang["WORK_CENTER"],
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang["OPERATION_HOURS"],
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang["ALTERNATE_OPERATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'priorityOverrideType',
                "caption":   lang["PRIORITY_OVERRIDE_TYPE"],
            },
            {
                "alignment": 'center',
                "dataField": 'reqSfeWitness',
                "width":     140,
                "caption":   lang["SFE_OP_WITNESS_REQUIRED"],
            },
            {
                "alignment": 'center',
                "dataField": 'alternateGrp',
                "caption":   lang["ALTERNATE_GROUP"],
            },
            {
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang["OPERATOR_ASSIGNED"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'totalRunHours',
                "caption":      lang["TOTAL_RUN_HOURS"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'mfgPercentageCmplt',
                "caption":      lang["MFG_PERCENTAGE_COMPLETE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'stepQty',
                "caption":   lang['STEP_QUANTITY']
            },
            {
                "alignment":          'center',
                "dataField":          'dataCapture',
                "caption":            lang['DATA_CAPTURE'],
                "allowEditing":       false,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.dataCapture == 'T' || data.dataCapture == true) ? true : false;
                    return cellvalue;
                }
            }

        ];
        return columns;
    }

    filterAllowRevDifferenceColumnBasedOnSnParms(columns: Array<TipGridColumn>, snSetup?:any): Array<TipGridColumn> {
        columns = columns.filter((column) => {
            if (column["dataField"] === "allowRevDifference" && !(snSetup && snSetup.activateRevDiffCheck == 'T')) {
                return false; // Exclude this column
            }
            return true; // Include this column
        });
        return columns;
    }

    // merge problem?
    getLowerLevelGridColumns(self: ShopFloorExecutionComponent, userCanEdit: boolean, isSerialized: boolean, sendWoMaterialTransactToOracle: boolean): TipGridColumn[] {
        let lang: Map<string, string> = self.vari[0];
        let businessUnitObj = this.angularDataService.getUser().getUserData().businessUnitObj;
        let serialNumberLookup = {
            "dataSource":    null,
            "allowClearing": true
        };
        let lotCodeLookup = {
            "dataSource":    null,
            "allowClearing": true
        };
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'stepOrder',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang["STEP_ORDER"],
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderSub',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang["SUB_STEP_ORDER"],
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'ulWorkOrder',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang["UPPER_LEVEL_WORK_ORDER"],
            },
            {
                "alignment":    'center',
                "dataField":    'ulSerialNumber',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang["UPPER_LEVEL_SERIAL_NUMBER"],
                "visible":      isSerialized
            },
            {
                "alignment":    'center',
                "dataField":    'ulLotCode',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang["UPPER_LOT_CODE"],
                "visible":      !isSerialized
            },
            {
                "alignment":    'center',
                "dataField":    'llPartNumber',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang["LOWER_LEVEL_PART_NUMBER"],
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang["COMPONENT_DESCRIPTION"],
            },
            {
                "alignment":    'center',
                "dataField":    'ulQuantity',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang["UPPER_LEVEL_QUANTITY"],
            }, {
                "alignment":    'center',
                "dataField":    'llQuantity',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang["LOWER_LEVEL_QUANTITY"],
            },
            {
                "alignment":    'center',
                "dataField":    'llSerialNumber',
                "allowEditing": userCanEdit && !sendWoMaterialTransactToOracle,
                "caption":      lang["LOWER_LEVEL_SERIAL_NUMBER"],
                "lookup":       businessUnitObj.usePickListCreateConfig == 'T' ? serialNumberLookup : undefined
            },
            {
                "alignment":    'center',
                "dataField":    'lotCode',
                "allowEditing": userCanEdit && !sendWoMaterialTransactToOracle,
                "caption":      lang["LOT_CODE"],
                "lookup":       businessUnitObj.usePickListCreateConfig == 'T' ? lotCodeLookup : undefined
            },
            {
                "alignment":    'center',
                "dataField":    'issuedQuantity',
                "dataType":     'number',
                "allowEditing": userCanEdit && !sendWoMaterialTransactToOracle,
                "caption":      lang["ISSUED_QUANTITY"],
            },
            {
                "alignment":    'center',
                "dataField":    'totalRequiredQuantity',
                "dataType":     'number',
                "allowEditing": false,
                "caption":      lang["TOTAL_REQUIRED_QUANTITY"],
            },
            {
                "alignment":    'center',
                "dataField":    'totalIssuedQuantity',
                "dataType":     'number',
                "allowEditing": false,
                "caption":      lang["TOTAL_ISSUED_QUANTITY"],
            },
            {
                "alignment":    'center',
                "dataField":    'dateCode',
                "allowEditing": userCanEdit,
                "caption":      lang["DATE_CODE"]
            },
            {
                "alignment":    'center',
                "dataField":    'heatCode',
                "allowEditing": userCanEdit,
                "caption":      lang["HEAT_CODE"]
            },
            {
                "alignment":    'center',
                "dataField":    'traceCode',
                "allowEditing": userCanEdit,
                "caption":      lang["TRACE_CODE"]
            },
            {
                "alignment":    'center',
                "dataField":    'receiverNumber',
                "allowEditing": userCanEdit,
                "caption":      lang["RECEIVER_NUMBER"]
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "allowEditing": userCanEdit,
                "caption":      lang["WORK_ORDER"]
            },
            {
                "alignment":          'center',
                "dataField":          'softwareRequired',
                "allowEditing":       userCanEdit,
                "caption":            lang["SOFTWARE_REQUIRED"],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.softwareRequired == 'T' || data.softwareRequired == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    let old = rowData.softwareRequired;
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                    if (newValue !== old) {
                        self.isTcLowerUpdated = true;
                        if (newValue === 'F') {
                            rowData.softwareType = 'N';
                        }
                        if (newValue === 'T') {
                            rowData.softwareType = 'C';
                        }
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'softwareType',
                "allowEditing": userCanEdit,
                "caption":      lang["SOFTWARE_TYPE"],
                "lookup":       {
                    "dataSource": function (options) {
                        return {
                            "store":  self.softwareTypes,
                            "filter": options.data ? [ "SOFTREQ", "=", options.data.softwareRequired ] : null
                        };
                    },
                    "valueExpr":   "ID",
                    "displayExpr": "Name"
                }
            },
            {
                "alignment":    'center',
                "dataField":    'softwareCscName',
                "allowEditing": userCanEdit,
                "caption":      lang["SOFTWARE_NAME"]
            },
            {
                "alignment":    'center',
                "dataField":    'softwareVersion',
                "allowEditing": userCanEdit,
                "caption":      lang["SOFTWARE_VERSION"]
            },
            {
                "alignment":    'center',
                "dataType":     'date',
                "allowEditing": userCanEdit && !sendWoMaterialTransactToOracle,
                "dataField":    'shelfLifeExpiration',
                "caption":      lang["SHELF_LIFE_EXPIRATION"]
            },
            {
                "alignment":    'center',
                "dataType":     'datetime',
                "allowEditing": userCanEdit,
                "dataField":    'shelfLifeWipExpiration',
                "caption":      lang["SHELF_LIFE_WIP_EXPIRATION"],
                "setCellValue": function ( rowData, value, currentRowData ) {
                    let formattedDateTime = '';
                    let dateObj = new Date(value);
                    formattedDateTime = moment(dateObj).format("MM/DD/YYYY, hh:mm A");
                    this.defaultSetCellValue( rowData, formattedDateTime, currentRowData );
                }
            },
            {
                "alignment":    'center',
                "dataField":    'inventoryItemNumber',
                "allowEditing": userCanEdit && !sendWoMaterialTransactToOracle,
                "caption":      lang["INVENTORY_ITEM_NUMBER"],
                "cellTemplate": "inventoryItemNumberViewTemplate",
                "editCellTemplate": "inventoryItemNumberEditTemplate"

            },
            {
                "alignment":    'center',
                "dataField":    'container',
                "allowEditing": userCanEdit && !sendWoMaterialTransactToOracle,
                "caption":      lang["CONTAINER"]
            },
            {
                "alignment":    'center',
                "dataField":    'cureStepOrder',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang["CURE_STEP_ORDER"],
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'cureSubStepOrder',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang["CURE_SUB_STEP_ORDER"],
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'traceByDateCode',
                "allowEditing":       false,
                "caption":            lang["TRACE_BY_DATE_CODE"],
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByDateCode == 'T' || data.traceByDateCode == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByHeatCode',
                "allowEditing":       false,
                "caption":            lang["TRACE_BY_HEAT_CODE"],
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByHeatCode == 'T' || data.traceByHeatCode == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByLotCode',
                "dataType":           'boolean',
                "allowEditing":       false,
                "caption":            lang["TRACE_BY_LOT_CODE"],
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByLotCode == 'T' || data.traceByLotCode == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByReceiverNumber',
                "allowEditing":       false,
                "caption":            lang["TRACE_BY_RECEIVER_NUMBER"],
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByReceiverNumber == 'T' || data.traceByReceiverNumber == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceBySerialNumber',
                "allowEditing":       false,
                "caption":            lang["TRACE_BY_SERIAL_NUMBER"],
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceBySerialNumber == 'T' || data.traceBySerialNumber == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByShelfLife',
                "allowEditing":       false,
                "caption":            lang["TRACE_BY_SHELF_LIFE"],
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByShelfLife == 'T' || data.traceByShelfLife == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByTraceCode',
                "allowEditing":       false,
                "caption":            lang["TRACE_BY_TRACE_CODE"],
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByTraceCode == 'T' || data.traceByTraceCode == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByUid',
                "allowEditing":       false,
                "caption":            lang["TRACE_BY_UID"],
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByUid == 'T' || data.traceByUid == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByWorkOrder',
                "allowEditing":       false,
                "caption":            lang["TRACE_BY_WORK_ORDER"],
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByWorkOrder == 'T' || data.traceByWorkOrder == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByInventoryItemNumber',
                "allowEditing":       false,
                "caption":            lang["TRACE_BY_INVENTORY_ITEM_NUMBER"],
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByInventoryItemNumber == 'T' || data.traceByInventoryItemNumber == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'llSupplyType',
                "caption":      lang["LL_SUPPLY_TYPE"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'ulInventoryItemNumber',
                "caption":      lang["UPPER_LEVEL_INVENTORY_ITEM_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'llDesignRevision',
                "allowEditing": userCanEdit && self.snPwadmin && self.snPwadmin.allowEditDesignRev == 'T',
                "caption":      lang["LOWER_LEVEL_DESIGN_REVISION"],
            },
            {
                "alignment":    'center',
                "dataField":    'llPartRevision',
                "caption":      lang["LOWER_LEVEL_BUILD_REVISION"],
                "allowEditing": userCanEdit
            },
            {
                "alignment":          'center',
                "dataField":          'allowRevDifference',
                "allowEditing":       userCanEdit && self.snPwadmin && self.snPwadmin.allowEditRevDiffInConfig == 'T',
                "caption":            lang["ALLOW_REVISION_DIFFERENCE"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowRevDifference == 'T' || data.allowRevDifference == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'llCustCode',
                "caption":      lang["CUSTOMER_CODE"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'llComponentFindNumber',
                "caption":      lang["COMPONENT_FIND_NUMBER"],
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "allowEditing": false,
                "dataField": 'llComponentBomConfigId',
                "caption":   lang["BOM_CONFIGURATION_ID"],
            },
            {
                "alignment": 'center',
                "allowEditing": false,
                "dataField": 'llComponentType',
                "caption":   lang["COMPONENT_TYPE"],
            },
        ];

        columns = this.filterAllowRevDifferenceColumnBasedOnSnParms(columns, self.snSetup);
        return columns;
    }

    getSpcDataEntryGridColumns(lang: Map<string, string>, element) {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'piece',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang["PIECE"],
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'variable',
                "dataType":     'number',
                "allowEditing": true,
                "visible":      true,
                "caption":      lang["VARIABLE"],
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value ? value : '');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang["REVISED_BY"],
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "visible":      true,
                "dataType":     'date',
                "caption":      lang["DATE_REVISED"],
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    getInvItemNumberGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [ {
            "alignment": 'center',
            "dataField": 'inventoryItemNumber',
            "caption":   lang["INVENTORY_ITEM_NUMBER"],
        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang["PART_NUMBER"],
        },
        {
            "alignment": 'center',
            "dataField": 'partDesc',
            "caption":   lang["DESCRIPTION"],
        },
        {
            "alignment": 'center',
            "dataField": 'shelfLifeExpirationDate',
            "dataType":  'date',
            "caption":   lang["SHELF_LIFE_EXPIRATION_DATE"],
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang["REVISED_BY"],
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'date',
            "caption":   lang["DATE_REVISED"],
        },
        {
            "alignment": 'center',
            "dataField": 'shelfLifeWipExpirationDate',
            "dataType":  'date',
            "caption":   lang["SHELF_LIFE_WIP_EXPIRATION_DATE"],
        }
        ];
        return columns;
    }

    getMaterialExpirViewOverrideGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'whoApproved',
                "caption":   lang["LOGINID"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  'datetime',
                "caption":   lang["DATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'comments',
                "caption":   lang["COMMENTS"],
            },
        ];
        return columns;
    }

    getCustomDataCalcGridColumns(lang: Map<string, string>, retrievalMethods: {Method: string}[]): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["IDENTIFIER"]
            },
            {
                "alignment":    'center',
                "dataField":    'testName',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["TEST_NAME"]
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang["FINAL"],
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment":    'center',
                "dataField":    'valueDesc',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["VALUE_DESCRIPTION"]
            },
            {
                "alignment":    "center",
                "dataField":    'measure',
                "caption":      lang["VARIABLE_ACTUAL"],
               "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = Number(value).toFixed(4);
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment":    'center',
                "dataField":    "retrievalMethod",
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["RETRIEVAL_METHOD"],
                "lookup":       {
                    "dataSource":  retrievalMethods,
                    "valueExpr":   "Method",
                    "displayExpr": "Method"
                },
            },
            {
                "alignment":    'center',
                "dataField":    'toleranceMin',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["TOLERANCE_MIN"]
            },
            {
                "alignment":    'center',
                "dataField":    'toleranceMax',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["TOLERANCE_MAX"]
            },
            {
                "alignment":    'center',
                "dataField":    'formula',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["FORMULA"],
                "minWidth":     300
            }
        ];
        return columns;
    }

    getTimeLapseInfoGridColumns(lang: Map<string, string>): TipGridColumn[] {
        var columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang["STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "dataType":  'number',
                "caption":   lang["SUB_DASH_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'segmentName',
                "caption":   lang["SEGMENT_NAME"],
            },
            {
                "alignment":    'center',
                "dataField":    'duration',
                "dataType":     'number',
                "caption":      lang["DURATION_IN_MINUTES"],
               "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = value || "";
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'warnMinutes',
                "dataType":  'number',
                "caption":   lang["WARN_MINUTES"],
            },
            {
                "alignment": 'center',
                "dataField": 'minDuration',
                "dataType":  'number',
                "caption":   lang["MIN_DURATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'maxDuration',
                "dataType":  'number',
                "caption":   lang["MAX_DURATION"],
            }
        ];

        return columns;
    }

    getSpcDataEntryCellClass(value, minValue, maxValue) {
        if (value) {
            if ((minValue === 0 || minValue) && (value < minValue)) {
                return 'tip-red-background';
            }
            if ((maxValue === 0 || maxValue) && (value > maxValue)) {
                return 'tip-red-background';
            }
        }
        return "";
    }

    getTimeLapseCellBackgroundColor(value, minValue, maxValue, warnValue) {
        if (value) {
            if (!minValue) {
                if (!maxValue) {
                    return 'tip-green-background';
                } else if (value > warnValue && value < maxValue) {
                    return 'tip-yellow-background';
                } else if (value < maxValue) {
                    return 'tip-green-background';
                } else if (value > maxValue) {
                    return 'tip-red-background';
                }
            } else if (value < minValue) {
                return 'tip-red-background';
            } else if (value > warnValue && value < maxValue) {
                return 'tip-yellow-background';
            } else if (value < maxValue) {
                return 'tip-green-background';
            } else if (value > maxValue) {
                return 'tip-red-background';
            }
        }

        return "";
    }

    getTimeLapseCompletionGridColumns(lang: Map<string, string>): TipGridColumn[] {
        var columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang["STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "dataType":  'number',
                "caption":   lang["SUB_DASH_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'segmentName',
                "caption":   lang["SEGMENT_NAME"],
            },
            {
                "alignment":    'center',
                "dataField":    'elapsedTime',
                "dataType":     'number',
                "caption":      lang["ELAPSED_TIME"],
               "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = value || "";
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'warnMinutes',
                "dataType":  'number',
                "caption":   lang["WARN_MINUTES"],
            },
            {
                "alignment": 'center',
                "dataField": 'minDuration',
                "dataType":  'number',
                "caption":   lang["MIN_DURATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'maxDuration',
                "dataType":  'number',
                "caption":   lang["MAX_DURATION"],
            }
        ];

        return columns;
    }

    getTimeLapseCommencementGridColumns(lang: Map<string, string>): TipGridColumn[] {
        var columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'segmentName',
                "caption":   lang["SEGMENT_NAME"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang["STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "dataType":  'number',
                "caption":   lang["SUB_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'completionDate',
                "dataType":  'datetime',
                "caption":   lang["COMPLETION_DATE_TIME"],
            }
        ];

        return columns;
    }

    //Convert date object into detailed date string (mm/dd/yyy HH:mm:ss)
    dateToFrmtDateDetailedWithoutAmPm(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes);
            return frmtDate;
        } else {
            return null;
        }
    }

    getLowerLevelTransactionMaterialGridColumns (lang: Map<string, string>): TipGridColumn[] {
        return [
            {
                "alignment": "center",
                "dataField": 'warehouse',
                "caption":   lang["WAREHOUSE"],
            },
            {
                "alignment": "center",
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"],
            },
            {
                "alignment": "center",
                "dataField": 'partDesc',
                "caption":   lang["PART_DESCRIPTION"],
            },
            {
                "alignment": "center",
                "dataField": 'subinventory',
                "caption":   lang["STOCKROOM"],
            },
            {
                "alignment": "center",
                "dataField": 'locatorId',
                "caption":   lang["LOCATION"],
            },
            {
                "alignment": "center",
                "dataField": 'locationDescription',
                "caption":   lang["LOCATION_DESC"],
            },
            {
                "alignment": "center",
                "dataField": 'row',
                "caption":   lang["ROW"],
            },
            {
                "alignment": "center",
                "dataField": 'rack',
                "caption":   lang["RACK"],
            },
            {
                "alignment": "center",
                "dataField": 'bin',
                "caption":   lang["BIN"],
            },
            {
                "alignment": "center",
                "dataField": 'project',
                "caption":   lang["PROJECT"],
            },
            {
                "alignment": "center",
                "dataField": 'task',
                "caption":   lang["TASK"],
            },
            {
                "alignment": "center",
                "dataField": 'lotNumber',
                "caption":   lang["LOT_CODE"],
            },

            {
                "alignment": "center",
                "dataField": 'expirationDate',
                "dataType":  'date',
                "caption":   lang["EXPIRATION"],
            },
            {
                "alignment": "center",
                "dataField": 'serialnum',
                "caption":   lang["SERIAL_NUMBER"],
            },
            {
                "alignment": "center",
                "dataField": 'transactionQuantity',
                "caption":   lang["AVAILABLE_QUANTITY"],
            },
            {
                "alignment": "center",
                "dataField": 'planningGroup',
                "caption":   lang["PLANNING_GROUP"],
            },
            {
                "alignment": "center",
                "dataField": 'partRevision',
                "caption":   lang["PART_REVISION"],
            },
            {
                "alignment": "center",
                "dataField": 'invAbbr',
                "caption":   lang["INV_ABBREV"],
            },
            {
                "alignment":          "center",
                "dataField":          'commonStockFl',
                "caption":            lang["COMMON_INVENTORY"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.commonStockFl === 'Y' || data.commonStockFl === true) ? true : false;
                    return cellvalue;
                },
            },
        ];
    }

    getSfeBatchPartialCompletionGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":          "center",
                "dataField":          'status',
                "caption":            lang["BATCH_STATUS"],
                "calculateCellValue": function ( data ) {
                    let cellvalue = data.status == 'O' ? "Open" : "Complete";
                    return cellvalue;
                },
            },
            {
                "alignment": "center",
                "dataField": 'quantity',
                "caption":   lang["QUANTITY"],
            },
            {
                "alignment": "center",
                "dataField": 'batchNumber',
                "caption":   lang["BATCH_NUMBER"],
            },
        ];

        return columns;
    }

    getSfeRequiredToolListingGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang["ASSET_NUMBER_ASSET_FAMILY"]
            },
            {
                "alignment": 'center',
                "dataField": 'req_satisfied',
                "caption":   lang["REQ_SATISFIED"]
            } ];
        return columns;
    }

    getDuplicateInventoryWarningGridConfigColumns(lang: Map<string, string>): TipGridColumn[] {
        return [ {
            "alignment":    "center",
            "dataField":    "ulPartNumber",
            "caption":      lang["UPPER_LEVEL_PART_NUMBER"],
            "allowEditing": false
        },
        {
            "alignment":    "center",
            "dataField":    "ulSerialNumber",
            "caption":      lang["UPPER_LEVEL_SERIAL_NUMBER"],
            "allowEditing": false,
        },
        {
            "alignment":    "center",
            "dataField":    "workOrder",
            "caption":      lang["UPPER_LEVEL_WORK_ORDER"],
            "allowEditing": false,
        },
        {
            "alignment":    "center",
            "dataField":    "lotCode",
            "caption":      lang["LOT_CODE"],
            "allowEditing": false,
        },
        {
            "alignment":    "center",
            "dataField":    "inventoryItemNumber",
            "caption":      lang["INVENTORY_ITEM_NUMBER"],
            "allowEditing": false,
        }
        ];
    }

    getBomGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'llPartNumber',
                "caption":   lang["PART_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'llPnRev',
                "caption":   lang["PART_REVISION"],
            },
            {
                "alignment": 'center',
                "dataField": 'llOrder',
                "caption":   lang["DISPLAY_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'llCustCode',
                "caption":   lang["CUSTOMER_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'llRefDesignator',
                "caption":   lang["REFERENCE_DESIGNATOR"],
            },
            {
                "alignment": 'center',
                "dataField": 'llQuantity',
                "caption":   lang["QUANTITY"],
            },
            {
                "alignment": 'center',
                "dataField": 'llQtyType',
                "caption":   lang["QUANTITY_TYPE"],
            },
            {
                "alignment": 'center',
                "dataField": 'traceBySerialNumber',
                "caption":   lang["TRACE_BY_SERIAL_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'traceByLotCode',
                "caption":   lang["TRACE_BY_LOT_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'traceByDateCode',
                "caption":   lang["TRACE_BY_DATE_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'traceByReceiverNumber',
                "caption":   lang["TRACE_BY_RECEIVER_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'traceByHeatCode',
                "caption":   lang["TRACE_BY_HEAT_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'traceByTraceCode',
                "caption":   lang["TRACE_BY_TRACE_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'traceByUid',
                "caption":   lang["TRACE_BY_UID"],
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentFindNumber',
                "caption":   lang["COMPONENT_FIND_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentLnNumber',
                "caption":   lang["COMPONENT_LINE_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentType',
                "caption":   lang["COMPONENT_TYPE"],
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentRelease',
                "caption":   lang["COMPONENT_RELEASED"],
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentReleaseDate',
                "dataType":  "date",
                "caption":   lang["COMPONENT_RELEASE_DATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentBomConfigId',
                "caption":   lang["BOM_CONFIGURATION_ID"],
            },
            {
                "alignment": 'center',
                "dataField": 'llMakeBuy',
                "caption":   lang["MAKE_OR_BUY"],
            },
            {
                "alignment": 'center',
                "dataField": 'llEffectStartDate',
                "dataType":  "date",
                "caption":   lang["COMPONENT_EFFECTIVE_START_DATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'llEffectEndDate',
                "dataType":  "date",
                "caption":   lang["COMPONENT_EFFECTIVE_END_DATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang["STORED_UID"],
            },
            {
                "alignment": 'center',
                "dataField": 'traceByShelfLife',
                "caption":   lang["TRACE_BY_SHELF_LIFE"],
            },
            {
                "alignment":    'center',
                "dataField":    'llSupplyType',
                "caption":      lang["SUPPLY_TYPE"],
                "allowEditing": false
            }
        ];
        return columns;
    }

    getSerialNumbersGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":          'center',
                "dataField":          'configCreated',
                "caption":            lang['CONFIG_CREATED'],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.configCreated == 'T' || data.configCreated == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'serialNum',
                "caption":      lang['ASSIGNED_SERIAL_NUMBERS'],
               "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = value || "";
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment":          'center',
                "dataField":          'labelPrinted',
                "caption":            lang['LABEL_PRINTED'],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.labelPrinted == 'T' || data.labelPrinted == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'itemType',
                "caption":   lang['ITEM_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang['STORED_UID']
            },
            {
                "alignment": 'center',
                "dataField": 'custSerialNumber',
                "caption":   lang['CUSTOMER_SERIAL_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'assetId',
                "caption":   lang['ASSET_IDENTIFIER']
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang['CONTRACT']
            },
            {
                "alignment": 'center',
                "dataField": 'contractLine',
                "caption":   lang['CONTRACT_LINE']
            },
            {
                "alignment": 'center',
                "dataField": 'customer',
                "caption":   lang['CUSTOMER']
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "caption":   lang['LOCATION_CODE']
            },
        ];
        return columns;
    }
    getViewTimeGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] =  [
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang['LOGIN_ID']
            },
            {
                "alignment": 'center',
                "dataField": 'transactType',
                "caption":   lang['TRANSACTION_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'clockInOutTime',
                "dataType":  'datetime',
                "caption":   lang['CLOCK_IN_OUT']
            },
            {
                "alignment": 'center',
                "dataField": 'laborType',
                "caption":   lang['LABOR_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'rejectDocument',
                "caption":   lang['REJECTION_DOC']
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang['WORK_CENTER']
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "caption":   lang['DEPARTMENT_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang['OPERATION_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang['STEP_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang['SUB_STEP_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'workShift',
                "caption":   lang['WORK_SHIFT']
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "dataType":  'string',
                "caption":   lang['REVISED_BY']
            }
        ];
        return columns;
    }

    getDefaultColumnsForPieceLevelDataSegments(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] =  [
            {
                "alignment":       'center',
                "dataField":       'serialNum',
                "allowReordering": false,
                "caption":         lang['PIECE']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY'],
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang['DATE_REVISED'],
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang['REVISION'],
                "dataType":  'number'
            }
        ];
        return columns;
    }

    getOperationQuickGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] =  [
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang['STEP_ORDER']
            },
            {
                "alignment":    'center',
                "dataField":    'operationStatus',
                "caption":      lang['OPERATION_STATUS'],
                "calculateCellValue": (rowData) => this.calculateOperationStatusCellDislayValue(rowData, lang)
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang['OPERATION_METHOD'],
                "calculateCellValue": (rowData) => this.calculateOperationMethodCellDislayValue(rowData, lang)
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang['SUB_STEP_ORDER'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang['STEP_ORDER_DESC'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang['OPERATION_CODE'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang['MFG_COMPLETION_QTY'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang['ACCEPTED_QTY'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang['SCRAPPED_QTY'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'qtyNcr',
                "caption":   lang['NCR_QTY'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderQty',
                "caption":   lang['TOTAL_QTY'],
                "visible":   false
            },
            {
                "alignment":          'center',
                "dataField":          'reqToolUsage',
                "caption":            lang['REQUIRE_TOOL_NUMBER_ENTRY'],
                "dataType":           'boolean',
                "visible":            false,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reqToolUsage == 'T' || data.reqToolUsage == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'minToolsRequired',
                "caption":   lang['MINIMUM_NUMBER_OF_TOOL_REQUIRED'],
                "visible":   false
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang['INSPECTION'],
                "dataType":           'boolean',
                "visible":            false,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang['MANUFACTURING'],
                "dataType":           'boolean',
                "visible":            false,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang['OSP'],
                "dataType":           'boolean',
                "visible":            false,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang['REWORK_STEP'],
                "dataType":           'boolean',
                "visible":            false,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'reworkType',
                "visible":   false,
                "caption":   lang['REWORK_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "visible":   false,
                "caption":   lang['DEPARTMENT_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "visible":   false,
                "caption":   lang['WORK_CENTER']
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "visible":   false,
                "caption":   lang['OPERATION_HOURS']
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "visible":   false,
                "caption":   lang['ALTERNATE_OPERATION']
            },
            {
                "alignment": 'center',
                "dataField": 'priorityOverrideType',
                "visible":   false,
                "caption":   lang['PRIORITY_OVERRIDE_TYPE']
            },
            {
                "alignment":          'center',
                "dataField":          'preventIfPriorIncomplete',
                "caption":            lang['PREVENT_PROCESSING_IF_PRIOR_OPERATIONS_ARE_INCOMPLETE'],
                "allowEditing":       false,
                "dataType":           'boolean',
                "width":              190,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventIfPriorIncomplete == 'T' || data.preventIfPriorIncomplete == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'alternateGrp',
                "caption":   lang['ALTERNATE_GROUP']
            },
            {
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang['OPERATOR_ASSIGNED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'totalRunHours',
                "caption":      lang['TOTAL_RUN_HOURS'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'mfgPercentageCmplt',
                "caption":      lang['MFG_PERCENTAGE_COMPLETE'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'stepQty',
                "caption":   lang['STEP_QUANTITY']
            },
            {
                "alignment":          'center',
                "dataField":          'dataCapture',
                "caption":            lang['DATA_CAPTURE'],
                "allowEditing":       false,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.dataCapture == 'T' || data.dataCapture == true) ? true : false;
                    return cellvalue;
                }
            }
        ];
        return columns;
    }

    getGroupManagementListGridColumns(lang: Map<string, string>, domain: ShopFloorExecutionDomain): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'groupNumber',
                "caption":   lang["GROUP_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang["WO_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'serialNum',
                "caption":   lang["SERIAL_NUMBER"],
                "visible":   domain.serializedGroup
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang["STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang["SUB_DASH_STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang["STEP_ORDER_DESC"]
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION"]
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment":    'center',
                "dataField":    'operationStatus',
                "caption":      lang["OPERATION_STATUS"],
                "calculateCellValue": (rowData) => this.calculateOperationStatusCellDislayValue(rowData, lang)
            },
            {
                "alignment": 'center',
                "dataField": 'groupQuantity',
                "caption":   lang["GROUP_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderQty',
                "caption":   lang["WO_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang["MANUFACTURING_COMPLETION_QUANTITY"]
            },
        ];
        return columns;
    }

    getGroupManagementWoGridColumns(lang: Map<string, string>, domain: ShopFloorExecutionDomain): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'groupNumber',
                "caption":   lang["GROUP_NUMBER"],
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'operationStatus',
                "caption":      lang["OPERATION_STATUS"],
                "calculateCellValue": (rowData) => this.calculateOperationStatusCellDislayValue(rowData, lang),
                "allowEditing": false,
            },
            {
                "alignment": 'center',
                "dataField": 'groupQuantity',
                "caption":   lang["GROUP_QUANTITY"],
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'serialNum',
                "caption":      lang["SERIAL_NUMBER"],
                "visible":      domain.serializedGroup,
                "allowEditing": true
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderQty',
                "caption":   lang["WO_QUANTITY"],
                "allowEditing": false,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang["MANUFACTURING_COMPLETION_QUANTITY"],
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang["WO_NUMBER"],
                "allowEditing": true
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"],
                "allowEditing": false,
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang["DESCRIPTION"],
                "allowEditing": false,
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang["STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang["SUB_DASH_STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang["STEP_ORDER_DESC"],
                "allowEditing": false,
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION"],
                "allowEditing": false,
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang["DESCRIPTION"],
                "allowEditing": false,
            },
        ];
        return columns;
    }

    calculateOperationStatusCellDislayValue(rowData: any, lang: Map<string, string>) {
        let newValue;
        if (rowData.operationStatus  && rowData.operationStatus == "W") {
            if (rowData.launchExternalType == "P") {
                newValue = lang["PARENT_OPERATION"];
            } else {
                newValue = lang["WAITING"];
            }
        } else if (rowData.operationStatus  && rowData.operationStatus == "S") {
            newValue = lang["STARTED"];
        } else if (rowData.operationStatus  && rowData.operationStatus == "C") {
            newValue = lang["COMPLETED"];
        } else if (rowData.operationStatus  && rowData.operationStatus == "A") {
            newValue = lang["ALTERNATE"];
        }
        
        return newValue;
    }

    calculateOperationMethodCellDislayValue(rowData: any, lang: Map<string, string>) {
        let newValue;
        switch(rowData.launchExternalType) {
            case "I": 
                    newValue = lang["OPERATION_METHOD_IN_PROCESS_INSPECTION"];
                    break;
            case "S": 
                    newValue = lang["OPERATION_METHOD_SIMPLE_TEST_INSPECTION"];
                    break;
            case "N": 
                    newValue = lang["OPERATION_METHOD_NORMAL_MANUFACTURING"];
                    break;
            case "P": 
                    newValue = lang["OPERATION_METHOD_PARENT_OPERATION"];
                    break;
            default:
                newValue = rowData.operationMethod;
        }
        
        return newValue;
    }
}
