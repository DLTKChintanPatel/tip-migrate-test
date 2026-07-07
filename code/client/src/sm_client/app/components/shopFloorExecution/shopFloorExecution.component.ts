import { Router, RouterModule } from '@angular/router';
import { FeatureFlagService } from "src/sm_client/app/common/featureFlag/featureFlag.service";
import { FeatureFlagKeys } from "src/sm_client/app/common/featureFlag/feature-flag-keys";
import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren, signal, viewChild, viewChildren, effect, ChangeDetectionStrategy } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ShopFloorExecutionCommonController, TRANSPARENT_IMAGE } from './shopFloorExecutionCommon.controller';
import {TcDetailService} from '../traceableConfiguration/tcDetail/tcDetail.service';
import { ShopFloorExecutionService } from "./shopFloorExecution.service";
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, ITEM_MASTER_HOLD, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { hideModal, openTabFunction, showModal } from '../../utils/htmlComponentUtils';
import { trackFocus } from '../../utils/tipElementUtils';
import { TipQaUiElement, TipQaUiElementId } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import lodash from 'lodash';
import { generateRecordLockInfoMessage, createRecordLockSubscriptionTopic, RecordLockInfo } from "../../utils/recordLockUtils";
import { CleanUpEvents, StateTransitionInfo } from "../baseComponent.controller";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { copyProperties, isMapNullOrUndefinedOrEmpty, isNullOrEmpty, isNullOrEmptyString, isNullOrEmptyZeroAsNotNull, isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { BasicDropdownElement, TipBooleanType } from "../../types/tipBasicTypes";
import { GROUP_MANAGEMENT_VALIDATION, QEBase, softwareTypes, WORK_ORDER_FIND_FORM_CONTEXT } from "./shopFloorExecution.enums"
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { SfeGridInfo, SfeInstructionData, SfeCustomElementsInfo, SfeSnCustomElementDataDTO, SfeTipQaUiElement, ShopFloorWorkOrderItem, ShopFloorWorkOrderStep, ToolNumberEntryType, GroupManagementCompletionStatus, ValidationFailObj, DataSegmentListingValidationObj, OpStepObj, ShopFloorOperationInfo, TcLowerLevel, SetWorkingQuantityParam, IssuedQuantityMapEntry, ProductIdentReportType, OpCritRequiredToolsExtended, TcmInventoryDTO } from './shopFloorExecution.types';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent, WorkOrderFindFormListEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { TcCreateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcCreateRequestDTO.model';
import { UserSettingsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/userSettingsRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { SfePwadmin } from 'src/sm_client/app/common/dataservice/domain/sfePwadmin.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GridComponent, gridDoubleClick} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { ItemMasterControlFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/itemMasterControlForm/itemMasterControlForm.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ShopFloorExecutionDomain } from './shopFloorExecution.domain';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { InventoryItemNumberFindFormComponent, InventoryItemNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.component';
import { MaterialExpirationWarningMessagesComponent } from 'src/sm_client/app/components/common/materialExpirationWarningMessages/materialExpirationWarningMessages.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { NcWorkFlowHoldStatusPromptComponent } from '../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { UserSkillLevelAccessInfo } from 'src/sm_client/app/common/dataservice/dto/userSkillLevelAccessInfo.model';
import { SupervisorAuthenticateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supervisorAuthenticateRequestDTO.model';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../utils/dxUtils/dxHtmlUtils';
import { uiLayoutUtils } from '../../utils/uiLayoutUtils';
import { SkillLevelOverrideDTO } from 'src/sm_client/app/common/dataservice/dto/skillLevelOverrideDTO.model';
import { MaterialExpirSupOverrideDTO } from 'src/sm_client/app/common/dataservice/dto/materialExpirSupOverrideDTO.model';
import { AssignedSerialNumberForWorkOrderDTO } from 'src/sm_client/app/common/dataservice/dto/assignedSerialNumberForWorkOrderDTO.model';
import { SfeClock } from 'src/sm_client/app/common/dataservice/domain/sfeClock.model';
import { TCMInventoryFindFormQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryFindFormQueryRequestDTO.model';
import { TCMInventoryListFindFormRecordDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryListFindFormRecordDTO.model';
import { CustomElementGetSaveDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetSaveDataRequestDTO.model';
import { SfeBatchRecords } from 'src/sm_client/app/common/dataservice/domain/sfeBatchRecords.model';
import { SnCustomData } from 'src/sm_client/app/common/dataservice/domain/snCustomData.model';
import { dateToFrmtDate, dateToFrmtDateDetailed, frmtDateToDate, dateToFrmtDateDetailedWithoutAmPm } from '../../utils/dateUtils';
import { DataSegmentOverrideRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dataSegmentOverrideRequestDTO.model';
import { MaterialExpirSupOverrideRequestDTO } from 'src/sm_client/app/common/dataservice/dto/materialExpirSupOverrideRequestDTO.model';
import { DataSegmentSupOverride } from 'src/sm_client/app/common/dataservice/domain/dataSegmentSupOverride.model';
import { MaterialExpirSupOverride } from 'src/sm_client/app/common/dataservice/domain/materialExpirSupOverride.model';
import DataSource from 'devextreme/data/data_source';
import { DeletePieceDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/deletePieceDataRequestDTO.model';
import { SnCustomElementDataDTO } from 'src/sm_client/app/common/dataservice/dto/snCustomElementDataDTO.model';
import { CustomElementSaveResponseDTO } from 'src/sm_client/app/common/dataservice/dto/customElementSaveResponseDTO.model';
import { CureMaterialAllocationRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cureMaterialAllocationRecordRequestDTO.model';
import { CustomElementDataDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDataDTO.model';
import { OperationStepBatchDTO } from 'src/sm_client/app/common/dataservice/dto/operationStepBatchDTO.model';
import { CustomElementSaveRequestDto } from 'src/sm_client/app/common/dataservice/dto/customElementSaveRequestDto.model';
import { SfeBatchRecordsDTO } from 'src/sm_client/app/common/dataservice/dto/sfeBatchRecordsDTO.model';
import { SfeWorkOrderGroups } from 'src/sm_client/app/common/dataservice/domain/sfeWorkOrderGroups.model';
import { CustomElementGetResponseDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetResponseDTO.model';
import { SaveCustomDataCalcRunTimeForSnRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveCustomDataCalcRunTimeForSnRequestDTO.model';
import { SfeInstructionDataForGroupManagementRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sfeInstructionDataForGroupManagementRequestDTO.model';
import { SFEInstructionDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sFEInstructionDataRequestDTO.model';
import { SfeSetWorkingQuantityRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sfeSetWorkingQuantityRequestDTO.model';
import { SfeSetWorkingQuantityBatchCreateInfoDTO } from 'src/sm_client/app/common/dataservice/dto/sfeSetWorkingQuantityBatchCreateInfoDTO.model';
import { GetSfeBatchesByPksRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getSfeBatchesByPksRequestDTO.model';
import { CustomElementsSaveInBatchRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementsSaveInBatchRequestDTO.model';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { SfeWorkOrderGroupDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sfeWorkOrderGroupDeleteRequestDTO.model';
import { SfeWorkOrderGroupsCreateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sfeWorkOrderGroupsCreateRequestDTO.model';
import { SfeGroupCreateDTO } from 'src/sm_client/app/common/dataservice/dto/sfeGroupCreateDTO.model';
import { GetGroupManagementWoListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getGroupManagementWoListRequestDTO.model';
import { CustomElementGetSaveDataForMultipleStepsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetSaveDataForMultipleStepsRequestDTO.model';
import { TimeLapseOperationDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/timeLapseOperationDataRequestDTO.model';
import { TCMInventorySaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tCMInventorySaveOrUpdateRequestDTO.model';
import { SaveSfeGroupNotesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveSfeGroupNotesRequestDTO.model';
import { GetOpStepsInfoListForGroupCreationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getOpStepsInfoListForGroupCreationRequestDTO.model';
import { GetOpStepsInfoListForGroupCreationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/getOpStepsInfoListForGroupCreationResponseDTO.model';
import { OpCodeSpecificSerializedGroupCreateInfoDTO } from 'src/sm_client/app/common/dataservice/dto/opCodeSpecificSerializedGroupCreateInfoDTO.model';
import { GWorkOrderOperationSteps } from 'src/sm_client/app/common/dataservice/domain/gWorkOrderOperationSteps.model';
import { GWorkOrders } from 'src/sm_client/app/common/dataservice/domain/gWorkOrders.model';
import { GOperation } from 'src/sm_client/app/common/dataservice/domain/gOperation.model';
import dxDataGrid, { Column, EditingStartEvent, ColumnEditCellTemplateData, RowUpdatingEvent } from 'devextreme/ui/data_grid';
import { WoBOMRequestDTO } from 'src/sm_client/app/common/dataservice/dto/woBOMRequestDTO.model';
import { SnBomLower } from 'src/sm_client/app/common/dataservice/domain/snBomLower.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { OperationCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/operationCodeRequestDTO.model';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { ActionItemSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/actionItemSaveUpdateRequestDTO.model';
import { ActionItem } from 'src/sm_client/app/common/dataservice/domain/actionItem.model';
import { ActionItemHistoryRequestDTO } from 'src/sm_client/app/common/dataservice/domain/actionItemHistoryRequestDTO.model';
import { MDCategoryCodeQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/mdCategoryCodeQueryRequestDTO.model';
import { SFEToolUsageDTO } from 'src/sm_client/app/common/dataservice/dto/sFEToolUsageDTO.model';
import { TCMAllocationStatusDTO } from 'src/sm_client/app/common/dataservice/dto/tcmAllocationStatusDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { ItemMasterDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterDTO.model';
import { UpdateGWorkOrdersPickListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updateGWorkOrdersPickListRequestDTO.model';
import { UpdateLotTransactionRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updateLotTransactionRecordRequestDTO.model';
import { UpdateSnTransactionRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updateSnTransactionRecordRequestDTO.model';
import { OutboundRecordCreationNonTcmReqDTO } from 'src/sm_client/app/common/dataservice/dto/outboundRecordCreationNonTcmReqDTO.model';
import { MaterialAllocationDTO } from 'src/sm_client/app/common/dataservice/dto/materialAllocationDTO.model';
import { ValidateInventoryForSingleUseItemNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateInventoryForSingleUseItemNumberRequestDTO.model';
import { DuplicateInventoryForSingleUseItemNumberResultDTO } from 'src/sm_client/app/common/dataservice/dto/duplicateInventoryForSingleUseItemNumberResultDTO.model';
import { TraceableConfigurationLotCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceableConfigurationLotCodeRequestDTO.model';
import { TcListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcListRequestDTO.model';
import { SnSetupDTO } from 'src/sm_client/app/common/dataservice/dto/snSetupDTO.model';
import { SfeWorkOrderDTO } from 'src/sm_client/app/common/dataservice/dto/sfeWorkOrderDTO.model';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipRiTraceSelectComponent } from 'src/sm_client/app/components/common/tipRiTraceSelect/tipRiTraceSelect.component';
import { LoadLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { WorkOrderQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderQueryRequestDTO.model';
import { SnPwadmin } from 'src/sm_client/app/common/dataservice/domain/snPwadmin.model';
import { TcBOMUpperResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tcBOMUpperResponseDTO.model';
import { UpperLowerPartRevResponseDTO } from 'src/sm_client/app/common/dataservice/dto/upperLowerPartRevResponseDTO.model';
import { UpperLowerPartRevRequestDTO } from 'src/sm_client/app/common/dataservice/dto/upperLowerPartRevRequestDTO.model';
import { SnBomUpper } from 'src/sm_client/app/common/dataservice/domain/snBomUpper.model';
import { TraceableCustomData } from 'src/sm_client/app/common/dataservice/domain/traceableCustomData.model';
import { getAdditionalDmWhereUsedData, getToFixedOrIntegerValue } from '../../utils/tipUtils';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { SFEWitnessTransRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sFEWitnessTransRequestDTO.model';
import { SFEWitnessTransSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sFEWitnessTransSaveRequestDTO.model';
import { TestInspectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/testInspectListRequestDTO.model';
import { SfeWitnessTrans } from 'src/sm_client/app/common/dataservice/domain/sfeWitnessTrans.model';
import { SpcSessionUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/spcSessionUpdateRequestDTO.model';
import { TcCreateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tcCreateResponseDTO.model';
import { SFEInstructionDataResponseDTO } from 'src/sm_client/app/common/dataservice/dto/sFEInstructionDataResponseDTO.model';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TipSfeClockComponent } from 'src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.component';
import { SpcNumResultRegisterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/spcNumResultRegisterRequestDTO.model';
import { GetCustomDataCalcRunTimeDataForSnRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getCustomDataCalcRunTimeDataForSnRequestDTO.model';
import { LoginIdQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loginIdQueryRequestDTO.model';
import { SpecInstComponent } from '../tipCommonComponents/specInstComponent/specInstComponent.component';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSfeMultiOpClockComponent } from 'src/sm_client/app/components/common/tipSfeMultiOpClock/tipSfeMultiOpClock.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import {
    TraceableConfigurationUpdateLowerLevelRequestDTO
} from "src/sm_client/app/common/dataservice/dto/traceableConfigurationUpdateLowerLevelRequestDTO.model";
import {LowerConfigurationDTO} from "src/sm_client/app/common/dataservice/dto/lowerConfigurationDTO.model";
import { SfeBatchDataLabelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sfeBatchDataLabelRequestDTO.model';
import { TcmInventoryWorkOrderDataDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryWorkOrderDataDTO.model';
import { isValueInList } from '../../utils/listUtils';
import { removeTrailingZeros } from '../../utils/numberUtils';
import { TcFilterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcFilterRequestDTO.model';
import { GManufacturingPlan } from 'src/sm_client/app/common/dataservice/domain/gManufacturingPlan.model';
import { SplitterSettingsDTO } from 'src/sm_client/app/common/dataservice/dto/splitterSettingsDTO.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { SerialNumberByStepRequestDTO } from 'src/sm_client/app/common/dataservice/dto/serialNumberByStepRequestDTO.model';
import { TcmInventory } from 'src/sm_client/app/common/dataservice/domain/tcmInventory.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { AngularSplitModule } from 'angular-split';
import { TipSfeIncompleteOperationComponent } from 'src/sm_client/app/components/common/tipSfeIncompleteOperation/tipSfeIncompleteOperation.component';
import { TipNavigationBarComponent, TipNavigationEvent } from '../tipBasicComponents/tip-nav-bar/tip-nav-bar.component';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
    selector: 'shop-floor-execution',
    templateUrl: './shopFloorExecution.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        RouterModule,
        TipAttachmentBarComponent,
        TipDateFieldModule,
        DxHtmlEditorModule,
        DxCheckBoxModule,
        GridComponent,
        FormsModule,
        AngularSplitModule,
        TipZoomMemoFormComponent,
        TipDownloadFileComponent,
        PartNumberFindFormComponent,
        ProjectFindFormComponent,
        OperationFindFormComponent,
        WorkOrderFindFormComponent,
        WorkCenterFindFormComponent,
        TipInfoDrilldownComponent,
        ReassigneeFindFormComponent,
        AssetNumberFindFormComponent,
        ItemMasterControlFindFormComponent,
        InventoryItemNumberFindFormComponent,
        TipSfeClockComponent,
        SpecInstComponent,
        TipSfeIncompleteOperationComponent,
        TipQaUiSignalComponent,
        TipRiTraceSelectComponent,
        MaterialExpirationWarningMessagesComponent,
        NcWorkFlowHoldStatusPromptComponent,
        TipSfeMultiOpClockComponent,
        TipNavigationBarComponent,
        CapitalizeDirective
    ]
})
export class ShopFloorExecutionComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ShopFloorExecutionDomain;
    customDataLoadStatus: Map<string, boolean> = new Map();
    sendWoMaterialTransactToOracle = signal<boolean>(false);
    pendingShopDataGroupInfo: OperationStepBatchDTO;
    isShopDataFlow = signal<boolean>(false);
    completionsVisible = signal<boolean>(false);
    viewTimeGridContainer: string = "viewTimeGridContainer";
    viewTimeGridGenericName: string ="viewTimeGridGenericName";
    skillLevelInfoGridContainer: string = "skillLevelInfoGridContainer";
    skillLevelInfoGridGenericName: string = "skillLevelInfoGridGenericName";
    serialNumbersGridContainer: string = "serialNumbersGridContainer";
    serialNumberGridGenericName: string = "serialNumbersGridGenericName";
    shopToolsGridContainer: string = "shopToolsGridContainer";
    shopToolGridGenericName: string = "shopToolsGridGenericName";
    serialGroupStepSelectGridGenericName: string;
    serialGroupStepSelectGridContainer: string;
    sfeRequiredToolListingGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeRequiredToolListingGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    promptInvItemNumberGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    promptInvItemNumberGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    materialExpirViewOverrideGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTimeLapseCommencementGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTimeLapseCommencementGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTimeLapseCompletionGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    timeLpaseCompletionGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTransactMaterialGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTransactMaterialGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sfeBatchPartialCompletionGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeBatchPartialCompletionGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    witnessHistContainer: GRID_CONTAINERS_GENERIC_NAMES;
    witnessHistGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    duplicateInventoryForTcLowerGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    duplicateInventoryForTcLowerGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    selectBOMPartRevContainer: GRID_CONTAINERS_GENERIC_NAMES;
    selectBOMPartRevGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    tcLowerLevelGridContainer: string;
    duplicateInventoryModalGridData: DuplicateInventoryForSingleUseItemNumberResultDTO[] = [];
    duplicateInventoryModalGridConfig: TipGridConfig<DuplicateInventoryForSingleUseItemNumberResultDTO>;
    pendingInventoryListAfterDuplicateWarning: TCMInventoryListFindFormRecordDTO[] = [];
    skillLevelInfoGridData: UserSkillLevelAccessInfo[] = [];
    skillLevelInfoGridConfig: TipGridConfig<UserSkillLevelAccessInfo>;
    originalViewTimeGridData: SfeClock[] = [];
    viewTimeGridData: SfeClock[] = [];
    selectedTab = signal<string>('');
    laborType = signal<string>('REG');
    toolNumEntry: ToolNumberEntryType = {"toolNum": "", "toolNumDesc": "", "toolBeingValidated": false};
    witnessAuthenticated = signal<boolean>(false);
    canCreateConfig = signal<boolean>(true);
    printOneReportForEachSerial = signal<boolean>(false);
    lowerLevelRowsSelected = signal<boolean>(false);
    disableDeletePieceRow = signal<boolean>(true);
    targetRow: any = null;
    maxSequence = signal<number>(null);
    sfeIPAccess = signal<boolean>(false);
    sfeNCAccess = signal<boolean>(false);
    sfeTestAccess = signal<boolean>(false);
    snTcAccess = signal<boolean>(false);
    allowQEPartFind = signal<boolean>(false);
    witnessComments = signal<string>('');
    witnessQuantity = signal<number>(0);
    witnessSerialSet = signal<boolean>(false);
    originalWitnessedList: string[] = [];
    originalNonWitnessedList: string[] = [];
    tempWitnessedList: string[] = [];
    tempNonWitnessedList: string[] = [];
    witnessSerialNumbers: string[] = [];
    witnessLoginId = signal<string>('');
    nonWitnessSerialNumbers: string[] = [];
    witnessSkillLevelList: UserSkillLevelAccessInfo[] = [];
    witnessClockState = null;
    overConsumptionAuthorizationFromTransactionModal = signal<boolean>(false);
    showDetailsForQty = signal<boolean>(false);
    suppressingMatAllocForInventory = signal<boolean>(false);
    tempInventoryItemData: TcmInventoryDTO = {};
    transactModalHandlingLifeWarning: string = null;
    transactModalMechanicalLifeWarning: string = null;
    transactModalShelfLifeWarning: string = null;
    transactModalHandlingLifeIsExpired: boolean = false;
    transactModalMechanicalLifeIsExpired: boolean = false;
    transactModalShelfLifeIsExpired: boolean = false;
    selectedLotCode = signal<string>(null);
    selectedLotCodeDisabled = signal<boolean>(true);
    productIdentReport: ProductIdentReportType = {};
    issuedQuantityMap: Map<number, IssuedQuantityMapEntry> = new Map();
    ignoreActionItemValidationWhenCompleting: boolean;
    inventoryCheckCalledInternally = signal<boolean>(false);
    lowerLevelIdToElementMap: Map<number, any>;
    sfeEntryStateParams: any;
    allowQEFind = signal<boolean>(true);
    QEValue = signal<string>('');
    isNcNumberDisabled = signal<boolean>(true);
    laborTypeDisable = signal<boolean>(false);
    witnessCommentsTextElement: TipQaUiElement;
    witnessHistCommentsTextElement: TipQaUiElement;
    lowerLevelCommentsTextElement: TipQaUiElement;
    lowerLevelAttachSettings: TipAttachmentSettings;
    workOrderAttachSettings: TipAttachmentSettings;
    woChangeCommentsAttachSettings: TipAttachmentSettings;
    mfgChangeCommentsAttachSettings: TipAttachmentSettings;
    mfgPlanCommentsAttachSettings: TipAttachmentSettings;
    skillLevelResultsAttachSettings: TipAttachmentSettings;
    dataSegmentResultsAttachSettings: TipAttachmentSettings;
    witnessCommentAttachSettings: TipAttachmentSettings;
    witnessHistCommentAttachSettings: TipAttachmentSettings;
    workOrderMRUValues: string[];
    readOnlyShopDataOperationNotes = signal<boolean>(false);
    currentStateName = signal<string>('');
    woNumber = signal<string>('');
    orderQty = signal<number>(0);
    partNumber = signal<string>('');
    partIsOnHold = signal<boolean>(false);
    canInitiateOp = signal<boolean>(false);
    canCompleteOp = signal<boolean>(false);
    planNumber = signal<number>(0);
    planRevision = signal<number>(0);
    sfHeaderAttachImage = signal<string>('');
    sfHeaderText = signal<string>('');
    routeCode = signal<string>('');
    routeNumber: any;
    partHoldChecks: number[];
    mruValues: string[];
    operationFindFormSelect = signal<string>('');
    tccData: TcCreateRequestDTO;
    sfePwadmin: SfePwadmin;
    woStatus = signal<string>('');
    partNumberDesc = signal<string>('');
    partRevision = signal<string>('');
    dateInSystem = signal<string>('');
    dateReleased = signal<string>('');
    // TFS-2434522 / TFS-2506384: Renamed from mrpRevision to routingRevision to match backend field
    routingRevision = signal<string>('');
    alternate = signal<string>('');
    dateCompletionScheduled = signal<string>('');
    auditTrailRevision = signal<number>(0);
    isSerialized = signal<boolean>(false);
    skillLevelInfoGridHelper: GridHelper;
    serialNumberGridHelper: GridHelper;
    viewTimeGridHelper: GridHelper;
    pieceLevelDataCaptureGridHelper: GridHelper;
    actionItemGridHelper: GridHelper;
    actionItemHistoryListGridHelper: GridHelper;
    promptInvItemNumberGridHelper: GridHelper;
    witnessHistGridHelper: GridHelper;
    materialExpirationViewOverrideGridHelper: GridHelper;
    selectBOMPartRevGridHelper: GridHelper;
    sfeTimeLapseCommencementGridHelper: GridHelper;
    timeLapseCompletionGridHelper: GridHelper;
    sfeTransactMaterialGridHelper: GridHelper;
    sfeBatchPartialCompletionGridHelper: GridHelper;
    shopToolGridHelper: GridHelper;
    sfeRequiredToolListingGridHelper: GridHelper;
    tcLowerLevelGridHelper: GridHelper;
    serialGroupStepSelectGridHelper: GridHelper;
    duplicateInventoryTcLowerGridHelper: GridHelper;
    customDataCalcGridHelper: Map<number, GridHelper> = new Map();
    invItemNumberGridHelper: Map<number, GridHelper> = new Map();
    sfeTimeLapseInfoGridHelper: Map<number, GridHelper> = new Map();
    incompleteSerialNumbers: string[];
    authenticateWarningMessage = signal<string>('');
    resumeIssuedQuantity: Function;
    issuedQuantityValidation = signal<boolean>(false);
    serialNumbersGridConfig: TipGridConfig<AssignedSerialNumberForWorkOrderDTO>;
    viewTimeGridConfig: TipGridConfig<SfeClock>;
    doExtendChecks: boolean;
    ctWoNumber = signal<string>('');
    ctStepOrder = signal<number>(0);
    ctSubStepOrder = signal<number>(0);
    ctOperationCode = signal<string>('');
    dataCaptureIndex: number;
    invItemNumberGridConfig: TipGridConfig<MaterialAllocationDTO>;
    timeLapseInfoGridConfig: TipGridConfig<any>;
    materialExpirViewOverrideGridConfig: TipGridConfig<any>;
    materialExpirViewOverrideGridData: DataSegmentSupOverride[] | MaterialExpirSupOverride[];
    traceableItemSelected = signal<string>('');
    valueSelected = signal<string>('');
    selectedInventoryItemNumber = signal<string>('');
    pieceLevelElementsGridCanEdit = signal<boolean>(false);
    showPieceDataHistory = signal<boolean>(false);
    pieceLevelElementsConfigGenericName: string;
    pieceLevelElementsGridConfig: TipGridConfig<any>;
    pieceLevelGridDataChanged: boolean;
    currentSelectedViewOverrideRecord: DataSegmentSupOverride | MaterialExpirSupOverride;
    mapSource: any;
    snSetup: SnSetupDTO;
    snSetupObj: SnSetupDTO;
    groupNoteText = signal<string>('');
    newBatchIndex: number;
    enableTcLowerApply = signal<boolean>(false);
    inGroupManagementWoTab = signal<boolean>(false);
    createdGroupNumber = signal<string>('');
    currentSetWorkingQuantityParams: SetWorkingQuantityParam;
    isFromSetQuantity = signal<boolean>(false);
    setWorkingQtyBatchRow: OperationStepBatchDTO;
    tcModifiedLowerLevelList: TcLowerLevel[];
    isGroupAttRevised = signal<boolean>(false);
    isGroupTextRevised = signal<boolean>(false);
    serialGroupStepSelectGridData: GWorkOrderOperationSteps[];
    serialGroupStepSelectGridConfig: TipGridConfig<GWorkOrderOperationSteps>;
    actionItemLockStatusMessage = signal<string>('');
    actionItemLockedNum = signal<number>(0);
    actionItemlockedByOther = signal<boolean>(false);
    selectedActionItem: ActionItem = {};
    originalActionItem: ActionItem;
    actionItemHistoryList: ActionItem[];
    actionItemRecordsList: ActionItem[];
    actionItemResultList: ActionItem[];
    actionItemHistoryListGridConfig: TipGridConfig<ActionItem>;
    actionItemsGridConfig: TipGridConfig<ActionItem>;
    fromReassignFindFormExit = signal<boolean>(false);
    resolutionHistAttachSettings: TipAttachmentSettings;
    actionItemHistAttachSettings: TipAttachmentSettings;
    resolutionHistText = signal<string>('');
    actionItemHistText = signal<string>('');
    actionItemHistoryListGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    actionItemHistoryListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    actionItemsListGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    actionItemsGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    currentActionItemIndex = signal<number>(0);
    actionItemMapSource: DataSource;
    resolutionText = signal<string>('');
    actionItemText = signal<string>('');
    actionItemUpdated = signal<boolean>(false);
    resolutionUpdated = signal<boolean>(false);
    showCurrentOperationActionItemsToggle = signal<boolean>(false);
    recordEditedActionItem = signal<boolean>(false);
    categoryCodeList: BasicDropdownElement[];
    stepAndSubStep = signal<string>('');
    actionItemAttachSettings: TipAttachmentSettings;
    operationNoteAttachSettings: TipAttachmentSettings;
    resolutionAttachSettings: TipAttachmentSettings;
    actionItemCurrentTab = signal<string>('');
    modalYesEvent: Function;
    serialNumClickOk: Function;
    witnessHistComments = signal<string>('');
    witnessPassword = signal<string>('');
    forceSelectFirstRow = signal<boolean>(false);
    ssoAuth = signal<boolean>(false);
    itemRowIdx = signal<number>(0);
    abortRefresh = signal<boolean>(false);
    showOpenQuantityOnly = signal<boolean>(false);
    showTcmItemsOnly = signal<boolean>(false);
    suppressMatAllocToHost = signal<boolean>(false);
    sendTransactionEmailNotification = signal<boolean>(false);
    duplicateInventoryValidated = signal<boolean>(false);
    lowerItemMaster: ItemMasterDTO;
    transactMaterialPartQuantity = signal<number>(0);
    makeIssuedQuantityNull = signal<boolean>(false);
    transactCompleted = signal<boolean>(false);
    hasInventoryNumber = signal<boolean>(false);
    originalLowerTcInventoryItemNumber = signal<string>('');
    tempshelfLifeDaysWip = signal<number>(0);
    isDateContainerOpenedEdit = signal<boolean>(false);
    disableToalQtyToAllocate = signal<boolean>(false);
    overConsumptionWarningDetail = signal<string>('');
    traceableItemOptions: {value: string, label: string}[];
    tcGridLoaded = signal<boolean>(false);
    showCurrentOperationSelected = signal<boolean>(false);
    tiOnly = signal<boolean>(false);
    isOperationalizedBom = signal<boolean>(false);
    gridCanEdit = signal<boolean>(false);
    openingRecordTraceabilityModal = signal<boolean>(false);
    tcLowerLevelConfigGenericName: string;
    snUpperLevelMap: Map<number, number>;
    tcLowerLevelGridConfig: TipGridConfig<TcLowerLevel>;
    lowerLevelCustomElementIds: TipQaUiElementId[];
    lowerLevelComments = signal<string>('');
    witnessHistGridData: SfeWitnessTrans[];
    witnessHistConfig: TipGridConfig<SfeWitnessTrans>;
    evaluatedLowerRecord: TcLowerLevel;
    lowerLevelView: TipQaUiElement[];
    requiredCustomElementWarningMessage = signal<string>('');
    oldIssuedQuantity = signal<number>(0);
    configurationComplete = signal<boolean>(false);
    warningMessageYesNo = signal<string>('');
    massDataEntry = signal<boolean>(false);
    oldSelectedLower: TcLowerLevel;
    includeBatchData = signal<boolean>(false);
    includeInstructions = signal<boolean>(false);
    includeTimeCharges = signal<boolean>(false);
    printRelatedAttachments = signal<boolean>(false);
    printRelatedAttachmentsAndLinkedDm = signal<boolean>(false);
    workOrderOperationsList: ShopFloorWorkOrderStep[];
    sfeOperationsGridData: ShopFloorWorkOrderStep[];
    snPwadmin: SnPwadmin;
    barCodeInput = signal<string>('');
    configurationPartRev = signal<string>('');
    partRevWarningMessage = signal<string>('');
    snBOMUpperList: SnBomUpper[];
    multipleTCBom = signal<boolean>(false);
    bomPartRevGridConfig: TipGridConfig<SnBomUpper>;
    BOMPartRevRowSelectedData: SnBomUpper;
    tccTopView: TipQaUiElement[];
    tccMiddleView: TipQaUiElement[];
    tccBottomView: TipQaUiElement[];
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;
    createConfigRowsData: AssignedSerialNumberForWorkOrderDTO[];
    defaultOperationWarningMessage = signal<string>('');
    onlyCreateSNUpper = signal<boolean>(false);
    bomPartRevExits = signal<boolean>(false);
    skipOperationCodeValidation = signal<boolean>(false);
    skipBomUpperLevelValidation = signal<boolean>(false);
    failedSerialList: string[];
    validationWarningMessage = signal<string>('');
    operationCodeField = signal<boolean>(false);
    NO_TRACEABLE_BOM_FOR_PN = signal<boolean>(false);
    serialNumberValidationFailed = signal<boolean>(false);
    skipSerialNUmberValidation = signal<boolean>(false);
    groupManagementSameSegmentIdxes: [number, number[]][];
    customeDataWarningMessage = signal<string>('');
    woNotes = signal<string>('');
    woChangeComments = signal<string>('');
    mfgChangeComments = signal<string>('');
    mfgPlanComments = signal<string>('');
    manufacturingPlan: GManufacturingPlan = {};
    isTcLowerGridFirstLoad = signal<boolean>(false);
    fractionDigits = signal<number>(4);
    highestChangeEvent = signal<number>(0);
    workOrderStatus = signal<string>('');
    showShopDataModal = signal<boolean>(false);
    allowResolveActionItem = signal<boolean>(true);
    groupManagementGridInfo: SfeGridInfo<OperationStepBatchDTO>;
    softwareTypes: { ID: string; Name: string; SOFTREQ: TipBooleanType; }[];
    oldTcLowerLevel: TcLowerLevel;
    thisContext = this;

    elementComponentList = viewChildren<TipQaUiSignalComponent>(TipQaUiSignalComponent);

    sfeHeaderTextContainerComponet = viewChild<DxHtmlEditorComponent>('sfHeaderTextId');
    woChangeCommentsContainerComponet = viewChild<DxHtmlEditorComponent>('woChangeCommentsContainer');
    mfgChangeCommentsContainerComponet = viewChild<DxHtmlEditorComponent>('mfgChangeCommentsContainer');
    mfgPlanCommentsContainerComponet = viewChild<DxHtmlEditorComponent>('mfgPlanCommentsContainer');
    actionItemTextEditorComponent = viewChild<DxHtmlEditorComponent>('actionItemHtmlEditor');
    resolutionTextEditorComponent = viewChild<DxHtmlEditorComponent>('resolutionTextHtmlEditor');
    actionItemHistTextEditorComponent = viewChild<DxHtmlEditorComponent>('actionItemHistTextHtmlEditor');
    resolutionHistTextEditorComponent = viewChild<DxHtmlEditorComponent>('resolutionHistTextHtmlEditor');

    workOrderAttachmentComponent = viewChild<TipAttachmentBarComponent>('workOrderAttachment');
    woChangeCommentsAttachComponent = viewChild<TipAttachmentBarComponent>('woChangeCommentsAttachment');
    mfgChangeCommentsAttachComponent = viewChild<TipAttachmentBarComponent>('mfgChangeCommentsAttachment');
    mfgPlanCommentsAttachComponent = viewChild<TipAttachmentBarComponent>('mfgPlanCommentsAttachment');
    skillLevelResultAttachmentComponent = viewChild<TipAttachmentBarComponent>('skillLevelResultAttachment');
    dataSegmentResultAttachmentComponent = viewChild<TipAttachmentBarComponent>('dataSegmentResultAttachment');
    operationNoteAttachmentComponent = viewChild<TipAttachmentBarComponent>('operationNoteAttachment');
    actionItemAttachmentComponent = viewChild<TipAttachmentBarComponent>('actionItemAttachment');
    resolutionAttachmentComponent = viewChild<TipAttachmentBarComponent>('resolutionAttachment');
    actionItemHistAttachmentComponent = viewChild<TipAttachmentBarComponent>('actionItemHistAttachment');
    resolutionHistAttachmentComponent = viewChild<TipAttachmentBarComponent>('resolutionHistAttachment');
    witnessCommentAttachmentComponent = viewChild<TipAttachmentBarComponent>('witnessCommentAttachment');
    witnessHistAttachmentComponent = viewChild<TipAttachmentBarComponent>('witnessHistAttachment');
    viewOverrideAttachmentComponent = viewChild<TipAttachmentBarComponent>('viewOverrideAttachment');
    lowerLevelAttachmentComponent = viewChild<TipAttachmentBarComponent>('lowerLevelAttachment');
    instructionAttachmentComponent = viewChild<TipAttachmentBarComponent>('instructionAttachment');
    groupNoteAttachmentComponent = viewChild<TipAttachmentBarComponent>('groupNoteAttachment');
    sfeOperationQuickDataGrid = viewChild<GridComponent>('sfeOperationQuickGrid');
    skillLevelInfoDataGrid = viewChild<GridComponent>('skillLevelInfoGrid');
    serialNumbersDataGrid = viewChild<GridComponent>('serialNumberGrid');
    viewTimeDataGrid = viewChild<GridComponent>('viewTimeGrid');
    pieceLevelDataCaptureDataGrid: GridComponent;
    pieceLevelDataGrid = viewChild<GridComponent>('pieceLevelDataCaptureGrid');
    actionItemDataGrid = viewChild<GridComponent>('actionItemGrid');
    actionItemHistoryDataGrid = viewChild<GridComponent>('actionItemHistoryGrid');
    promptInvItemNumberDataGrid = viewChild<GridComponent>('promptInvItemNumberGrid');
    witnessHistDataGrid = viewChild<GridComponent>('witnessHistGrid');
    traverReportDataGrid = viewChild<GridComponent>('travelerReportGrid');
    materialExpirationViewOverrideDataGrid = viewChild<GridComponent>('materialExpirationViewOverrideGrid');
    selectBOMPartRevDataGrid = viewChild<GridComponent>('bomPartRevGrid');
    sfeTimeLapseCommencementDataGrid = viewChild<GridComponent>('sfeTimeLapseCommencementGrid');
    timeLapseCompletionDataGrid = viewChild<GridComponent>('timeLapseCompletionGrid');
    sfeTransactMaterialDataGrid = viewChild<GridComponent>('sfeTransactMaterialGrid');
    timeLapseNonSerializedBatchSelectDataGrid = viewChild<GridComponent>('timeLapseNonSerializedBatchSelectGrid');
    sfeBatchPartialCompletionDataGrid = viewChild<GridComponent>('sfeBatchPartialCompletionGrid');
    sfeTimeLapseNonSerializedBatchSelectDataGrid = viewChild<GridComponent>('sfeTimeLapseNonSerializedBatchSelectGrid');
    timeLapseSerializedBatchSelectDataGrid: GridComponent;
    timeLapseSerializedBatchSelectGrid = viewChild<GridComponent>('timeLapseSerializedBatchSelectGrid');
    shopToolDataGrid = viewChild<GridComponent>('shopToolGrid');
    sfeRequiredToolListingDataGrid = viewChild<GridComponent>('sfeRequiredToolListingGrid');
    tcLowerLevelGrid = viewChild<GridComponent>('tcLowerLevelGrid');
    sfeSerialListingForGroupCreationDataGrid = viewChild<GridComponent>('sfeSerialListingForGroupCreationGrid');
    sfeGroupListingDataGrid = viewChild<GridComponent>('sfeGroupListingGrid');
    sfeGroupManagementWoDataGrid = viewChild<GridComponent>('sfeGroupManagementWoGrid');
    duplicateInventoryTcLowerDataGrid = viewChild<GridComponent>('duplicateInventoryTcLowerGrid');
    serialGroupSelectDataGrid = viewChild<GridComponent>('serialGroupStepSelectGrid');
    woBOMDataGrid = viewChild<GridComponent>('woBOMGrid');
    tipDownloadFileComponent = viewChild<TipDownloadFileComponent>(TipDownloadFileComponent);
    tipZoomMemoForm = viewChild<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    tipInfoDrilldownComponent = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);
    tipSfeClockComponent = viewChild<TipSfeClockComponent>(TipSfeClockComponent);
    customDatCalcDataGridsOnShopData: QueryList<GridComponent>;
    customDataCalcGrid = viewChildren<GridComponent>('customDataCalcGridOnShopData');
    invItemNumberDataGridsOnShopData: QueryList<GridComponent>;
    invItemNumberDataGrid = viewChildren<GridComponent>('invItemNumberGridOnShopData');
    sfeTimeLapseDataGridsOnShopData: QueryList<GridComponent>;
    sfeTimeLapseDataGrid = viewChildren<GridComponent>('sfeTimeLapseInfoGridOnShopData');

    tipRiTraceSelectComponent = new LazyLoadedChildHelper<TipRiTraceSelectComponent>();
    tipRiTraceSelectComponentView = viewChild<TipRiTraceSelectComponent>(TipRiTraceSelectComponent);
    itemMasterControlFindFormComponent = viewChild<ItemMasterControlFindFormComponent>(ItemMasterControlFindFormComponent);
    workOrderFindFormComponent = viewChild<WorkOrderFindFormComponent>(WorkOrderFindFormComponent);
    workCenterFindFormComponent = viewChild<WorkCenterFindFormComponent>(WorkCenterFindFormComponent);
    projectFindFormComponent = viewChild<ProjectFindFormComponent>(ProjectFindFormComponent);
    partNumberFindFormComponent = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);
    operationFindFormComponent = viewChild<OperationFindFormComponent>(OperationFindFormComponent);
    infoDrillDownComponent = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);
    inventoryItemNumberFindFormComponent = viewChild<InventoryItemNumberFindFormComponent>(InventoryItemNumberFindFormComponent);
    materialExpirationWarningMessageComponent = viewChild<MaterialExpirationWarningMessagesComponent>(MaterialExpirationWarningMessagesComponent);
    assetNumberFindFormComponent = viewChild<AssetNumberFindFormComponent>(AssetNumberFindFormComponent);
    ncWorkFlowHoldStatusComponent = viewChild<NcWorkFlowHoldStatusPromptComponent>(NcWorkFlowHoldStatusPromptComponent);
    reassigneeFindFromComponent = viewChild<ReassigneeFindFormComponent>(ReassigneeFindFormComponent);
    specInstDispalyComponentForGroup: SpecInstComponent;
    specInstComponent = viewChild<SpecInstComponent>('specInstDispalyForGroup');
    tipSfeMultiOpClockComponent = viewChild<TipSfeMultiOpClockComponent>(TipSfeMultiOpClockComponent);

    private stopFocusTracking: (() => void) | null = null;

    constructor(shopfloorexecutiondomain: ShopFloorExecutionDomain, shopFloorExecutionService: ShopFloorExecutionService, tipSharedService: TipSharedService, private tcDetailService: TcDetailService, notificationService: NotificationService, router: Router, private featureFlagService: FeatureFlagService) {
        super("shopFloorExecution", shopfloorexecutiondomain, tipSharedService, shopFloorExecutionService, tipSharedService.navigationService, router);
        this.domain = shopfloorexecutiondomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain.serialNumbers = null;
        this.serialNumbersGridData.set([]);
        this.pieceLevelDataCaptureGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PIECE_LEVEL_DATA_CAPTURE_GRID;
        this.angularDataService = tipSharedService.angularDataService;
        this.notificationService = notificationService;
        this.sfeRequiredToolListingGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_REQUIRED_TOOL_LISTING_GRID_CONTAINER;
        this.sfeRequiredToolListingGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_REQUIRED_TOOL_LISTING_GRID_GENERIC_NAME;
        this.domain.sfeOperationQuickGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_OPERATION_MIN_GRID_CONTAINER;
        this.domain.sfeOperationQuickListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_OPERATION_MIN_GENERIC_NAME;
        this.invItemNumberGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_DATA_SEGMENT_INVENTORY_GRID_CONTAINER;
        this.invItemNumberGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME;
        this.promptInvItemNumberGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_PROMPT_DATA_SEGMENT_INVENTORY_GRID_CONTAINER;
        this.promptInvItemNumberGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_PROMPT_DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME;
        this.materialExpirViewOverrideGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_CONTAINER;
        this.materialExpirViewOverrideGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_GENERIC_NAME;
        this.sfeTimeLapseInfoGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_INFO_GRID_CONTAINER;
        this.sfeTimeLapseInfoGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_INFO_GRID_GENERIC_NAME;
        this.sfeTimeLapseCommencementGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_COMMENCEMENT_GRID_CONTAINER;
        this.sfeTimeLapseCommencementGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_COMMENCEMENT_GRID_GENERIC_NAME;
        this.sfeTimeLapseCompletionGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_COMPLETION_GRID_CONTAINER;
        this.timeLpaseCompletionGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_COMPLETION_GRID_GENERIC_NAME;
        this.sfeTransactMaterialGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_TRANSACTION_MATERIAL_GRID_CONTAINER;
        this.sfeTransactMaterialGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_TRANSACTION_MATERIAL_GRID_GENERIC_NAME;
        this.domain.timeLapseNonSerializedBatchSelectGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_NON_SERIALIZED_BATCH_SELECT_GRID_CONTAINER;
        this.domain.timeLapseNonSerializedBatchSelectGenericName = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_NON_SERIALIZED_BATCH_SELECT_GRID_GENERIC_NAME;
        this.domain.timeLapseSerializedBatchSelectGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_SERIALIZED_BATCH_SELECT_GRID_CONTAINER;
        this.domain.timeLapseSerializedBatchSelectGenericName = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_SERIALIZED_BATCH_SELECT_GRID_GENERIC_NAME;
        this.sfeBatchPartialCompletionGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_BATCH_PARTIAL_COMPLETION_GRID_CONTAINER;
        this.sfeBatchPartialCompletionGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_BATCH_PARTIAL_COMPLETION_GRID_GENERIC_NAME;
        this.domain.sfeGroupListingGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_GROUP_LISTING_GRID_GENERIC_NAME;
        this.domain.sfeGroupListingGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_GROUP_LISTING_GRID_CONTAINER;
        this.domain.sfeGroupManagementWoGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_GROUP_MANAGEMENT_WO_GRID_GENERIC_NAME;
        this.domain.sfeGroupManagementWoGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_GROUP_MANAGEMENT_WO_GRID_CONTAINER;
        this.domain.sfeSerialListingForGroupCreationGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_SERIAL_LISTING_FOR_GROUP_CREATION_GRID_CONTAINER;
        this.domain.sfeSerialListingForGroupCreationGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_SERIAL_LISTING_FOR_GROUP_CREATION_GRID_GENERIC_NAME;
        this.witnessHistContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_WITNESS_HISTORY_GRID_CONTAINER;
        this.witnessHistGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_WITNESS_HISTORY_GRID_GENERIC_NAME;
        this.duplicateInventoryForTcLowerGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DUPLICATE_INVENTORY_FOR_TC_LOWER_GRID_CONTAINER;
        this.duplicateInventoryForTcLowerGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DUPLICATE_INVENTORY_FOR_TC_LOWER_GRID_GENERIC_NAME;
        this.domain.sfeOperationsListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_OPERATIONS_LIST_GENERIC_NAME;

        this.witnessCommentsTextElement = {
            "id":         "witComText",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "witnessComments"
        };

        this.witnessHistCommentsTextElement = {
            "id":         "witHistComText",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "witnessHistComments"
        };
        this.lowerLevelCommentsTextElement = {
            "id":         "llComment",
            "isReadOnly": false,
            "dataSource": this,
            "bindValue":  "lowerLevelComments"
        };

        this.woNotes.set("");

        // Effect for pieceLevelDataCaptureGrid setter
        effect(() => {
            const element = this.pieceLevelDataGrid();
            if (element) {
                this.pieceLevelDataCaptureDataGrid = element;
                this.domain.pieceLevelDataCaptureDataGrid = element;
            }
        }, { allowSignalWrites: true });

        // Effect for timeLapseSerializedBatchSelectGrid setter
        effect(() => {
            const element = this.timeLapseSerializedBatchSelectGrid();
            if (element) {
                this.timeLapseSerializedBatchSelectDataGrid = element;
                this.domain.timeLapseSerializedBatchSelectDataGrid = element;
            }
        }, { allowSignalWrites: true });

        // Effect for customDataCalcGrid setter
        effect(() => {
            const elements = this.customDataCalcGrid();
            if (elements && elements.length > 0) {
                this.customDatCalcDataGridsOnShopData = new QueryList<GridComponent>();
                this.customDatCalcDataGridsOnShopData.reset([...elements]);
                this.domain.customDatCalcDataGridsOnShopData = this.customDatCalcDataGridsOnShopData;
            }
        }, { allowSignalWrites: true });

        // Effect for invItemNumberDataGrid setter
        effect(() => {
            const elements = this.invItemNumberDataGrid();
            if (elements && elements.length > 0) {
                this.invItemNumberDataGridsOnShopData = new QueryList<GridComponent>();
                this.invItemNumberDataGridsOnShopData.reset([...elements]);
                this.domain.invItemNumberDataGridsOnShopData = this.invItemNumberDataGridsOnShopData;
            }
        }, { allowSignalWrites: true });

        // Effect for sfeTimeLapseDataGrid setter
        effect(() => {
            const elements = this.sfeTimeLapseDataGrid();
            if (elements && elements.length) {
                this.sfeTimeLapseDataGridsOnShopData = new QueryList<GridComponent>();
                this.sfeTimeLapseDataGridsOnShopData.reset([...elements]);
                this.domain.sfeTimeLapseDataGridsOnShopData = this.sfeTimeLapseDataGridsOnShopData;
            }
        }, { allowSignalWrites: true });

        // Effects for Phase 3.4 ViewChild setters
        effect(() => {
            const element = this.tipRiTraceSelectComponentView();
            if (element) {
                this.tipRiTraceSelectComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.itemMasterControlFindFormComponent();
            if (element) {
                this.domain.itemMasterControlFindFormComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.workOrderFindFormComponent();
            if (element) {
                this.domain.workOrderFindFormComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.workCenterFindFormComponent();
            if (element) {
                this.domain.workCenterFindFormComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.projectFindFormComponent();
            if (element) {
                this.domain.projectFindFormComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.partNumberFindFormComponent();
            if (element) {
                this.domain.partNumberFindFormComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.operationFindFormComponent();
            if (element) {
                this.domain.operationFindFormComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.infoDrillDownComponent();
            if (element) {
                this.domain.infoDrillDownComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.inventoryItemNumberFindFormComponent();
            if (element) {
                this.domain.inventoryItemNumberFindFormComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.materialExpirationWarningMessageComponent();
            if (element) {
                this.domain.materialExpirationWarningMessageComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.assetNumberFindFormComponent();
            if (element) {
                this.domain.assetNumberFindFormComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.ncWorkFlowHoldStatusComponent();
            if (element) {
                this.domain.ncWorkFlowHoldStatusComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.reassigneeFindFromComponent();
            if (element) {
                this.domain.reassignFindFormComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.specInstComponent();
            if (element) {
                this.specInstDispalyComponentForGroup = element;
                this.domain.specInstDispalyComponentForGroup = element;
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.tipSfeMultiOpClockComponent();
            if (element) {
                this.domain.tipSfeMultiOpClockComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit(): void {
        this.stopFocusTracking = trackFocus('barCodeInput');
        super.onInit();
        this.domain.parentScope = this;
        this.domain.firstPaneVisible = false;
        this.domain.secondPaneVisible = true;
        this.currentStateName.set(this.tipSharedService.stateInfoService.getCurrentState());
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATED_INSPECTION_FOR_OPERATION', () => {
            this.loadWoOperationsList(this.domain.selectedWorkOrderData);
        });
        this.activate();
        if (this.domain.sfeClockState) {
            if (this.domain.sfeClockState.transactType == "O") {
                this.clockOnActive = false;
            }
        }
        this.sfeEntryStateParams = this.tipSharedService.navigationService.getCurrentParams().data;
        this.disableTraceabilityModalDragging();
        this.userData = this.angularDataService.getUser().getUserData();
        if (!this.userData.businessUnitObj.gBusinessUnitExt) {
            this.userData.businessUnitObj.gBusinessUnitExt = {};
        }
        this.sendWoMaterialTransactToOracle.set(this.userData.businessUnitObj.materialTransaction === "T");
        this.getClockState();
        let promisePwadmin = this.getPwadmin();
        this.getSnSetup();
        this.getSnPwadmin(); // Added from IP Inspect Result
        this.initGrids(); // Added from IP Inspect Result
        this.initModals();
        this.getTcmSetup();
        this.witnessAuthenticated.set(this.domain.witness && this.domain.witness.loginId ? true : false);
        this.timeLapseInfoGridDataCollection = this.timeLapseInfoGridDataCollection ?? new Map();
        this.domain.showSfeHeader = true;
        this.domain.sfeViewOnly.set(this.hasViewOnlyAccess());
        this.sfeIPAccess.set(this.userCanViewPage(this.userData.menuAccessMap.IPfrmIpInspect4) && this.domain.sfePwAdmin && this.domain.sfePwAdmin.shopFloorInspection == 'T');
        this.sfeNCAccess.set(this.userCanViewPage(this.userData.menuAccessMap.NCfrmNcProcess65));
        this.sfeTestAccess.set(this.userCanViewPage(this.userData.menuAccessMap.SNfrmSnTestInsp5) && this.domain.sfePwAdmin && this.domain.sfePwAdmin.shopFloorInspection == 'T');
        this.snTcAccess.set(this.userCanViewPage(this.userData.menuAccessMap.SNfrmSnConfiguration5));

        this.initializeSfeHeaderInfo();
        this.domain.sfeOperationsgridCanEdit.set(false);
        this.allowQEPartFind.set(this.userData.consolidatedSecurityGroup.itarAllowFindPartForm == 'T');
        this.domain.fullScreenDisable = true;
        if (!this.domain.witness) {
            this.domain.witness = {
                "loginId": "",
            };
        }

        this.domain.disableReverseFunction = true;
        this.domain.showCurrentStepOrderOnlySelected = this.getCachedCurrentStepOrderOnlySelectedValue();
        this.domain.sfeOperationQuickGridConfig = {};
        this.domain.opQuickGridDoNotSelectRow = false;
        this.domain.sfeClockWarningShownOnStateChange = false;
        this.domain.completionMemoTextCache =  new Map();
        this.domain.isMultipleOperationStepSelected.set(false);
        this.domain.serialNumbersDisabled = true;
        this.lowerLevelIdToElementMap = new Map<number, any>();

        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                if (this.domain.QEChoices.length == 0) {
                    this.buildQuickEntry(this.lang());
                }
                this.domain.sfeOperationQuickGridConfig = this.OperationQuickGetGridConfig();
            });
        } else {
            if (this.domain.QEChoices.length == 0) {
                this.buildQuickEntry(this.lang());
            }
        }

        this.domain.operationNotes = {};
        this.softwareTypes = softwareTypes
        super.activate();
        this.getSessionVars();
        this.initAttachmentBars();
        this.setSfeOperationQuickGridData(this.domain.originalOperationGridData() && this.domain.originalOperationGridData().length > 0 ? this.domain.originalOperationGridData() : []);
        // rjw: need to reload the WO & operations when something changes in NC, IP or TI
        this.domain.refreshPromise = promisePwadmin.then(() => {
            this.sfeIPAccess.set(this.userCanViewPage(this.userData.menuAccessMap.IPfrmIpInspect4) && this.domain.sfePwAdmin && this.domain.sfePwAdmin.shopFloorInspection == 'T');
            this.sfeTestAccess.set(this.userCanViewPage(this.userData.menuAccessMap.SNfrmSnTestInsp5)  && this.domain.sfePwAdmin && this.domain.sfePwAdmin.shopFloorInspection == 'T');
            let promise: Promise<void>;
            if (!this.domain.refreshData) {
                this.domain.refreshData = false;
                promise = Promise.resolve();
            } else {
                promise = this.refreshCurrentData();
            }
            return promise;
        });
        if (this.name == "shopFloorExecution" && this.notificationService) { // should be subscribed by only parent controller, no problem happened before because notification service allowed only one subscription in a sfe screen in a session which is also a bug reported under TWJ-4465
            this.notificationService.subscribe(this.userData.businessUnit, this);
        }
        this.domain.setRecordDataCapture = this.setRecordDataCapture.bind(this);

        // TODO Migration: Need to change these broadcasts using rootscope. We may need to create a global event service
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.buildQuickEntry(this.lang());
        });

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, "UPDATE_STEP_NC_STATUS",() => {
            this.loadWoOperationsList(this.domain.selectedWorkOrderData);
        });

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'REFRESH_CURRENT_DATA', () => {
            this.refreshCurrentData();
        });

        this.subscribeToEventQueueService(this.domain, 'UPDATE_OP_STATUS', () => {
            this.startOperationIfNotStarted();
        });

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'IP_INSP_CREATED_UPDATE_OP_STATUS', () => {
            this.startOperationIfNotStarted();
        });

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, "USER_DATA_CHANGED_DUE_TO_BU_CHANGE", () => {
            this.userData = this.angularDataService.getUser().getUserData();
        });

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'TAKE_CONFIRMATION_TO_CLOSE_WORK_ORDER', () => {
            let woOperationStepRecord = lodash.get(this.domain, 'currentOperationInfo.woOperationStepRecord');
            this.takeConfirmationToCloseWO(woOperationStepRecord);
        });

        this.subscribeToEventQueueService(this.domain, "CHECK_OP_VALIDATION",() => {
            this.checkNavigationSkillLevel();
        });

        this.subscribeToEventQueueService(this.domain, "UPDATE_OP_NOTES",() => {
            this.getOperationNotesData();
        });

        this.initializeCustomDataMeasurementVariables();

        this.subscribeToEventQueueService(this.domain, "LAUNCH_GROUP_MANAGEMENT",() => {
            this.domain.showGroupManagementFooter.set(false);
            this.domain.currentGroupManagementModalState = "fullScreen";
            this.toggleBetweenFullScreenAndModal();
            this.readOnlyShopDataOperationNotes.set(true);
            showModal('#sfeGroupManagement');
            this.focusElementById("barCodeInputGroupManagement");
            setTimeout(() => {
                $('#gmListing').trigger('click');
                $('#groupManagementListingTab').addClass('active');
            });
            this.populateGroupListing(this.domain.selectedWoRows, false, true);
        });

        this.subscribeToEventQueueService(this.domain, "UPDATE_OP_NOTES",() => {
            this.getOperationNotesData();
        });

        $("#supervisorOverride").keyup((event) => {
            if ("shopFloorExecution" === this.name) {
                this.checkAuthenticationModalEvent(event, document.activeElement.id, 'supervisorOverride');
            }
        });
        $("#witnessAuthenticate").keyup((event) => {
            if ("shopFloorExecution" === this.name) {
                this.checkAuthenticationModalEvent(event, document.activeElement.id, 'witnessAuthenticate');
            }
        });
        $('#shopDataModal').scroll(() => {
            if ("shopFloorExecution" === this.name) {
                this.shopDataModalOnScroll();
            }
        });

        setTimeout(() => {
            super.doFocus("qeInput");
        })

        if (this.currentStateName().includes("/app/shopfloorexecution/sfeinstructions")) {
            this.domain.fromSfeInstruction = true;
        } else {
            this.domain.fromSfeInstruction = false;
        }

        this.domain.preventionMessageForLessSerialInWoThenRequired = this.getVariMessage("THE_NUMBER_OF_SERIAL_NUMBERS_ASSIGNED_IS_LESS_THAN_THE_WORK_ORDER_QUANTITY");

    }

    escapePressed() {
        $("#stickySidebar").show();
        $("#shopFloorUiTop").show();
        $('#pageContent').removeClass("no-margin");
        if (!this.currentStateName().includes("/app/shopfloorexecution/sfelist") && !this.currentStateName().includes("/app/shopfloorexecution/sfeoperations")) {
            this.showFirstPane();
            // TODO Migration: Need to test
            // showFirstPane("ShopFloorSplitter");
            // saveSplitterPosition('ShopFloorSplitter');
        }
    }

    ngOnDestroy(): void {
        this.stopFocusTracking?.();
        super.onDestroy()
    }

    ngAfterViewInit(): void {
        this.domain.opGridDataSource = new TipGridDataSource(
            this.domain.getOriginalOperationGridData.bind(this.domain),
            this.domain.getOpCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedOp.bind(this.domain),
            this.domain.getCurrentOpIndex.bind(this.domain),
            this.domain.setOpCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedOp.bind(this.domain),
            this.domain.setCurrentOpIndex.bind(this.domain),
        );
        this.domain.timeLapseNonSerializedBatchSelectDataGrid = this.timeLapseNonSerializedBatchSelectDataGrid();
        this.domain.timeLapseNonSerializedBatchSelectGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.domain.timeLapseNonSerializedBatchSelectGenericName,
            this.domain.timeLapseNonSerializedBatchSelectGenericName, this.domain.timeLapseNonSerializedBatchSelectDataGrid.getGridInstance());
        this.domain.sfeOperationQuickDataGrid = this.sfeOperationQuickDataGrid();
        this.domain.sfeOperationQuickGridHelper = new GridHelper(this.tipSharedService.angularDataService,this.domain.sfeOperationQuickGridContainer,
            this.domain.sfeOperationQuickListGenericName, this.sfeOperationQuickDataGrid().getGridInstance());
        this.domain.sfeOperationQuickGridConfig = this.OperationQuickGetGridConfig();
        this.domain.tipSfeClockComponent = this.tipSfeClockComponent();
        this.domain.tipDownloadFileComponent = this.tipDownloadFileComponent();
        this.refreshSfeOperationQuickGrid();
        this.setEditorConfigSfeComments();
        this.focusElementById("barCodeInput");
    }

    activate(): void {
        super.activate();
        this.focusElementById("barCodeInput", 0);
    }

    initializeSfeHeaderInfo(): void {
        this.woNumber.set('');
        this.orderQty.set(0);
        this.partNumber.set('');
        this.partNumberDesc.set('');
        this.partIsOnHold.set(false);
        this.partHoldChecks = [ITEM_MASTER_HOLD.BEGINSFEOPERATION, ITEM_MASTER_HOLD.COMPLETESFEOPERATION];
        this.domain.canInitiateOp = true;
        this.canCompleteOp.set(true);
        this.domain.woIsActive = true;

        this.planNumber.set(0);
        this.planRevision.set(0);
        this.initSfeComments();
        this.clearSfeCommentsAttachGrp();
        this.manufacturingPlan = {};
        this.sfHeaderAttachImage.set(TRANSPARENT_IMAGE);
        this.sfHeaderText.set('');
        this.routeCode.set('');
        this.routeNumber = null;
        this.highestChangeEvent.set(0);
        this.workOrderStatus.set('');
    }


    shopDataModalOnScroll(): void {
        // TODO Migration need to retest;
        if (this && this.customDataLoadStatus) {
            for (let key of this.customDataLoadStatus.keys()) {
                if (key) {
                    let element = $('#' + key)[0];
                    if (element && element.getBoundingClientRect().top < (window.innerHeight + 2000)) {
                        this.customDataLoadStatus.set(key, true);
                        // let phase = this.scope.$root.$$phase;
                        // if (phase != '$apply' && phase != '$digest') {
                        //     this.scope.$apply();
                        // }
                    }
                }
            }
        }
    }

    disableTraceabilityModalDragging(): void {
        ($('#recordTraceabilityModal').find('.modal-content') as any).resizable({ 'disabled': true });
        ($('#recordTraceabilityModal').find('.modal-dialog') as any).draggable({ 'disabled': true });
    }

    setApprovalStatusAndHoldStepInfo(data, workOrderObj): void {
        if (data.forApprStatus) {
            workOrderObj.planApprovalStatus = 'APPROVED';
            workOrderObj.holdStepOrder = null;
            workOrderObj.holdStepOrderSub = null;
        } else if (data.fromChangeEvent) {
            workOrderObj.planApprovalStatus = 'NEW';
            workOrderObj.holdStepOrder = data.holdStepOrder;
            workOrderObj.holdStepOrderSub = data.holdStepOrderSub;
        }
    }

    processWOAfterNotification(data: any): void {
        if (this.domain.selectedWorkOrderData.workOrder == data.workOrder && !this.isNotificationOlderThanWorkOrder(data, this.domain.selectedWorkOrderData)) {
            this.setCurrentWorkOrderReadOnly(data);
            //if status changed from new to approved, grid shouold be refreshed to remove shadding
            this.domain.refreshOpGridOnHoldStepChanged = (data.forApprStatus && this.domain.selectedWorkOrderData.planApprovalStatus == 'NEW')
                || (data.fromChangeEvent && (this.domain.selectedWorkOrderData.holdStepOrder != data.holdStepOrder || this.domain.selectedWorkOrderData.holdStepOrderSub != data.holdStepOrderSub));

            this.setApprovalStatusAndHoldStepInfo(data, this.domain.selectedWorkOrderData);

            if (data.changeEventNum) {
                this.domain.selectedWorkOrderData.changeEventNum = data.changeEventNum;
            }
            if (data.routingRev && this.domain.selectedWorkOrderData.auditTrailRevision < data.routingRev) {
                this.domain.selectedWorkOrderData.auditTrailRevision = data.routingRev;
            }
        }
        if (this.domain.current.gridData) {
            this.domain.current.gridData.forEach(workOrderObj => {
                if (workOrderObj.workOrder ==  data.workOrder && workOrderObj.businessUnit == data.businessUnit && !this.isNotificationOlderThanWorkOrder(data, workOrderObj)) {
                    this.setApprovalStatusAndHoldStepInfo(data, workOrderObj);
                    if (data.routingRev && workOrderObj.auditTrailRevision < data.routingRev) {
                        workOrderObj.auditTrailRevision = data.routingRev;
                    }
                    if (!this.isNullOrUndefined(data.changeEventNum)) {
                        workOrderObj.changeEventNum = data.changeEventNum;
                    }
                }
            });
        }
    }

    getMessageForChangedOperationSteps(updatedSteps: any[]): string {
        let message = "";
        if (updatedSteps && updatedSteps.length > 0) {
            message = "\n\n" + updatedSteps.map(row => {
                let rowMessage = this.lang().WO_INSTRUCTION_HAS_CHANGED_NOTIFICATION_MESSAGE_SUB;
                rowMessage = rowMessage.replace('%step%', row.operationStep);
                rowMessage = rowMessage.replace('%sub%', row.operationStepSub);
                rowMessage = rowMessage.replace('%wo%', this.domain.selectedWorkOrderData.workOrder);
                rowMessage = rowMessage.replace('%loginid%', row.loginId);
                rowMessage = rowMessage.replace('%fname%', row.firstName);
                rowMessage = rowMessage.replace('%lname%', row.lastName);
                return rowMessage;
            }).join("\n\n");
        }
        return message;
    }

    handleLockedBatch(): void {
        if (this.domain.fromSfeInstruction) {
            this.domain.dispatchEvent('BATCH_LOCKED');
        } else {
            this.setCustomeElementsReadonlyFlag(this.customDataCaptureView(), true);
            this.setCustomeElementsReadonlyFlag(this.customDataCaptureInstView(), true);
        }
        this.updateBatchLockStatus(0, true);
    }

    onNotificationArrived(data: any, topic: any): void {
        if (!objectIsEmpty(this.domain.currentSelectedBatch()) && topic == createRecordLockSubscriptionTopic("SNB", this.domain.currentSelectedBatch().sfeBatchRecordsPk, this.userData.businessUnit)) {
            if (data.isLocked && data.lockedBy != this.userData.loginId) {
                this.handleLockedBatch();
                data.recordLockMessage = "BATCH_RECORD_LOCK_INFO_MESSAGE";
                this.domain.batchRecordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), data);
                if (!this.domain.batchRecordLockNotificationReceived) {
                    this.domain.batchRecordLockNotificationReceived = true;
                    this.messageDialogBoxService.show(this.domain.batchRecordLockStatusMessage, MESSAGE_DIALOG_BOX.OK);
                }
            } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
                this.handleRecordLockForSameUserOnNotificationArrived(data, "SNB", {
                    "showPromptIfLockedInOtherSession": true,
                    "messageDialogBoxService":          this.messageDialogBoxService,
                    "handleLockInOtherSession":() => {
                        this.handleLockedBatch();
                    },
                    "onClickOkInPrompt": null
                });
            }
        } else if (this.domain.woIsActive && data.workOrder) {
            if (this.domain.selectedWorkOrderData.workOrder == data.workOrder
                && this.domain.selectedWorkOrderData.businessUnit == data.businessUnit
                && this.currentStateName().includes("/app/shopfloorexecution")) {
                let previousPlanApprovalStatus = this.domain.selectedWorkOrderData.planApprovalStatus;
                this.processWOAfterNotification(data);

                if (data.fromChangeEvent || data.forApprStatus) {
                    let { message, workOrderHoldStepInfoNeedToDisplay } = this.generateChangeEventRelatedMessage(data.workOrder, data.holdStepOrder, data.holdStepOrderSub, data.forApprStatus, previousPlanApprovalStatus);

                    let rev = this.isNull(data.workOrderRevision) ? "" : data.workOrderRevision;
                    if (this.domain.refreshOpGridOnHoldStepChanged) {
                        //need to refresh op grids to update the hold yellow shadding
                        //also disable logic needs to be updated
                        this.refreshSfeOperationQuickGrid();
                        if (!objectIsEmpty(this.domain.currentOperationInfo.woOperationStepRecord)) {
                            let selectedRows = [];
                            selectedRows.push(this.domain.currentOperationInfo.woOperationStepRecord);
                            this.disableOpStepHeaderButtons(this.domain.originalOperationGridData(), selectedRows);
                            if (!this.domain.readonlyOpSteps() && !this.domain.readonlyGroupOpStep()) {
                                this.enableCompletion(true);
                            }
                            this.recordIsViewOnly.set(this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps() || this.domain.readonlyGroupOpStep()
                                || (this.domain.currentSelectedBatch() && (this.domain.currentSelectedBatch().status == 'C' || this.domain.batchLockedByOther()))
                                || this.domain.sfeViewOnly() || !this.doesUserHaveSkill());
                            if (this.domain.fromSfeInstruction) {
                                this.domain.dispatchEvent('OP_STEP_READONLY_LOGIC_CHANGED', { "opStepReadOnly": this.recordIsViewOnly() });
                            }
                            this.setCustomeElementsReadonlyFlag(this.domain.customDataCaptureView, this.recordIsViewOnly());
                            this.setCustomeElementsReadonlyFlag(this.domain.customDataCaptureInstView, this.recordIsViewOnly());
                        }
                    }
                    if (!this.domain.woNotificationSet.has(data.workOrder + data.businessUnit + rev) || workOrderHoldStepInfoNeedToDisplay) {
                        this.domain.woNotificationSet.set(data.workOrder + data.businessUnit + rev, true);
                        if (data.forApprStatus) {
                            message += this.getMessageForChangedOperationSteps(data.updatedSteps);
                        }
                        if (!isNullOrEmpty(message)) {
                            this.showSingleWarningMessage(message, MESSAGE_DIALOG_BOX.OK, null, {
                                "isHtmlMessage": workOrderHoldStepInfoNeedToDisplay, "onModalReady": null }).then(() => {
                                this.refreshCurrentData(true);
                            });
                        }
                    }
                } else {
                    let message = this.lang().WO_STEPS_CHANGED_NOTIFICATION_MESSAGE;
                    let rev = this.isNull(data.workOrderRevision) ? "" : data.workOrderRevision;
                    if (!this.domain.woNotificationSet.has(data.workOrder + data.businessUnit + rev)) {
                        this.domain.woNotificationSet.set(data.workOrder + data.businessUnit + rev, true);
                        if (data.domain.stepOrderChangeNotification) {
                            message = message.replace('%wo%', data.workOrder);
                            message = message.replace('%loginid%', data.loginId);
                            message = message.replace('%fname%', data.firstName);
                            message = message.replace('%lname%', data.lastName);

                            let warningPromise: Promise<string> = Promise.resolve(MESSAGE_DIALOG_BOX.OK);
                            if (!this.isCurrentSelectedWorkOrderInProcessOfChangeEvent()) {
                                warningPromise = this.showSingleWarningMessage(message, MESSAGE_DIALOG_BOX.OK);
                            }
                            warningPromise.then(() => {
                                this.refreshCurrentData(true);
                                this.domain.stepOrderChangeNotification = true;
                            });
                        } else {
                            this.refreshCurrentData(true);
                        }
                    }
                }
            } else if (this.currentStateName().includes("/app/shopfloorexecution")) {
                this.processWOAfterNotification(data);
            }
        }
    }

    showSingleWarningMessage(key, modalMode, modalHeader?: string, additionalConfigs?: {isHtmlMessage: boolean, onModalReady: Function}): Promise<string> {
        if (this.domain.singleModalDialogInstance) {
            this.domain.singleModalDialogInstance.dismiss();
        }
        const additionalConfigsForSingleWarning = {
            "onModalReady": (instance) => {
                this.domain.singleModalDialogInstance = instance;
            }
        };
        return this.messageDialogBoxService.show(key, modalMode, modalHeader, lodash.merge(additionalConfigsForSingleWarning, additionalConfigs));
    }

    isNotificationOlderThanWorkOrder(notificationData: any, workOrderObj: any): boolean {
        return notificationData.routingRev && workOrderObj.auditTrailRevision > notificationData.routingRev;
    }

    setCurrentWorkOrderReadOnly(data: any): void {
        this.enableCompletion(false);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        switch (eventType) {
            case "stateChange": {
                const goingToState = transitionInfo.goingToState;
                const goingToStateParams = transitionInfo.goingToStateParams;
                if (!goingToState.startsWith('/app/shopfloorexecution')) {
                    this.domain.clockMode = null;
                    if (!this.domain.sfeClockWarningShownOnStateChange
                        && !(this.sfeEntryStateParams && this.sfeEntryStateParams.fromState == "/app/testinspect/testinspectcreate")
                        && !this.isSfeViewOnlyInMenuItemAccess()) {
                        this.domain.stateChangeGoingState = goingToState;
                        this.domain.stateChangeParam = goingToStateParams;
                        this.domain.sfeClockWarningShownOnStateChange = true;
                        this.takeActionOnClockSelection(true);
                        return false;
                    }
                    if (this.notificationService) {
                        //if leaving shop floor add side bar back in
                        $("#stickySidebar").show();
                        $("#shopFloorUiTop").show();
                        $('#pageContent').removeClass("no-margin");
                        //User going to leave the page, unscubscribe
                        this.notificationService.unsubscribe(this.userData.businessUnit, this);
                    }
                    this.angularDataService.setSelectedWorkOrderData(null);
                    this.angularDataService.setCurrentOperationInfo(null);
                }
                if (!objectIsEmpty( this.domain.currentSelectedBatch())) {
                    this.unlockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk, true);
                    if (this.notificationService) {
                        this.notificationService.unsubscribe(createRecordLockSubscriptionTopic("SNB", this.domain.currentSelectedBatch().sfeBatchRecordsPk, this.userData.businessUnit), this);
                    }
                }
                super.cleanup();
                break;
            }
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout": {
                super.cleanup("unloadHandler");
                if (!objectIsEmpty(this.domain.currentSelectedBatch())) {
                    this.unlockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk, true);
                    this.notificationService.unsubscribe(createRecordLockSubscriptionTopic("SNB", this.domain.currentSelectedBatch().sfeBatchRecordsPk, this.userData.businessUnit), this);
                }
                break;
            }
            default:
                break;
        }
        return true;
    }

    afterSplitterDrag($event) {
        this.sfeOperationQuickDataGrid().getGridInstance().refresh();
        let params: SplitterSettingsDTO = {
            "loginId": this.userData.loginId,
            "moduleId": 'WEB',
            "screenName": 'ShopFloorSplitter',
            "ldata": JSON.stringify({"orientation": "horizontal", "size": $event.sizes[0]})
        }
        this.shopFloorExecutionService.setSplitterSettings(params).subscribe();
    }

    userCanViewPage(formAccess: any): boolean {
        // Only show if user has edit or view access to form, individual controllers should handle edit/viewonly functionality
        return (formAccess && (formAccess.accessType == 'E' || formAccess.accessType == 'V')) ? true : false;
    }

    userCanEditPage(formAccess: any): boolean {
        return (formAccess && formAccess.accessType == 'E') ? true : false;
    }

    initAttachmentBars(): void {
        this.skillLevelResultsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.dataSegmentResultsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.witnessCommentAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.witnessHistCommentAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.domain.operationAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.lowerLevelAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.workOrderAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.woChangeCommentsAttachSettings = this.getReadonlyAttachSettingsG();
        this.mfgChangeCommentsAttachSettings = this.getReadonlyAttachSettingsG();
        this.mfgPlanCommentsAttachSettings = this.getReadonlyAttachSettingsG();

        this.setupAttachBars(this.skillLevelResultsAttachSettings);
        this.setupAttachBars(this.witnessCommentAttachSettings);
        this.setupAttachBars(this.witnessHistCommentAttachSettings);
        this.setupAttachBars(this.workOrderAttachSettings);
        this.setupAttachBars(this.woChangeCommentsAttachSettings);
        this.setupAttachBars(this.mfgChangeCommentsAttachSettings);
        this.setupAttachBars(this.mfgPlanCommentsAttachSettings);
        this.setupAttachBars(this.domain.operationAttachSettings);
        this.setupAttachBars(this.lowerLevelAttachSettings);
        this.initViewOverrideAttach();
    }

    getReadonlyAttachSettingsG() {
        return {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
    }

    setQEValue(item: string) {
        this.QEValue.set(item);
    }

    buildQuickEntry(lang: Map<string, string>): void {
        if (this.domain.QEChoices) {
            this.domain.QEChoices.splice(0, this.domain.QEChoices.length); // clear array
        } else {
            this.domain.QEChoices = [];
        }
        for (let i = 0; i < QEBase.length; i++) {
            let entry: BasicDropdownElement = {
                id: QEBase[i].key,
                name: lang[QEBase[i].display]
            };
            this.domain.QEChoices.push(entry);
        }
    }

    openQEMRU(): void {
        switch (this.domain.QEChoice) {
            case "SN":
                this.mruValues = this.angularDataService.getMRUList("serialNumberMRU");
                break;
            case "PN":
                this.mruValues = this.angularDataService.getMRUList("partNumberMRU");
                break;
            case "LO":
                this.mruValues = this.angularDataService.getMRUList("operationMRU");
                break;
            case "NO":
                this.mruValues = this.angularDataService.getMRUList("operationMRU");
                break;
            case "WO":
                this.mruValues = this.angularDataService.getMRUList("workOrderMRU");
                break;
            case 'PLN':
                this.mruValues = this.angularDataService.getMRUList("planNumberMRU");
                break;
            case 'PLR':
                this.mruValues = this.angularDataService.getMRUList("planRevisionMRU");
                break;
            case 'NWC':
                this.mruValues = this.angularDataService.getMRUList("nextWorkCenterMRU");
                break;
            case 'LWC':
                this.mruValues = this.angularDataService.getMRUList("lastWorkCenterMRU");
                break;
            case 'PJ':
                this.mruValues = this.angularDataService.getMRUList("projectMRU");
                break;
            case 'PLC':
                this.mruValues = this.angularDataService.getMRUList("plannerMRU");
                break;
            default:
                // should never get here.
                this.mruValues = [];
                break;
        }
    }

    selectWorkOrderFind(selectedRows: WorkOrderFindFormListEvent): void {
        if (selectedRows) {
            if (this.domain.workOrderFindFormContext == WORK_ORDER_FIND_FORM_CONTEXT.TRACEABILITY_MULTIPLE_WORK_ORDER) {
                this.handleTraceabilityMultipleWorkOrders(selectedRows);
            } else {
                this.selectWorkOrderFindSingle(selectedRows);
            }
        }
    }

    workCenterFindFormGridClickOK(selectedRows: WorkCenterFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.QEValue.set(selectedRows[0].workCenter); // if not multi-select then selectedRows is a work order object; not an array
            this.addQEMRUEntry(this.QEValue());
        }
    }

    projectFindFormOkClicked(selectedRows: ProjectFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.QEValue.set(selectedRows[0].project); // if not multi-select then selectedRows is a work order object; not an array
            this.addQEMRUEntry(this.QEValue());
        }
    }

    selectWorkOrderFindSingle(selectedRow: WorkOrderFindFormEvent): void {
        this.QEValue.set(selectedRow.workOrder); // if not multi-select then selectedRows is a work order object; not an array
        this.addQEMRUEntry(this.QEValue());
    }

    clearQEValue(): void {
        this.QEValue.set('');
        this.clearScreen();
    }

    selectOperationFind(selectedRow: OperationFindFormEvent): void {
        if (this.operationFindFormSelect() == 'GroupCreationBySelectSerial') {
            this.domain.opCodeForGroup = selectedRow[0].operationCode;
            this.validateOpCodeForGroupManagementCreation(this.domain.opCodeForGroup);
        } else if (this.operationFindFormSelect() == 'TCC') {
            this.tccData.operationCode = selectedRow[0].operationCode;
        } else {
            this.QEValue.set(selectedRow[0].operationCode);
        }
        this.addQEMRUEntry(this.QEValue());
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            this.QEValue.set(selectedRows[0].partNumber);
            this.addQEMRUEntry(this.QEValue());
        }
    }

    openQEFind(): void {
        // TODO
        let findFormParams: any = {};
        switch (this.domain.QEChoice) {
            case "SN":
                //
                break;
            case "PN":
                this.domain.partNumberFindFormComponent.loadComponent().then(element => element.showFindForm());
                break;
            case "LO":
                findFormParams.appliesTo = [ "APPLIES_TO_ROUTING", "APPLIES_TO_IP" ];
                this.operationFindFormSelect.set('LO');
                this.domain.operationFindFormParams = findFormParams;
                this.domain.operationFindFormComponent.loadComponent().then(element => element.showFindForm());
                break;
            case "NO":
                findFormParams.appliesTo = [ "APPLIES_TO_ROUTING", "APPLIES_TO_IP" ];
                this.operationFindFormSelect.set('NO');
                this.domain.operationFindFormParams = findFormParams;
                this.domain.operationFindFormComponent.loadComponent().then(element => element.showFindForm());
                break;
            case "WO":
                this.domain.workOrderFindFormComponent.loadComponent().then(element => element.showFindForm());
                break;
            case "NWC":
                 this.domain.workCenterFindFormComponent.loadComponent().then(component => {
                    component.showFindForm();
                });
                break;
            case "LWC":
                this.domain.workCenterFindFormComponent.loadComponent().then(component => {
                    component.showFindForm();
                });
                break;
            case "PJ":
                this.domain.projectFindFormComponent.loadComponent().then(element => element.showFindForm());
                break;
            default:
                // should never get here.
                break;
        }
    }

    changeQEChoice(): void {
        this.QEValue.set('');
        this.updateQEFindPerm();
        this.openQEMRU();
        this.saveSessionVars();
    }

    getSessionVars(): void {
        let params: UserSettingsRequestDTO = {
            "loginId": this.userData.loginId
        };
        this.domain.sfSessionVarsPromise = firstValueFrom(this.shopFloorExecutionService.getSFSessionVars(params)).then(data => {
            this.domain.QEChoice = 'WO';
            if (data.message) {
                this.showWarningMessageOk(data.message);
            } else if (data.ldata) {
                let userPref = JSON.parse(data.ldata);
                if (userPref && typeof userPref === 'object') {
                    if (userPref.QEChoice && userPref.QEChoice != "NO_COND") {
                        this.domain.QEChoice = userPref.QEChoice;
                    }
                    if (userPref.queryType) {
                        this.domain.setQueryType(userPref.queryType);
                    }
                }
            }
            this.updateQEFindPerm();
            this.openQEMRU();
        });
    }

    updateQEFindPerm(): void {
        switch (this.domain.QEChoice) {
            case "SN":
                this.allowQEFind.set(false);
                break;
            case "PN":
                if (this.allowQEPartFind()) {
                    this.allowQEFind.set(true);
                } else {
                    this.allowQEFind.set(false);
                }
                break;
            case "LO":
                this.allowQEFind.set(true);
                break;
            case "NO":
                this.allowQEFind.set(true);
                break;
            case "WO":
                this.allowQEFind.set(true);
                break;
            case "NWC":
                this.allowQEFind.set(true);
                break;
            case "LWC":
                this.allowQEFind.set(true);
                break;
            case "PJ":
                this.allowQEFind.set(true);
                break;
            default:
                this.allowQEFind.set(false);
                break;
        }
    }

    //get SFE PwAdmin Data
    getPwadmin(): Promise<void> {
        if (objectIsEmpty(this.domain.sfePwAdmin)) {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.shopFloorExecutionService.getSFEPwAdmin(params))
                .then(data => {
                    if (data.message) {
                        this.showWarningMessageOk(data.message);
                    } else {
                        this.domain.setSfePwadmin(data.sfePwAdmin);
                        this.sfePwadmin = data.sfePwAdmin;
                        if (this.sfePwadmin && this.sfePwadmin.shopFloorManufacturing == "T") {
                            this.completionsVisible.set(true);
                        }
                    }
                });
        } else {
            this.sfePwadmin = this.domain.sfePwAdmin;
            if (this.sfePwadmin && this.sfePwadmin.shopFloorManufacturing == "T") {
                this.completionsVisible.set(true);
            }
            return Promise.resolve();
        }
    }

    refreshCurrentData(fromNotification: boolean = false): Promise<void> {
        let promise = this.setSelectedWorkOrderData(this.domain.selectedWorkOrderData, false, fromNotification);
        this.domain.refreshData = false;
        return promise;
    }

    //get SnSetup Data
    getSnSetup() {
        if (objectIsEmpty(this.domain.snSetup)) {
            return this.shopFloorExecutionService.getSnSetup()
                .subscribe(data => {
                    if (data.message) {
                        this.showWarningMessageOk(data.message);
                    } else {
                        this.domain.setSnSetup(data.snSetup);
                        this.snSetup = data.snSetup;
                    }
                });
        } else {
            this.snSetup = this.domain.snSetup;
        }
    }

    //Put in place to check skill level when user navigates to instruction tab or operation tab instead of warning them when they are still on the list tab.
    checkNavigationSkillLevel() {
        if (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord && !this.domain.userHasSkill()) {
            this.performValidationForSelectedRow(this.domain.currentOperationInfo.woOperationStepRecord);
        }
    }

    //Memo text from G_MEMO_TEXT
    loadMemoText(rowData: any) {
        let mtsn = rowData.workOrderNoteMtsn ? rowData.workOrderNoteMtsn : rowData.witnessCommentMtsn ? rowData.witnessCommentMtsn : 0;
        let descriptionMemoReqDto: MemoRequestDTO = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.userData.businessUnit
        };
        this.shopFloorExecutionService.getMemoText(descriptionMemoReqDto)
            .subscribe(data => {
                if (rowData.witnessCommentMtsn > 0) {
                    this.domain.parentScope.witnessHistComments.set(data.text);
                } else {
                    this.domain.parentScope.woNotes.set(isNullOrUndefined(data.text) ? "" : data.text);
                }
            });
    }

    activeClockOn(isEnabled: boolean): void {
        this.domain.parentScope.clockOnActive = isEnabled;
    }

    skillLevelValidationCancel(): void {
        hideModal("#skillLevelModal");
        if (this.opValidateSkillFor == "WITNESS") {
            this.cancelAddWitness();
        }
    }

    cancelClickedFromSkillLevelWarnModal() {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.skillLevelResultAttachmentComponent() ]).then(() => {
            setTimeout(() => {
                if (this.expirationWarningFromMaterialAllocationLoad) {
                    this.okShopDataCollection();
                }
                if (this.materialExpirSupOverrideFlag === true) {
                    this.currentElement.disableStartTime = true;
                }
                if (this.overConsumptionAuthorizationFromTransactionModal() && !this.resumeIssuedQuantity) {
                    this.overConsumptionAuthorizationFromTransactionModal.set(false);
                    let selectedData = this.tcLowerLevelGrid().getGridInstance().getSelectedRowsData();
                    selectedData[0].issuedQuantity = this.oldIssuedQuantity();
                } else if (this.overConsumptionAuthorizationFromTransactionModal() && this.resumeIssuedQuantity) {
                    this.resumeIssuedQuantity(false);
                }
            }, 0);
        });
    }

    cancelClickedFromWarnModal(): void {
        this.materialExpirSupOverrideFlag = false;
        this.overrideInv = false;
        if (this.expirationWarningFromMaterialAllocationLoad) {
            this.okShopDataCollection();
        }
        if (this.currentElement) {
            this.currentElement.disableStartTime = true;
        }
    }

    openMaterialExpirSupervisorOverrideModal(): void {
        this.errorMessageShow.set(false);
        this.supervisorLoginId.set(this.userData.supervisor);
        this.supervisorPassword.set("");
        this.overrideComments.set("");
        this.supervisorAuthenticateSuccess.set(false);
        this.skillLevelResultsAttachSettings.attachmentGrp = 0;
        this.drawRedBorder.set(false);
        this.materialExpirSupOverrideFlag = true;
        if (this.userData.samlUser === true) {
            window.localStorage.setItem('modLinkFrom', 'SFE_MAT_ALLOC');
            window.localStorage.setItem('supervisorLoginId', this.userData.supervisor);
            window.localStorage.setItem('overriddenFor', this.userData.loginId);
            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
            window.localStorage.setItem('validateSuperviseOverride', 'false');
            window.localStorage.setItem('moduleName', 'SFE_MAT_ALLOC_SUPERVISOR_OVERRIDE');
            if (this.tempInventoryGridData) {
                let tempInventoryItemNumber: string = this.tempInventoryGridData.inventoryItemNumber ?  this.tempInventoryGridData.inventoryItemNumber.toString() : "";
                window.localStorage.setItem('inventoryItemNumberSfeMatAlloc', tempInventoryItemNumber);
            }
            window.open("../saml/login", '_blank');
            showModal("#newuserDetectMessage");
        } else {
            showModal("#supervisorOverride");
            $("#loginIdInput").trigger("focus");
            if (!isNullOrEmptyString( this.supervisorLoginId())) {
                $("#loginIdInput").select();
            }
        }
    }

    openSupervisorOverrideModal(): void {
        this.errorMessageShow.set(false);
        this.supervisorLoginId.set(this.userData.supervisor);
        this.supervisorPassword.set("");
        this.overrideComments.set("");
        this.supervisorAuthenticateSuccess.set(false);
        this.skillLevelResultsAttachSettings.attachmentGrp = 0;
        this.drawRedBorder.set(false);
        this.materialExpirSupOverrideFlag = false;
        hideModal("#skillLevelModal");
        if (this.userData.samlUser === true) {
            // To open SAML login window for supervisor authentication SAML User
            window.localStorage.setItem('modLinkFrom', 'SN');
            window.localStorage.setItem('modLinkPk', this.domain.currentOperationInfo.woOperationStepRecord.stepSn.toString());
            window.localStorage.setItem('supervisorLoginId', this.supervisorLoginId());
            window.localStorage.setItem('overriddenFor', this.userData.loginId);
            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
            window.localStorage.setItem('validateSuperviseOverride', 'true');
            window.localStorage.setItem('overConsumptionAuthorizationFromTransactionModal', 'false');
            window.localStorage.setItem('overConsumptionWarningDetail',  null);
            window.localStorage.setItem('moduleName', 'SFE_SUPERVISOR_OVERRIDE');
            window.open("../saml/login", '_blank');
            showModal("#newuserDetectMessage");
        } else {
            showModal("#supervisorOverride");
            $("#loginIdInput").trigger("focus");
            if (!isNullOrEmptyString( this.supervisorLoginId())) {
                $("#loginIdInput").select();
            }
        }
    }

    validateSupervisor(validateSuperviseOverride: boolean): void {
        if (this.supervisorLoginId() && this.supervisorPassword()) {
            let params: SupervisorAuthenticateRequestDTO = {
                "loginId":                   this.supervisorLoginId(),
                "password":                  this.supervisorPassword(),
                "validateSuperviseOverride": validateSuperviseOverride
            };
            this.shopFloorExecutionService.supervisorAuthenticate(params).subscribe(data => {
                if (this.materialExpirSupOverrideFlag === true) {
                    if (data.message == "INVALID_LOGIN_PASS") {
                        this.authenticateWarningMessage.set(this.lang().INVALID_LOGINID_PASSWORD);
                        this.errorMessageShow.set(true);
                    } else if (data.message == "CONTACT_SYSTEM_ADMIN") {
                        this.authenticateWarningMessage.set(this.lang().CONTACT_SYSTEM_ADMIN);
                        this.errorMessageShow.set(true);
                    } else if (data.message == "USER_NOT_AUTH_TO_SKILL_LEVEL_OVERRIDE") {
                        this.authenticateWarningMessage.set(this.lang().INVALID_LOGIN_FOR_OVERRIDE);
                        this.errorMessageShow.set(true);
                    } else if (data.message === "USER_NOT_AUTH_TO_SUPERVISOR_OVERRIDE") {
                        this.authenticateWarningMessage.set(this.lang().USER_NOT_AUTH_TO_SUPERVISOR_OVERRIDE);
                        this.errorMessageShow.set(true);
                    } else if (data.message) {
                        this.authenticateWarningMessage.set(data.message);
                        this.errorMessageShow.set(true);
                    } else {
                        this.errorMessageShow.set(false);
                        this.supervisorAuthenticateSuccess.set(true);
                        this.dataSegmentResultsAttachSettings.isViewOnly = false;
                        this.skillLevelResultsAttachSettings.isViewOnly = false;
                    }
                } else {
                    if (data.message == "INVALID_LOGIN_PASS") {
                        this.authenticateWarningMessage.set(this.lang().INVALID_LOGIN_FOR_OVERRIDE);
                        this.errorMessageShow.set(true);
                    } else if (data.message == "CONTACT_SYSTEM_ADMIN") {
                        this.authenticateWarningMessage.set(this.lang().CONTACT_SYSTEM_ADMIN);
                        this.errorMessageShow.set(true);
                    } else if (data.message) {
                        this.authenticateWarningMessage.set(data.message);
                        this.errorMessageShow.set(true);
                    } else {
                        this.errorMessageShow.set(false);
                        this.supervisorAuthenticateSuccess.set(true);
                        this.dataSegmentResultsAttachSettings.isViewOnly = false;
                        this.skillLevelResultsAttachSettings.isViewOnly = false;
                    }
                }
            });
        } else {
            this.authenticateWarningMessage.set(this.lang().INVALID_LOGIN_PASS);
            this.errorMessageShow.set(true);
            $("#loginIdInput").trigger("focus");
            if (!isNullOrEmptyString( this.supervisorLoginId())) {
                $("#loginIdInput").select();
            }
        }
    }

    performOverride(): void {
        let self = this;
        if (this.overrideComments() && !this.materialExpirSupOverrideFlag) {
            TipAttachmentBarComponent.saveAttachmentBars([ this.skillLevelResultAttachmentComponent() ]).then(() => {
                let params: SkillLevelOverrideDTO = {
                    "modLinkFrom":           "SN",
                    "modLinkPk":             this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
                    "overrideAttachmentGrp": this.skillLevelResultsAttachSettings.attachmentGrp,
                    "whoApproved":           this.supervisorLoginId(),
                    "overriddenFor":         this.userData.loginId,
                    "businessUnit":          this.userData.businessUnit,
                    "comments":              this.overrideComments()
                };
                this.shopFloorExecutionService.saveSkillOverride(params).subscribe(data => {
                    if (data.message) {
                        this.warningMessage.set(this.getVariMessage(data.message));
                        this.showWarningMessageOk(this.warningMessage());
                    } else {
                        if (this.overConsumptionAuthorizationFromTransactionModal()) {
                            hideModal("#transactMaterialModal");
                            hideModal("#supervisorOverride");
                            this.overConsumptionAuthorizationFromTransactionModal.set(false);
                            if (this.resumeIssuedQuantity()) {
                                this.resumeIssuedQuantity(true);
                            } else {
                                this.calculateTransaction(this.issuedQuantityValidation());
                            }
                        } else {
                            this.domain.currentOperationInfo.isOperationEditable = true;
                            this.domain.currentOperationInfo.isOperationReadOnly = false;
                            this.domain.currentOperationInfo.isOperationNotesReadOnly = false;
                            this.domain.currentOperationInfo.isActionItemsReadOnly = false;
                            this.domain.currentOperationInfo.hasBeenOverridden = true;
                            this.domain.currentOperationInfo.overrideComments = self.overrideComments();
                            this.domain.currentOperationInfo.overrideAttachmentGrp = self.skillLevelResultsAttachSettings.attachmentGrp;
                            this.domain.userHasSkill.set(true);
                            this.drawRedBorder.set(false);
                            this.enableDisableSubmenuElementsBasedOnSelectedRow(this.domain.currentOperationInfo.woOperationStepRecord);
                            hideModal("#supervisorOverride");
                            this.warningMessage.set(this.lang().AUTHENTICATION_SUCCESSFUL);
                            this.showWarningMessageOk(this.warningMessage());
                        }
                    }
                });
            });
        } else if (this.overrideComments() && this.materialExpirSupOverrideFlag === true) {
            TipAttachmentBarComponent.saveAttachmentBars([ this.skillLevelResultAttachmentComponent() ]).then(() => {
                this.shopFloorExecutionService.getCurrentDBTime().subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let params: MaterialExpirSupOverrideDTO = {
                            "modLinkFrom":           "SFE_MAT_ALLOC",
                            "overrideAttachmentGrp": this.skillLevelResultsAttachSettings.attachmentGrp,
                            "whoApproved":           this.supervisorLoginId(),
                            "overriddenFor":         this.userData.loginId,
                            "businessUnit":          this.userData.businessUnit,
                            "comments":              this.overrideComments(),
                            "workOrder":             this.domain.selectedWorkOrderData.workOrder,
                            "inventoryItemNumber":   this.tempInventoryGridData.inventoryItemNumber,
                            "dateApproved":          data.currentDate.toString()
                        };
                        this.materialExpirSupOverrides.push(params);
                        if (!this.expirationWarningFromMaterialAllocationLoad) {
                            let lData = JSON.parse(this.currentElementRecord.attributes);
                            if (lData.requireInventoryItems === 'T' && (this.tempInventoryGridData as MaterialAllocationDTO).preReleaseState === 'T') {
                                let warningMessage = this.lang().THE_MATERIAL_ALLOCATED_IS_IN_PRERELEASE_STATE_DO_YOU_WISH_TO_CONTINUE;
                                warningMessage = warningMessage.replace('%1%', '\n\nInventory Item Number: ' + this.tempInventoryGridData.inventoryItemNumber + '\n' +
                                    'Part Number: ' + this.tempInventoryGridData.partNumber + '\n' +
                                    'Inventory Status: ' + this.tempInventoryGridData.inventoryStatus);
                                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                                    .then(response => {
                                        if (response == MESSAGE_DIALOG_BOX.YES) {
                                            this.addMaterialToCustomElement();
                                        }
                                    });
                            } else {
                                this.addMaterialToCustomElement();
                            }
                        }

                        this.drawRedBorder.set(false);
                        this.materialExpirSupOverrideFlag = false;
                        hideModal("#supervisorOverride");
                        this.continueTransaction();
                    }
                });
            });
        } else {
            this.drawRedBorder.set(true);
            hideModal("#supervisorOverride");
            this.warningMessage.set(this.lang().SUPPERVISOR_COMMENT_WARNING);
            this.showWarningMessageOk(this.warningMessage());
        }
    }

    openSerialNumbersModal(): void {
        this.hasDestroyedSerial.set(false);
        if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder) {
            let params: SerialNumberByStepRequestDTO = {
                "workOrder":    this.domain.selectedWorkOrderData.workOrder,
                "businessUnit": this.userData.businessUnit,
                "fetchByStep":   this.checkStepQtyDifferent(),
                "stepOrder":     this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "stepOrderSub":  this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                "operationCode": this.domain.currentOperationInfo.woOperationStepRecord.operationCode
            };
            this.shopFloorExecutionService.getAssignedSerialNumbersForWorkOrder(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage.set(data.message);
                    this.showWarningMessageOk(this.warningMessage());
                } else {
                    showModal("#serialNumbersModal");
                    this.focusElementById("barCodeInputSerialModal");
                    if (data.assignedSerialNumberList) {
                        this.serialNumbersGridData.set(data.assignedSerialNumberList);
                    }
                    this.serialNumbersGridConfig = this.getSerialNumbersGridConfigs();
                    this.refreshDataSource.update(v => v + 1);
                }
            });
        } else {
            showModal("#serialNumbersModal");
            this.focusElementById("barCodeInputSerialModal");
            this.serialNumbersGridData.set([]);
            this.serialNumbersGridConfig = this.getSerialNumbersGridConfigs();
        }
        this.canCreateConfig.set(false);
    }

    // Allow user to click & view current Part Hold details
    viewItemMasterControl(): void {
        this.domain.itemMasterControlFindFormComponent.loadComponent().then(element => {
            element.showFindForm(this.partNumber(), null, true);
        })
    }

    getSerialNumbersGridConfigs(): TipGridConfig<AssignedSerialNumberForWorkOrderDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.serialNumbersGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getSerialNumbersGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onSelectionChanged = (e) => {
            this.canCreateConfig.set(this.canCreateConfiguration(e.selectedRowsData));
            if (e.selectedRowsData.length > 0) {
                this.productIdentReport.labelOption = "S";
                this.productIdentReport.optionDisabled = false;
            } else {
                this.productIdentReport.labelOption = "Q";
                this.productIdentReport.optionDisabled = true;
            }
        };
        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.column.dataField == "serialNum") {
                if (e.data.isScrapped) {
                    e.cellElement.classList.add('tip-red-background');
                    this.hasDestroyedSerial.set(true);
                }
            }
        };
        return gridConfig;
    }

    //Show View Clocked Time model
    getViewTimeData(): void {
        this.viewTimeGridConfig = this.getViewTimeGridConfig();
        if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder) {
            let params = {
                "workOrder":    this.domain.selectedWorkOrderData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.shopFloorExecutionService.getSfeClock(params) //! not In service file
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage.set(data.message);
                        this.showWarningMessageOk(this.warningMessage());
                    } else {
                        showModal("#viewClockedTime");
                        this.focusElementById("barCodeInputViewTimeModal");
                        if (data.sfeClockList) {
                            this.originalViewTimeGridData = data.sfeClockList;
                        } else {
                            this.originalViewTimeGridData = [];
                        }
                        this.viewTimeGridData = lodash.cloneDeep(this.originalViewTimeGridData);
                        if (this.domain.showCurrentStepOrderOnlySelected) {
                            this.filterTimeGridData();
                        }
                        this.refreshDataSource.update(v => v + 1);

                        let dataGrid = this.viewTimeDataGrid().getGridInstance();
                        setTimeout(function() {
                            dataGrid.refresh();
                        }, 300);
                    }
                });
        } else {
            showModal("#viewClockedTime");
            this.focusElementById("barCodeInputViewTimeModal");
            this.viewTimeGridData = [];
        }
    }

    getViewTimeGridConfig(): TipGridConfig<SfeClock> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.viewTimeGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getViewTimeGridColumns(this.lang());
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.viewTimeDataGrid().getGridInstance();
            if (dataGrid) {
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                    let timeClockedRowData = e.component.getSelectedRowsData()[0];
                    if (timeClockedRowData) {
                        this.setViewTimeHeader(timeClockedRowData);
                    } else {
                        this.setViewTimeHeader(this.domain.currentOperationInfo.woOperationStepRecord);
                    }
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                let rowData = e.key;
                this.setViewTimeHeader(rowData);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.setViewTimeHeader(e.selectedRowKeys.length ? e.selectedRowKeys[0] : this.domain.currentOperationInfo.woOperationStepRecord);
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.height = 670;
        return gridConfig;
    }

    initiateClockFromGroupManagement(): void {
        this.initiateMultiClock(true);
    }

    initiateClockOff(): void {
        this.domain.clockMode = "off";
        this.takeActionOnClockSelection();
    }

    setViewTimeHeader(data: ShopFloorWorkOrderStep | SfeClock): void {
        if (this.isNull(data)) {
            this.ctWoNumber.set(null);
            this.ctStepOrder.set(null);
            this.ctSubStepOrder.set(null);
            this.ctOperationCode.set(null);
            return;
        }
        this.ctWoNumber.set(data.workOrder);
        this.ctStepOrder.set(data.stepOrder);
        this.ctSubStepOrder.set(data.stepOrderSub);
        this.ctOperationCode.set(data.operationCode);
    }

    focusSpecificTabOfShopDataModal(shopDataOpenedFromGroupManagement): void {
        if (shopDataOpenedFromGroupManagement) {
            $('#mtffresult').trigger('click');
        } else {
            $('#mtffopnote').trigger('click');
        }
    }

    shopData(groupManagementInfo?: OperationStepBatchDTO): void {
        if ( this.domain.customElementsUpdated()) {
            this.showSaveCancelChangesWarningMessage();
            return;
        }
        if (this.shouldPreventCurrentOperationToComplete()) {
            this.showShopDataModal.set(true);
            return;
        }
        // Bug 2505224 Issue #1: Allow Shop Data to open without requiring clock-in
        // The clock-in status should not block access to Shop Data modal
        this.initiateShopData(groupManagementInfo);
    }

    initiateShopData(groupManagementInfo?: OperationStepBatchDTO): void {
        this.domain.shopDataOpenedFromGroupManagement.set(!objectIsEmpty(groupManagementInfo));
        showModal("#shopDataModal");
        document.getElementById("operationNotesTab").click();
        this.domain.shopDataInfo = {};
        if (groupManagementInfo) {
            this.domain.shopDataInfo.stepOrder = groupManagementInfo.stepOrder;
            this.domain.shopDataInfo.stepOrderDesc = groupManagementInfo.stepOrderDesc;
            this.domain.shopDataInfo.stepOrderSub = groupManagementInfo.stepOrderSub;
            this.domain.shopDataInfo.operationCode = groupManagementInfo.operationCode;
            this.domain.shopDataInfo.groupNumber = groupManagementInfo.groupNumber;
        } else {
            this.domain.shopDataInfo.stepOrder = this.domain.currentOperationInfo.woOperationStepRecord?.stepOrder;
            this.domain.shopDataInfo.stepOrderDesc = this.domain.currentOperationInfo.woOperationStepRecord?.stepOrderDesc;
            this.domain.shopDataInfo.stepOrderSub = this.domain.currentOperationInfo.woOperationStepRecord?.stepOrderSub;
            this.domain.shopDataInfo.operationCode = this.domain.currentOperationInfo.woOperationStepRecord?.operationCode;
        }
        setTimeout(() => {
            this.focusSpecificTabOfShopDataModal(this.domain.shopDataOpenedFromGroupManagement());
        }, 1);
        this.showActiveCustomElementValue.set(true);
        this.focusElementById("barCodeInputShopDataModal");
        this.getOperationNotesData();
        this.loadPartNumberRecord(groupManagementInfo);
        this.customCalcNeedToBeSaved = false;
        this.domain.currentSelectedBatchIndex = 0;
        this.isNcWorkFlowResolved = false;
        //Load custom data capture elements
        let promise1: Promise<void> = this.loadCustomElementsAndUiLayout(groupManagementInfo, true);
        let promise2: Promise<number|void> = this.loadSnTransHist(groupManagementInfo);
        let promise3: Promise<void> = this.getWorkOrderSerialNumbers(groupManagementInfo);
        Promise.all([ promise1, promise2, promise3 ]).then(data => {
            this.dataCaptureIndex = this.domain.snTransHistSnList.length - 1;
            if ( this.domain.workOrderSerializable()) {
                this.validateNcWorkFlowHoldStatus(groupManagementInfo, this.domain.workOrderSerialNumbers.map(item => item.serialnum)).then(()=> {
                    this.updateShopDataViewOnlyFlag(false);
                }).catch(()=> {
                    this.updateShopDataViewOnlyFlag(true);
                });
            } else {
                this.updateShopDataViewOnlyFlag(false);
            }
            this.getSavedElementsData(null, groupManagementInfo);
            this.loadPieceLevelDataCaptureGrid(groupManagementInfo);
            if ( this.domain.workOrderSerializable()) {
                this.domain.timeLapseSerializedBatchSelectGridConfig = this.getTimeLapseSerializedBatchSelectGridConfig();
            } else {
                this.domain.timeLapseNonSerializedBatchSelectGridConfig = this.getTimeLapseNonSerializedBatchSelectGridConfig();
            }
            this.focusElementById("barCodeInputShopDataModal");
        });
        this.invItemNumberGridConfig = this.getListInvItemNumberGridConfig();
        this.timeLapseInfoGridDataCollection = this.timeLapseInfoGridDataCollection || {} as Map<TipQaUiElementId, any>;
        this.timeLapseInfoGridConfig = this.getTimeLapseInfoGridConfig();
        this.lowerLevelTransactionTypeList = [];
        this.lowerLevelTransactMaterialGridData.set([]);
        this.domain.isTimeLapseElementInStep = false;
        this.domain.timeLapseElementIndex = null;
        //Load operation notes data
        this.domain.materialExpirViewOverrideGridData = [];
        this.materialExpirViewOverrideGridConfig = this.getMaterialExpirViewOverrideGridConfig(this, this.materialExpirViewOverrideGridContainer);
        this.filterChange();
        this.activateActionItemsTab();
    }

    updateShopDataViewOnlyFlag(viewOnly: boolean = false): void {
        this.isNcWorkFlowResolved = !viewOnly;
        this.recordIsViewOnly.set(viewOnly || this.domain.currentOperationInfo.isOperationReadOnly || this.domain.sfeViewOnly() || this.domain.readonlyOpSteps()
            || this.domain.readonlyGroupOpStep() || !this.doesUserHaveSkill());
        // only allocate / propagate when the value actually changed
        if (this.domain.operationAttachSettings.isViewOnly !== this.recordIsViewOnly()) {
            this.domain.operationAttachSettings = {
                ...this.domain.operationAttachSettings,
                isViewOnly: this.recordIsViewOnly()
            };
        }
        this.lowerLevelAttachSettings.isViewOnly = this.recordIsViewOnly();
        let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(this.domain.selectedGroupManagementWoTabListingRow);
        let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(this.domain.selectedGroupManagementWoTabListingRow);
        for(let i=0; i<this.customDataCaptureView().length; i++)
        {
            if (sfeViewOnly || ((this.recordIsViewOnly() || this.priorStepIncomplete()) && !isStepAlreadyReversedFromComplete)) {
                this.customDataCaptureView()[i].isReadOnly = true;
            } else {
                this.customDataCaptureView()[i].isReadOnly = false;
            }
            this.customDataCaptureView()[i].isReadOnlyOrig = this.customDataCaptureView()[i].isReadOnly;
        }
    }

    applyValue(): void {

        if (this.traceableItemSelected()) {
            this.actuallyApplyValue();
        }
    }

    applyValueforInvItemNumber(){
                let params: TCMInventoryFindFormQueryRequestDTO = {
                    "inventoryItemNumber": this.valueSelected()
                };
                this.shopFloorExecutionService.findInventoryItemNumberList(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let inventoryList: TCMInventoryListFindFormRecordDTO[] = data.inventoryList ? data.inventoryList : [];
                        if (inventoryList.length > 0) {
                            let pnList: string[] = inventoryList.map(item => item.partNumber);
                            let lotCodeList: string[] = inventoryList.map(item => item.lotCode);
                            let dataGrid = this.tcLowerLevelGrid().getGridInstance();
                            let rows = dataGrid.getSelectedRowsData();
                            for (let row of rows) {
                                if (pnList.indexOf(row.llPartNumber) == -1) {
                                    this.messageDialogBoxService.show(this.getVariMessage('PN_ON_IIN_NOT_MATCH_SELECTED'), MESSAGE_DIALOG_BOX.OK);
                                    return;
                                }
                            }
                            let found = false;
                            for (let row of rows) {
                                if (isNullOrEmpty(row.lotCode)|| lotCodeList.indexOf(row.lotCode) != -1) {
                                    found = true;
                                    break;
                                }
                            }
                            if (!found) {
                                this.messageDialogBoxService.show(this.getVariMessage('LOT_CODE_ON_IIN_NOT_MATCH_SELECTED'), MESSAGE_DIALOG_BOX.OK);
                                return;
                            }
                            this.applyInventoryItemNumber(inventoryList[0]);
                        } else {
                            this.messageDialogBoxService.show(this.getVariMessage('CANNOT_FIND_IIN'), MESSAGE_DIALOG_BOX.OK);
                        }
                    }
                });
    }

    async actuallyApplyValue(): Promise<void> {
        const choice = await this.showMessageBox('ABOUT_TO_APPLY_TRACEABLE_ELEMENT_VALUE_TO_ALL_SELECTED', MESSAGE_DIALOG_BOX.YESNO);
        if (choice != MESSAGE_DIALOG_BOX.YES) {
            return;
        }

        if (this.traceableItemSelected() == 'inventoryItemNumber') {
            this.applyValueforInvItemNumber();
            return;
        }

        let dataGrid = this.tcLowerLevelGrid().getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        const rowsCopy = lodash.cloneDeep(rows);
        for (let row of rows) {
            if (this.traceableItemSelected()== 'lotCode') {
                row.validateLotCode = true;
            } else if (this.traceableItemSelected() == 'heatCode') {
                row.validateHeatCode = true;
            } else if (this.traceableItemSelected() == 'dateCode') {
                row.validateDateCode = true;
            } else if (this.traceableItemSelected() == 'traceCode') {
                row.validateTraceCode = true;
            }
            row[this.traceableItemSelected()] = this.valueSelected();
            row.isModified = true;
        }

        const shouldContinue = await this.tcDetailService.validateChanges(this);
        if (!shouldContinue) {
            rows.forEach((row, i) =>  copyProperties(rowsCopy[i], row));
        } else {
            this.isTcLowerUpdated.set(true);
        }

        rows.forEach(row => {
            row.validateHeatCode = false;
            row.validateDateCode = false;
            row.validateTraceCode = false;
            row.validateLotCode = false;
        });
    }

    applyInventoryItemNumber(inventoryItem: TCMInventoryListFindFormRecordDTO, fromTransact?: boolean): void {
        for (let row of this.tcLowerLevelGrid().getGridInstance().getSelectedRowsData()) {
            this.handleLotCodeChange(row, fromTransact ? row.lotCode : inventoryItem.lotCode);
            row.lotCode = fromTransact ? row.lotCode : inventoryItem.lotCode;
            row.inventoryItemNumber = inventoryItem.inventoryItemNumber;
            row.container = inventoryItem.container;
            row.shelfLifeExpiration = inventoryItem.shelfLifeExpirationDate;
            row.shelfLifeWipExpiration = inventoryItem.shelfLifeWipExpirationDate;
            row.isModified = true;
            this.isTcLowerUpdated.set(true);
        }
    }

    applyTraceability(selectedRow) {
        // for (let row of this.tcLowerLevelDataGrid.getGridInstance().getSelectedRowsData()) {
        //     // row.inventoryItemNumber = selectedRow.inventoryItemNumber;
        //     row.lotCode = selectedRow.lotNumber;
        //     // row.container = selectedRow.container;
        //     // row.shelfLifeExpirationDate = selectedRow.shelfLifeExpirationDate;
        //     // row.shelfLifeWipExpirationDate = selectedRow.shelfLifeWipExpirationDate;
        //     row.isModified = true;
        //     this.traceabilityEdited = true;
        // }
    }

    loadPieceLevelDataCaptureGrid(groupManagementInfo?: OperationStepBatchDTO): void {
        this.pieceLevelElementsGridCanEdit.set(!this.recordIsViewOnly());
        this.showPieceDataHistory.set(false);
        this.pieceLevelElementsConfigGenericName = 'pieceLevelDataCapture' + (!objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationCode : this.domain.currentOperationInfo.woOperationStepRecord.operationCode);
        this.pieceLevelGridFirstRender = true;
        this.pieceLevelElementsGridConfig = this.getPieceLevelElementsGridConfig(this);
        if (this.pieceLevelDataCaptureDataGrid) {
            let dataGrid = this.pieceLevelDataCaptureDataGrid.getGridInstance();
            if (dataGrid) {
                dataGrid.refresh();
            }
        }
    }

    getSavedPieceLevelData(): void {
        this.pieceLevelGridDataChanged = true;
        this.getSavedElementsData();
    }

    showPieceLevelDataHistory(): void {
        this.pieceLevelGridDataChanged = true;
        this.showPieceDataHistory.set(true);
        this.getPieceLevelHistoryData();
    }

    getPieceLevelElementList(): number[] {
        let elementIdList: number[] = [];
        if ( this.pieceLevelDataCaptureView()) {
            for (let key in this.pieceLevelDataCaptureView()) {
                if (this.pieceLevelDataCaptureView()[key] && this.pieceLevelDataCaptureView()[key].elementId) {
                    elementIdList.push(this.pieceLevelDataCaptureView()[key].elementId);
                }
            }
        }
        return elementIdList;
    }

    getPieceLevelHistoryData() {
        let elementIdList: number[] = this.getPieceLevelElementList();
        return this.getMinStepSn(null).then(minStepSn => {
            if (minStepSn) {
                return this.getSavedCustomDataForAllRevision(minStepSn, elementIdList);
            }
        });
    }

    getSavedCustomDataForAllRevision(stepSn: number, elementIdList: number[]) {
        if (stepSn) {
            let params: CustomElementGetSaveDataRequestDTO = {
                "elementId":    elementIdList,
                "moduleSn":     stepSn,
                "businessUnit": this.userData.businessUnit
            };
            return this.shopFloorExecutionService.getSavedCustomDataForAllRevision(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    if (data.customElementsData) {
                        this.updatePieceLevelHistoryElementsData(data.customElementsData, this.domain.currentSelectedBatch());
                    }
                }
            });
        }
    }

    updatePieceLevelHistoryElementsData (dataFromDb: SnCustomData[], batchRecord: SfeBatchRecords): void {
        this.pieceLevelElementsGridData.set([]);
        let batchNumber: string = null;
        if (!objectIsEmpty(batchRecord)) {
            batchNumber = batchRecord.batchNumber;
        }
        let pieceDataForCurrentBatch: SnCustomData[] = dataFromDb.filter(item => item.batchNumber == batchNumber);
        let maxRevision = Math.max.apply(Math, pieceDataForCurrentBatch.map(item => item.revision));
        let qty = this.domain.currentSelectedBatch() ? this.domain.currentSelectedBatch().quantity : this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty;
        for (let revision = maxRevision; revision >= 1; revision--) {
            let savedData = pieceDataForCurrentBatch.filter(row => row.revision === revision);
            this.updatePieceLevelDataRowsBySavedData(savedData, revision);
        }
        for (let pieceCustomDataIndex = 0; pieceCustomDataIndex < this.pieceLevelDataCaptureView().length; pieceCustomDataIndex++) {
            for (let pieceGridIndex = 0; pieceGridIndex < this.pieceLevelElementsGridData().length; pieceGridIndex++) {
                if (this.pieceLevelDataCaptureView()[pieceCustomDataIndex].dataCaptureLevel == 'P') {
                    this.pieceLevelElementsGridData()[pieceGridIndex][this.pieceLevelDataCaptureView()[pieceCustomDataIndex].elementId] = null;
                }
            }
        }
        this.elementMap = new Map<number, SfeTipQaUiElement>();
        this.pieceLevelDataCaptureView().forEach((element) => {
            this.elementMap.set(element.elementId, element);
        });
        for (let pieceGridIndex = 0; pieceGridIndex < this.pieceLevelElementsGridData().length; pieceGridIndex++) {
            for (let pieceDataIndex: number = 0; pieceDataIndex < dataFromDb.length; pieceDataIndex++) {
                if (this.pieceLevelElementsGridData()[pieceGridIndex].hasOwnProperty(dataFromDb[pieceDataIndex].elementId) && this.pieceLevelElementsGridData()[pieceGridIndex].serialNum == dataFromDb[pieceDataIndex].serialNum
                    && dataFromDb[pieceDataIndex].batchNumber == batchNumber  && dataFromDb[pieceDataIndex].revision == this.pieceLevelElementsGridData()[pieceGridIndex].revision
                    && this.pieceLevelElementsGridData()[pieceGridIndex].pieceSequence == dataFromDb[pieceDataIndex].pieceSequence) {
                    this.pieceLevelElementsGridData()[pieceGridIndex].whoModified = dataFromDb[pieceDataIndex].whoModified;
                    this.pieceLevelElementsGridData()[pieceGridIndex].dateModified = dataFromDb[pieceDataIndex].dateModified;
                    switch (this.elementMap.get(dataFromDb[pieceDataIndex].elementId).elementType) {
                        case 'input':
                        case 'dropdown': {
                            this.pieceLevelElementsGridData()[pieceGridIndex][dataFromDb[pieceDataIndex].elementId] = dataFromDb[pieceDataIndex].textValue;
                            break;
                        }
                        case 'checkbox': {
                            if (dataFromDb[pieceDataIndex].textValue == 'T') {
                                this.pieceLevelElementsGridData()[pieceGridIndex][dataFromDb[pieceDataIndex].elementId] = true;
                            } else {
                                this.pieceLevelElementsGridData()[pieceGridIndex][dataFromDb[pieceDataIndex].elementId] = false;
                            }
                            break;
                        }
                        case 'number': {
                            this.pieceLevelElementsGridData()[pieceGridIndex][dataFromDb[pieceDataIndex].elementId] = dataFromDb[pieceDataIndex].numberValue;
                            break;
                        }
                        case 'date':
                        case 'datetime': {
                            this.pieceLevelElementsGridData()[pieceGridIndex][dataFromDb[pieceDataIndex].elementId] = frmtDateToDate(dataFromDb[pieceDataIndex].dateValue);
                            break;
                        }
                        default: {
                            break;
                        }
                    }
                }
            }
        }
        if (dataFromDb && dataFromDb.length > 0) {
            for (let pieceDataIndex: number = 0; pieceDataIndex < dataFromDb.length; pieceDataIndex++) {
                for (let pieceGridIndex = 0; pieceGridIndex < this.pieceLevelElementsGridData().length; pieceGridIndex++) {
                    if (this.pieceLevelElementsGridData()[pieceGridIndex].serialNum == dataFromDb[pieceDataIndex].serialNum
                        && dataFromDb[pieceDataIndex].batchNumber == batchNumber
                        && this.pieceLevelElementsGridData()[pieceGridIndex].revision == dataFromDb[pieceDataIndex].revision
                        && this.pieceLevelElementsGridData()[pieceGridIndex].pieceSequence == dataFromDb[pieceDataIndex].pieceSequence) { //Do this only for operation level elements
                        this.pieceLevelElementsGridData()[pieceGridIndex].dataField = dataFromDb[pieceDataIndex].elementId;
                    }
                }
            }
        }
    }

    showCurrentPieceLevelData(): void {
        this.pieceLevelGridDataChanged = true;
        this.showPieceDataHistory.set(false);
        this.getSavedElementsData();
    }

    getMaterialExpirViewOverrideList(element: SfeTipQaUiElement) {
        this.domain.materialExpirViewOverrideGridData = [];
        this.domain.viewOverrideAttachSettings.attachmentGrp = 0;
        let params: MaterialExpirSupOverrideRequestDTO = {
            "modLinkFrom":  "SFE_MAT_ALLOC",
            "matAllocSnsn": this.elementIdSn,
            "businessUnit": this.userData.businessUnit
        };
        this.shopFloorExecutionService.getMaterialExpirViewOverrideList(params).subscribe(res => {
            if (res.message) {
                this.messageDialogBoxService.show(res.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.materialExpirViewOverrideGridData = res.materialExpirSupOverrideList ? res.materialExpirSupOverrideList : [];
                if (this.materialExpirSupOverrides.length > 0) {
                    for (let i = 0; i < this.customElementMaterialAllocation.get(element.id).length; i++) {
                        let overrideInfo = this.materialExpirSupOverrides.find(obj => {
                            return obj.inventoryItemNumber === this.customElementMaterialAllocation.get(element.id)[i].inventoryItemNumber;
                        });
                        this.domain.materialExpirViewOverrideGridData.push(overrideInfo);
                    }
                }
                showModal('#materialExpirViewOverrideModal');
                this.refreshDataSource.update(v => v + 1);
            }
        });
    }

    addNewPieceData(): void {
        let maxSequenceList: number[] = [];
        if (this.maxSequence() == null) {
            for (let i = 0 ; i < this.customElementsDataFromDb.length; i++) {
                if (this.customElementsDataFromDb[i].serialNum == this.currentSelectedPieceRecord.serialNum && this.customElementsDataFromDb[i].pieceSequence != null) {
                    maxSequenceList.push(this.customElementsDataFromDb[i].pieceSequence);
                }
            }
            if (maxSequenceList.length > 0) {
                this.maxSequence.set(Math.max(...maxSequenceList));
            }
        }
        this.maxSequence.set((this.maxSequence() != null) ? this.maxSequence() + 1 : 1);
        // Server will generate new pieceSequence, This pieceSequence is only for refrence
        const newPieceDataRow = {
            "serialNum":         this.currentSelectedPieceRecord.serialNum,
            "pieceSequence":     this.maxSequence(),
            "isNewPieceDataRow": true,
        };

        let dataGrid = this.pieceLevelDataCaptureDataGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        let rowIndex = this.pieceLevelElementsGridData().indexOf(this.currentSelectedPieceRecord);
        this.pieceLevelElementsGridData.update(arr => {
            arr.splice(rowIndex + 1, 0, newPieceDataRow);
            return arr;
        });
        this.refreshMapSource();
        this.currentSelectedPieceRecord = newPieceDataRow;
        this.changeSelectedRow();
        this.isCustomElementEdited.set(true);
    }

    changeSelectedRow(): void {
        let dataGrid = this.pieceLevelDataCaptureDataGrid.getGridInstance();
        dataGrid.selectRows(this.currentSelectedPieceRecord, false);
        if (this.currentSelectedPieceRecord && this.currentSelectedPieceRecord.pieceSequence != null) {
            this.disableDeletePieceRow.set(false);
        } else {
            this.disableDeletePieceRow.set(true);
        }
    }

    refreshMapSource(): void {
        this.mapSource = new DataSource({
            "store":    this.pieceLevelElementsGridData().slice(),
            "paginate": false
        });
    }

    openDeletePieceDataModal(): void {
        let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deactivateCurrentSelectEdPieceLevelData();
                }
            });
    }

    deactivateCurrentSelectEdPieceLevelData(): void {
        let selectedPieceDataToDeactivate: any[] = [];
        selectedPieceDataToDeactivate.push(this.currentSelectedPieceRecord);
        this.deactivatePieceLevelData(selectedPieceDataToDeactivate);
    }

    deactivatePieceLevelData(selectedPieceDataToDeactivated: any[]): void {
        let elementIdList: number[] = [];
        if ( this.pieceLevelDataCaptureView()) {
            for (let key in this.pieceLevelDataCaptureView()) {
                if (this.pieceLevelDataCaptureView()[key] && this.pieceLevelDataCaptureView()[key].elementId) {
                    elementIdList.push(this.pieceLevelDataCaptureView()[key].elementId);
                }
            }
        }
        if (elementIdList != null) {
            let params: DeletePieceDataRequestDTO = {
                "customElementsData": selectedPieceDataToDeactivated,
                "batchNumber":        this.domain.currentSelectedBatch().batchNumber,
                "moduleSn":           this.domain.currentSelectedBatch().snsn,
                "moduleFk":           this.domain.currentOperationInfo.operation.goperationPk,
                "moduleRev":          this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                "elementId":          elementIdList,
                "businessUnit":       this.userData.businessUnit,
                "screenName":         "shopData"
            };

            this.shopFloorExecutionService.deletePieceData(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    if (this.pieceLevelDataToDelete &&  this.pieceLevelDataToDelete.length > 0) {
                        this.pieceLevelDataToDelete = []; //serial number is scrapped.
                        return;
                    }
                    let dataGrid = this.pieceLevelDataCaptureDataGrid.getGridInstance();
                    let rowIndex: number = this.pieceLevelElementsGridData().indexOf(this.currentSelectedPieceRecord);
                    this.pieceLevelElementsGridData.update(arr => {
                        arr.splice(rowIndex, 1);
                        return arr;
                    });
                    this.refreshMapSource();
                    this.currentSelectedPieceRecord = (this.pieceLevelElementsGridData().length > 0 ? this.pieceLevelElementsGridData()[0] : null);
                    this.changeSelectedRow();
                }
            });
        }
    }

    prevRecordDataCapture(groupManagementInfo?: OperationStepBatchDTO, isFromSfeInstruction: boolean = false): void {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex > 0) {
            this.domain.currentSelectedBatchIndex -= 1;
            this.setRecordDataCapture(groupManagementInfo, isFromSfeInstruction);
        }
    }

    nextRecordDataCapture(groupManagementInfo?: OperationStepBatchDTO, isFromSfeInstruction: boolean = false): void {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex < (this.domain.batchList.length - 1)) {
            this.domain.currentSelectedBatchIndex += 1;
            this.setRecordDataCapture(groupManagementInfo, isFromSfeInstruction);
        }
    }

    firstRecordDataCapture(groupManagementInfo?: OperationStepBatchDTO, isFromSfeInstruction: boolean = false): void {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex > 0 && !this.domain.isNewBatch) {
            this.domain.currentSelectedBatchIndex = 0;
            this.setRecordDataCapture(groupManagementInfo, isFromSfeInstruction);
        }
    }

    lastRecordDataCapture(groupManagementInfo?: OperationStepBatchDTO, isFromSfeInstruction: boolean = false): void {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex < (this.domain.batchList.length - 1) && !this.domain.isNewBatch) {
            this.domain.currentSelectedBatchIndex = this.domain.batchList.length - 1;
            this.setRecordDataCapture(groupManagementInfo, isFromSfeInstruction);
        }
    }

    setRecordDataCapture(groupManagementInfo?: OperationStepBatchDTO, isFromSfeInstruction: boolean = false): void {
        TipAttachmentBarComponent.saveAttachmentBars([ this.skillLevelResultAttachmentComponent() ]).then(() => {
            setTimeout(() => {
                this.domain.currentSelectedBatch.set(lodash.cloneDeep(this.domain.batchList[this.domain.currentSelectedBatchIndex]));
                this.checkBatchRecordLockStatus(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then(data => {
                    if (!objectIsEmpty(data)) {
                        if (data.message) {
                            this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                        } else if (data.isLocked && this.domain.batchLockedByOther()) {
                            this.messageDialogBoxService.show(this.domain.batchRecordLockStatusMessage, MESSAGE_DIALOG_BOX.OK);
                        } else if (this.notificationService) {
                            this.notificationService.subscribe(createRecordLockSubscriptionTopic("SNB", this.domain.currentSelectedBatch().sfeBatchRecordsPk, this.userData.businessUnit), this);
                        }
                    }

                    let sfeViewOnly: boolean = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);

                    this.recordIsViewOnly.set(((this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps() || this.domain.readonlyGroupOpStep()) && !groupManagementInfo)
                        || this.domain.currentSelectedBatch().status == 'C' || sfeViewOnly || this.domain.batchLockedByOther() || !this.doesUserHaveSkill());

                    let promise1: Promise<void>;
                    if (!objectIsEmpty(groupManagementInfo)) {
                        promise1 = this.loadCustomElements(groupManagementInfo, this.domain.customElementDtoList[this.domain.groupManagementWoTabListingSelectedIdx][0]); // TODO Migration: taking 0th value to avoid error
                    } else if (!isFromSfeInstruction) {
                        promise1 = this.loadCustomElements();
                    }

                    this.setCurrentBatchSerialNumbers();
                    this.pieceLevelElementsGridCanEdit.set(!this.recordIsViewOnly());
                    if (isFromSfeInstruction) {
                        this.domain.dispatchEvent('BATCH_NUMBER_UPDATE');
                    } else {
                        Promise.all([ promise1 ]).then(data1 => {
                            this.showPieceDataHistory.set(false);
                            this.updateView(this.customElementsDataFromDb, null, this.domain.currentSelectedBatch(), false, groupManagementInfo);
                            if (this.customElementsDataFromDb) {
                                this.updatePieceLevelElementsData(this.customElementsDataFromDb, this.domain.currentSelectedBatch());
                            }
                            this.loadSfeUILayout(groupManagementInfo);
                            this.domain.dispatchEvent('BATCH_NUMBER_UPDATE');
                        });
                    }
                });
            }, 0);
        });
    }

    fullScreenModal() {
        if ($('#pageContent').hasClass("no-margin")) {
            $("#stickySidebar").show();
            $("#shopFloorUiTop").show();
            $('#pageContent').removeClass("no-margin");
            if (!this.currentStateName().includes("/app/shopfloorexecution/sfelist") && !this.currentStateName().includes("/app/shopfloorexecution/sfeoperations")) {
                this.showFirstPane();
            }
        } else {
            $("#stickySidebar").hide();
            $("#shopFloorUiTop").hide();
            $('#pageContent').addClass("no-margin");
            this.hideFirstPane();
        }
    }

    addTool(): void { //Validate entered Tool Number and save.
        if (this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated) {
            this.toolNumEntry.toolNum = lodash.toUpper(this.toolNumEntry.toolNum);
            if (!this.priorStepOrdersIncomplete()) {
                this.validateAndSaveToolNumberEntry();
            }
        }
    }

    validateAndSaveToolNumberEntry(): void {
        //Check for duplicate entry for this operation.
        this.toolNumEntry.toolBeingValidated = true;
        this.validateToolNumber(this.toolNumEntry.toolNum, this.shopToolsGridData(), this.snSetup.gageValidate, true).then(validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            $('#txtToolNumber').focus();
            this.focusId = "txtToolNumber";
            if (!validation.validated) {
                this.toolNumEntry.toolBeingValidated = false;
                let str = this.getVariMessage(validation.message);
                this.warningMessage.set(str.replace("%1%", this.lang().TOOL_NUMBER));
                if (validation.askToContinue) {
                    this.messageDialogBoxService.show(this.warningMessage(), MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                this.saveToolNumEntered(this.toolNumEntry, this.shopToolsGridData());
                                this.doFocus();
                            }
                        });
                } else {
                    this.messageDialogBoxService.show(this.warningMessage(), MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.doFocus();
                    })
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                this.saveToolNumEntered(this.toolNumEntry, this.shopToolsGridData());
            }
        });
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            super.doFocus('#' + this.focusId);
            this.focusId = "";
        }
    }

    saveToolNumEntered(toolNumEntry: ToolNumberEntryType, shopToolsGridData: SFEToolUsageDTO[]): Promise<void> {
        if (!this.validateLessSerialNumerOnWorkOrder()) {
            return;
        }
        //add tool to grid.
        let newTool: SFEToolUsageDTO = {
            "moduleSn":        this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
            "module":          "SFE",
            "toolNum":         toolNumEntry.toolNum,
            "loginid":         this.userData.loginId,
            "dateUsed":        null,
            "businessUnit":     this.domain.currentOperationInfo?.operation?.businessUnit || this.userData.businessUnit,
            "userBusinessUnit": this.userData.businessUnit,
            "partNumber":       this.domain.selectedWorkOrderData.partNumber,
            "workOrder":       this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
            "operation":       this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "stepOrder":       this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "stepOrderSub":    this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "gtMasterUsagePk": 0
        };
        //Save to database
        return firstValueFrom(this.shopFloorExecutionService.saveSFEAssetUsageTool(newTool)).then(result => {
            if (result.message) {
                this.messageDialogBoxService.show(this.getVariMessage(result.message), MESSAGE_DIALOG_BOX.OK);
            } else if (result.sfeToolUsageDTO) {
                this.loadAssetUsageData(false);
            }
        }).then(() => {
            this.toolNumEntry.toolBeingValidated = false;
            $('#txtToolNumber').focus();
            this.toolNumEntry.toolNum = ""; //clear tool entered so the user can scan another tool.
            this.toolNumEntry.toolNumDesc = "";
            this.startOperationIfNotStarted();
        });
    }

    deleteTool(): void {
        let dataGrid = this.shopToolDataGrid().getGridInstance();
        let rows = dataGrid.getSelectedRowKeys();
        let toolRow: SFEToolUsageDTO = rows[0];
        if (toolRow) {
            this.deleteToolData(toolRow.toolNum, this.shopToolsGridData());
        }
    }

    deleteToolData(toolNum: string, shopToolsGridData: SFEToolUsageDTO[]): void {
        if (!this.validateLessSerialNumerOnWorkOrder()) {
            return;
        }
        let index = -1;
        for (let i = 0; (i < shopToolsGridData.length) && (index == -1); i++) {
            if (shopToolsGridData[i].toolNum === toolNum) {
                index = i;
            }
        }
        if (index > -1) {
            let params: SFEToolUsageDTO = {
                "toolNum":      shopToolsGridData[index].toolNum,
                "operation":    this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "stepOrder":    this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "stepOrderSub": this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                "businessUnit": this.domain.currentOperationInfo?.operation?.businessUnit || this.userData.businessUnit,
                "workOrder":    this.domain.currentOperationInfo.woOperationStepRecord.workOrder
            };
            this.shopFloorExecutionService.deleteSFEAssetUsageTool(params).subscribe(result => {
                this.startOperationIfNotStarted();
            }); //Delete from database.
            this.shopToolsGridData.update(list => list.filter((_, i) => i !== index)); //Delete tool from tool storage array.
            this.reqToolSatisfied();
        }
    }
    //! TODO Remove if there is no usage--------------
    clickHideWarning(): void {
        hideModal("#sfeWarningMess");
        this.doFocus();
        if ($('#recordTraceabilityModal').hasClass('in')) {
            this.focusElementById("barCodeInputTraceabilityModal");
        }
        else if ($('#sfeGroupManagement').hasClass('in')) {
            this.focusElementById("barCodeInputGroupManagement");
        }
    }

    clickHideDomainWarning(): void {
        hideModal("#sfeWarningMsgWithDomainMessage");
    }

    clickHideWarningYesNo(): void {
        hideModal("#warningMessYesNo");
        this.toolNumEntry.toolNum = "";
        this.toolNumEntry.toolNumDesc = "";
        this.doFocus();
    }

    modalContinue(): void {
        hideModal("#warningMessYesNo");
        this.modalYesEvent(this.toolNumEntry, this.shopToolsGridData());
        this.modalYesEvent = null;
        this.doFocus();
    }

    //! -----------------------------------

    sideBar(): void {
        if (!this.domain.firstPaneVisible) {
            this.showSideBar();
        } else {
            this.hideSideBar();
        }
    }

    OperationQuickGetGridConfig(): TipGridConfig<ShopFloorWorkOrderStep> {
        let gridConfig =  GridComponent.getGridDefaultConfig(this.domain.sfeOperationQuickGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getOperationQuickGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.height = function() {
            return window.innerHeight / 1.35;
        };
        gridConfig.scrolling = {
            "mode" : 'standard',
            "showScrollbar": 'always',
        }
        gridConfig.keyExpr = 'stepSn';

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            if (this.domain.originalOperationGridData().length > 0) {
                superOnContentReady(e);
                let dataGrid = e.component;
                let selectedRow;
                if (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord) {
                    if (!this.domain.opQuickGridDoNotSelectRow) {
                        selectedRow = this.domain.currentOperationInfo.woOperationStepRecord;
                        dataGrid.selectRows([this.domain.currentOperationInfo.woOperationStepRecord.stepSn], false);
                    } else {
                        this.domain.opQuickGridDoNotSelectRow = false;
                    }
                } else {
                    e.component.selectRowsByIndexes([0]);
                    this.domain.currentOperationInfo.woOperationStepRecord = lodash.cloneDeep(e.component.getSelectedRowsData()[0]);
                }

                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                if (!this.domain.opMapSource) { return; }
                this.domain.opMapSource.filter(filter ? filter : null);
                this.domain.opMapSource.sort(sortOptions ? sortOptions : null);

                this.domain.opGridResults = (this.domain.opMapSource.store() as any)._array.slice();

                if (filter || sortOptions) {
                    this.domain.opMapSource.load()
                        .then((items) => {
                            this.domain.opGridResults = items;
                            this.domain.opResIndex = this.domain.opGridResults.indexOf(selectedRow);
                        });
                }
                this.domain.opResIndex = this.domain.opGridResults.indexOf(selectedRow);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.disableOpStepHeaderButtons(this.domain.originalOperationGridData(), e.selectedRowsData);
            if (!this.domain.customElementsUpdated()) {
                this.createDefferForSingleQuantity().then((customDataCaptureInstView) =>  {
                    this.triggerAutomaticBatchCreationForSingleQtyWO(customDataCaptureInstView, true);
                });
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( this.domain.customElementsUpdated()) {
                    e.component.selectRowsByIndexes([this.domain.opResIndex]);
                    this.showSaveCancelChangesWarningMessage();
                } else if (e.rowType == 'data') {
                    let selectedRow = e.data;
                    this.domain.opResIndex = this.domain.opGridResults.indexOf(selectedRow);
                    this.setCurrentOperation(selectedRow);
                    this.changeSelectedOpRow(selectedRow);
                }
            }
        };

        gridConfig.onRowPrepared = (e) => {
            if (e.rowType == "data") {
                if (this.domain.stepsToColor) {
                    let index = this.domain.stepsToColor.findIndex(row => (row.stepOrder === e.data.stepOrder && row.stepOrderSub === e.data.stepOrderSub));
                    if (index > -1) {
                        $(e.rowElement).addClass('tip-light-red-background');
                    }
                }
                // For newly added operation steps with transferred NCs, only color the operation status cell, not the whole row
                if (e.data.ncFlagCount > 0 && !this.isInStepsToColorGroups(e.data.stepOrder, e.data.stepOrderSub)) {
                    // Only color the operation status cell for newly added steps with NCs
                    $(e.rowElement).find('[aria-describedby*="operationStatus"]').addClass('tip-light-red-background');
                }
                if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.planApprovalStatus != null && this.domain.selectedWorkOrderData.planApprovalStatus != 'APPROVED'
                    && this.domain.selectedWorkOrderData.holdStepOrder == e.data.stepOrder && this.domain.selectedWorkOrderData.holdStepOrderSub == e.data.stepOrderSub) {
                    $(e.rowElement).addClass('tip-yellow-background');
                }
                if (this.domain.stepsToColorGroups) {
                    let index = this.domain.stepsToColorGroups.findIndex(row => (row.stepOrder === e.data.stepOrder && row.stepOrderSub === e.data.stepOrderSub));
                    if (index > -1) {
                        $(e.rowElement).addClass('tip-red-background');
                    }
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if (this.domain.preventOpStepSelectionChangeDueToLinkedNCInProgress) {
                e.event.stopImmediatePropagation();
                let message = this.getVariMessage("PLEASE_COMPLETE_THE_NONCONFORMANCE_PROCESS_BY_HITTING_DONE_BUTTON");
                this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
                return;
            }
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.column.dataField == "operationStatus") {
                if (e.data.ncFlagCount > 0) {
                    e.cellElement.classList.add('tip-red-background');
                } else if (e.data.ncClosedFlagCount > 0) {
                    e.cellElement.classList.add('tip-purple-background');
                } else if (e.data.operationStatus == "W") {
                    if (e.data.launchExternalType == "P") {
                        e.cellElement.classList.add('tip-light-gray-background');
                    } else {
                        e.cellElement.classList.add('tip-light-blue-background');
                    }
                } else if (e.data.operationStatus == "C") {
                    e.cellElement.classList.add('tip-green-background');
                } else if (e.data.operationStatus == "S" && (e.data.openFailchainNcCount > 0)) {
                    e.cellElement.classList.add('tip-orange-background');
                } else if (e.data.operationStatus == "S") {
                    e.cellElement.classList.add('tip-yellow-background');
                }
            }
        };
        gridConfig.stateStoring = this.domain.sfeOperationQuickGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.domain.sfeOperationQuickGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    reqToolSatisfiedValid(toolUsageData: SFEToolUsageDTO[], critRequiredToolsData: OpCritRequiredToolsExtended[], operationCodeList: any): void {
        this.normalizeAllReqAssetValid(critRequiredToolsData);
        if (operationCodeList.length > 0 && toolUsageData.length > 0 && critRequiredToolsData.length > 0) {
            operationCodeList.forEach(item => {
                let filteredToolUsageData = toolUsageData.filter(item2 => {
                    return (item.operationCode === item2.operation)
                        && (item.partNumber === item2.partNumber)
                        && (item.stepOrder === item2.stepOrder)
                        && (item.stepOrderSub === item2.stepOrderSub);
                });
                let filteredCritRequiredToolsData = critRequiredToolsData.filter(item2 => {
                    return (item.operationCode === item2.operationCode) && (item.opcodeRevision === item2.revision) && (item.businessUnit === item2.businessUnit);
                });
                this.compareToolNumAndAssetNumValid(filteredToolUsageData, filteredCritRequiredToolsData);
            });
        }
    }

    cancelDataSegmentOverride(): void {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.dataSegmentResultAttachmentComponent() ]).then(() => {
            setTimeout(() => {
                showModal("#supervisorOverrideForDataSegment");
                this.resetSupervisorModalValues();
                this.resolveSingleStepCompletionPromise(false);
            }, 0);
        });
    }

    performDataSegmentOverride(): void {
        if ( this.overrideComments()) {
            TipAttachmentBarComponent.saveAttachmentBars([ this.dataSegmentResultAttachmentComponent() ]).then(() => {
                let customElement: SfeTipQaUiElement = this.elementToOverride.customElement;
                let batchRecord: SfeBatchRecords = this.elementToOverride.batchRecord;
                let params: DataSegmentOverrideRequestDTO = {
                    "batchPk":               batchRecord.sfeBatchRecordsPk,
                    "overrideAttachmentGrp": this.dataSegmentResultsAttachSettings.attachmentGrp,
                    "whoApproved":           this.supervisorLoginId(),
                    "overriddenFor":         this.userData.loginId,
                    "businessUnit":          this.userData.businessUnit,
                    "comments":              this.overrideComments(),
                    "elementId":             customElement.elementId,
                    "elementRevision":       customElement.revision
                };

                this.shopFloorExecutionService.overrideDataSegment(params)
                    .subscribe(data => {
                        if (data.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.doFocus();
                            })
                        }  else {
                            showModal("#supervisorOverrideForDataSegment");
                            this.resetSupervisorModalValues();
                            this.showNextDataSegmentWarning();
                        }
                    });
            });
        } else {
            this.drawRedBorder.set(true);
        }
    }

    resetSupervisorModalValues(): void {
        this.supervisorLoginId.set(null);
        this.supervisorPassword.set(null);
        this.overrideComments.set(null);
        this.dataSegmentResultsAttachSettings.attachmentGrp = null;
        this.skillLevelResultsAttachSettings.attachmentGrp = null;
        this.supervisorAuthenticateSuccess.set(false);
        this.dataSegmentResultsAttachSettings.isViewOnly = true;
        this.skillLevelResultsAttachSettings.isViewOnly = true;
        this.drawRedBorder.set(false);
    }

    snCompletionRight(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#unassignedSerial option:selected');
        if (this.enableCustomDataCapture() || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
            this.lockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then(data => {
                if (this.domain.lockedBatchPk() == this.domain.currentSelectedBatch().sfeBatchRecordsPk && !this.domain.batchLockedByOther()) {
                    this.domain.isBatchRecordEdited.set(true);
                }
            });
        }
        let serialNumbers: string[] = [];
        for (let i = 0; i < selectedOpts.length; i++) {
            serialNumbers.push(selectedOpts[i].value);
        }
        if (this.validateSnCompletionRight(serialNumbers)) {
            this.manageAssignedUnassignedSerials(this.domain.serialNumbers, this.domain.assignedSerialNumbers, selectedOpts);
        }
    }

    snCompletionRightAll(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#unassignedSerial option:enabled');
        if (this.enableCustomDataCapture() || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
            this.lockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then(data => {
                if (this.domain.lockedBatchPk() == this.domain.currentSelectedBatch().sfeBatchRecordsPk && !this.domain.batchLockedByOther()) {
                    this.domain.isBatchRecordEdited.set(true);
                }
            });
        }
        let serialNumbers: string[] = [];
        for (let i = 0; i < selectedOpts.length; i++) {
            serialNumbers.push(selectedOpts[i].value);
        }
        if (this.validateSnCompletionRight(serialNumbers)) {
            this.manageAssignedUnassignedSerials(this.domain.serialNumbers, this.domain.assignedSerialNumbers, selectedOpts);
        }
    }

    snCompletionLeft(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#assignedSerial option:selected');
        if (this.enableCustomDataCapture() || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
            this.lockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then(data => {
                if (this.domain.lockedBatchPk() == this.domain.currentSelectedBatch().sfeBatchRecordsPk && !this.domain.batchLockedByOther()) {
                    this.domain.isBatchRecordEdited.set(true);
                }
            });
        }
        this.manageAssignedUnassignedSerials(this.domain.assignedSerialNumbers, this.domain.serialNumbers, selectedOpts);
    }

    snCompletionLeftAll(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#assignedSerial option');
        if (this.enableCustomDataCapture() || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
            this.lockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then(data => {
                if (this.domain.lockedBatchPk() == this.domain.currentSelectedBatch().sfeBatchRecordsPk && !this.domain.batchLockedByOther()) {
                    this.domain.isBatchRecordEdited.set(true);
                }
            });
        }
        this.manageAssignedUnassignedSerials(this.domain.assignedSerialNumbers, this.domain.serialNumbers, selectedOpts);
    }

    callAllocateSerialNumbers(): void {
        if (this.domain.isFromPartialComplete) {
            this.domain.isSerializedPartialComplete = true;
            let selectedOpts: JQuery<HTMLOptionElement> = $('#assignedSerial option');
            this.domain.selectedOps = [];
            if (selectedOpts && selectedOpts.length > 0) {
                for (let i = 0; i < selectedOpts.length; i++) {
                    this.domain.selectedOps.push(selectedOpts[i].value);
                }
            }
            this.storeTempSNsForPartialCompleteModal();
            this.allocateSerialNumbers();
        } else {
            this.allocateSerialNumbers();
        }
    }

    allocateSerialNumbers(): void {
        this.domain.isAllocateSerialModalOpenFromAddButton = false;
        this.serialNumClickOk = this.domain.serialNumbersClickOK;
        if (this.domain.selectedGroupManagementWoTabListingRow) {
            this.serialNumClickOk(this.domain.selectedGroupManagementWoTabListingRow);
        } else {
            this.serialNumClickOk();
        }
    }

    allocateSerialNumbersCompletions(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#assignedSerial option');
        let serialNumberList: string[] = [];
        if (selectedOpts && selectedOpts.length > 0) {
            for (let i = 0; i < selectedOpts.length; i++) {
                serialNumberList.push(selectedOpts[i].value);
            }
        }
        if (serialNumberList.length > 0) {
            this.completionQty.set(serialNumberList.length);
            this.completionSerialNumbersValidation(serialNumberList);
        }
    }

    notWitnessedWarnContinue(): void {
        if (this.domain.fromGroupManagement && this.domain.completeGroupRow) {
            this.updateCompletionQuantities(this.domain.tempCompleteWitnessSerials, false, this.domain.completeGroupRow);
        }
        this.updateCompletionQuantities(this.domain.tempCompleteWitnessSerials);
    }

    notWitnesWarnNotContinue(): void {
        if (this.domain.fromGroupManagement && this.domain.completeGroupRow) {
            this.checkForGroupCompletionDeferResolve(this.domain.completeGroupRow, GROUP_MANAGEMENT_VALIDATION.FAILED);
        }
        this.resolveSingleStepCompletionPromise(false);
    }

    inputSerial(): void {
        let found: boolean = false;
        let selectedOpts: JQuery<HTMLOptionElement> = $('#assignedSerial option');
        for (let i = 0; i < selectedOpts.length; i++) {
            if (selectedOpts[i].value == $('#inputAssignedSerial').val()) {
                found = true;
                if (this.validateSnCompletionRight([ selectedOpts[i].value ])) {
                    this.manageAssignedUnassignedSerialsInput(this.domain.assignedSerialNumbers, this.domain.serialNumbers, selectedOpts[i]);
                    $('#inputAssignedSerial').val("");
                }
            }
        }
        if (found == false) {
            selectedOpts = $('#unassignedSerial option');
            for (let i = 0; i < selectedOpts.length; i++) {
                if (selectedOpts[i].value == $('#inputAssignedSerial').val()) {
                    found = true;
                    if (this.validateSnCompletionRight([ selectedOpts[i].value ])) {
                        this.manageAssignedUnassignedSerialsInput(this.domain.serialNumbers, this.domain.assignedSerialNumbers, selectedOpts[i]);
                        $('#inputAssignedSerial').val("");
                    }
                }
            }
        }
    }

    checkUpdatePctCompleteChng(): void {
        if (this.openQty() > 0 && this.updatePctCmplt() == 100) {
            let warnMessage = this.getVariMessage("YOU_HAVE_SET_PCT_COMPLETE_TO_100_DO_YOU_WISH_TO_COMPLETE_REMAINING_OPEN_QTY");
            this.messageDialogBoxService.show(warnMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    if ( this.domain.workOrderSerializable()) {
                        let serialNumbers: any[] = lodash.get(this, 'domain.serialNumbers', []);
                        if (!serialNumbers || !serialNumbers.length) {
                            serialNumbers = lodash.get(this, 'domain.notCompletedSerials', []);
                        }
                        serialNumbers =  serialNumbers.filter(serial => !this.doesSerialHaveScrapStatus(serial));
                        this.selectSerialModalClickOk(null, serialNumbers);
                        this.hideCompletePartialModal();
                    } else {
                        this.completionQty.set(this.openQty());
                    }
                } else {
                    this.updatePctCmplt.set(null);
                }
            });
        }
    }

    clickYes() { //! What'll be the action item?
        // this.warningModalClickYes(); TODO Migration
    }

    serialValidateYesClick(): void {
        //Proceed
        hideModal("#serialValidationYesNoModal");
        if (this.domain.fromGroupManagement && this.domain.completeGroupRow) {
            this.checkForDispositions(this.domain.serialsForExtendCheck, false, this.domain.completeGroupRow);
        } else {
            this.checkForDispositions(this.domain.serialsForExtendCheck);
        }
    }

    serialValidateNoClick(): void {
        if (this.domain.fromGroupManagement && this.domain.completeGroupRow) {
            this.checkForGroupCompletionDeferResolve(this.domain.completeGroupRow, GROUP_MANAGEMENT_VALIDATION.FAILED);
        }
        this.resolveSingleStepCompletionPromise(false);
    }

    notWitnessedQuantityWarnModalClickCancel(): void {
        if (this.domain.fromGroupManagement && this.domain.completeGroupRow) {
            this.checkForGroupCompletionDeferResolve(this.domain.completeGroupRow, GROUP_MANAGEMENT_VALIDATION.FAILED);
        }
        this.resolveSingleStepCompletionPromise(false);
    }

    notWitnessedQuantityWarnModalClickOk(): void {
        if (this.domain.fromGroupManagement && this.domain.completeGroupRow) {
            this.updateCompletionQuantities(null, false, this.domain.completeGroupRow);
        } else {
            this.updateCompletionQuantities();
        }
    }

    areNavigationButtonsHidden(): boolean {
        return this.tipSharedService.stateInfoService.getCurrentState() == "/app/shopfloorexecution/sfelist";
    }

    setDataOnNavigation(data: TipNavigationEvent): void {
        this.setSelectedWorkOrderData(data?.record, true);
    }

    // WO Operation Navigation
    allowPrevOp(): boolean {
        return (this.domain.opResIndex > 0);
    }

    allowNextOp(): boolean {
        return (this.domain.opGridResults && this.domain.opResIndex != -1 && this.domain.opResIndex < (this.domain.opGridResults.length - 1));
    }

    navigateOperations(indexMove: number): void {
        if (this.domain.opGridResults && this.domain.opGridResults.length > 0) {
            let index: number = 0;
            if (indexMove == 0) {
                index = 0;
            } else if (indexMove >= this.domain.opGridResults.length - 1) {
                index = this.domain.opGridResults.length - 1;
            } else {
                index = this.domain.opResIndex + indexMove;
            }
            this.domain.opResIndex = index;
            let rowData = this.domain.opGridResults[this.domain.opResIndex];
            this.setCurrentOperation(rowData);
            this.changeSelectedOpRow(rowData);
        }
    }

    moveToFirstOperation(): void  {
        this.navigateOperations(0);
    }

    movePrevOperation(): void  {
        this.navigateOperations(-1);
    }

    moveNextOperation(): void  {
        this.navigateOperations(1);
    }

    moveToLastOperation(): void  {
        this.navigateOperations(this.domain.opGridResults.length);
    }

    // Legend Modal
    openLegendModal(): void  {
        showModal("#legendModal");
    }

    addWitness(): void {
        this.witnessQuantity.set(0);
        this.witnessLoginId.set("");
        this.witnessCommentAttachSettings.attachmentGrp = 0;
        this.witnessCommentAttachSettings.isViewOnly = true;
        this.witnessComments.set("");
        this.witnessAuthenticated.set(false);
        this.witnessHistCommentAttachSettings.attachmentGrp = 0;
        this.witnessHistCommentAttachSettings.isViewOnly = true;
        this.witnessHistComments.set("");
        this.forceSelectFirstRow.set(true);
        showModal("#witnessModal");
        $("#witnessLoginId").trigger("focus");
        this.witnessHistConfig = this.getWitnessHistConfig();
    }

    disableWitness(): boolean {
        return !this.domain.selectedWorkOrderData ||
            !this.domain.selectedWorkOrderData.workOrder ||
            (this.domain.currentOperationInfo &&
                this.domain.currentOperationInfo.woOperationStepRecord && (
                    this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness == 'N' ||
                    this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness == 'null')) ||
            this.domain.sfeViewOnly();
    }

    checkWitnessLogin(): void {
        if (this.witnessLoginId() == this.userData.loginId) {
            this.messageDialogBoxService.show(this.lang().WITNESS_CANNOT_BE_SAME_USER, MESSAGE_DIALOG_BOX.OK).then( () => {
                this.witnessLoginId.set("");
                this.witnessPassword.set("");
                this.focusId = "witnessLoginId";
                this.doFocus();
            })
        }
    }

    getCurrentOperationInfoOperationValue(value): string {
        let operationValue: string = (this.domain.currentOperationInfo && this.domain.currentOperationInfo.operation &&
            this.domain.currentOperationInfo.operation[value]) ? this.domain.currentOperationInfo.operation[value] : "";

        return operationValue;
    }

    authWitnessLogin(): void {
        this.witnessSerialSet.set(false); //used to determine how witness serial assign is used.
        this.ssoAuth.set(false);
        //TODO sso logic
        if (this.ssoAuth()) {
            //TODO when ssoAuth is done, just add in here
        } else if (isNullOrEmptyString(this.witnessLoginId()) || isNullOrEmptyString(this.witnessPassword())) {
            this.warningMessage.set(this.lang().INVALID_LOGIN_PASS);
            this.focusId = 'witnessLoginId';
            this.messageDialogBoxService.show(this.warningMessage(), MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus();
            })
        } else {
            let approvalGroup = this.getCurrentOperationInfoOperationValue('approvalGroup');
            let params: SupervisorAuthenticateRequestDTO = {
                "loginId":       this.witnessLoginId(),
                "password":      this.witnessPassword(), //TODO encrypt somehow?
                "businessUnit":  this.userData.businessUnit,
                "approvalGroup": approvalGroup,
            };
            this.shopFloorExecutionService.supervisorAuthenticate(params).subscribe(data => {
                if (data.message) {
                    if (data.message == "INVALID_LOGIN_PASS") {
                        this.warningMessage.set(this.lang().INVALID_LOGIN_PASS);
                    } else if (data.message == "CONTACT_SYSTEM_ADMIN") {
                        this.warningMessage.set(this.lang().CONTACT_SYSTEM_ADMIN);
                    } else if (data.message == 'LOGIN_ID_NOT_ASSOCIATED_WITH_AUTHORIZED_APPROVAL_GROUP') {
                        this.warningMessage.set(this.lang().LOGIN_ID_NOT_ASSOCIATED_WITH_AUTHORIZED_APPROVAL_GROUP);
                        this.focusId = 'witnessLoginId';
                    } else if (data.message) {
                        this.warningMessage.set(this.getVariMessage(data.message));
                    }
                    this.focusId = 'witnessLoginId';
                    this.messageDialogBoxService.show(this.warningMessage(), MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.doFocus();
                    })
                } else {
                    this.witnessAuthenticated.set(true);
                    this.witnessCommentAttachSettings.isViewOnly = false;
                    this.getWitnessTransQuantity();
                    this.doExtendChecks = false;
                    this.loadSnWitnessedList();
                }
            });
        }
    }

    isWitnessClockStateCurrentOp(): boolean {//compare witness clockState to current Operation
        return (this.domain.selectedWorkOrderData
            && this.witnessClockState.workOrder == this.domain.selectedWorkOrderData.workOrder
            && this.witnessClockState.operationCode == this.domain.currentOperationInfo.woOperationStepRecord.operationCode
            && this.witnessClockState.stepOrder == this.domain.currentOperationInfo.woOperationStepRecord.stepOrder
            && this.witnessClockState.stepOrderSub == this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub);
    }

    clearSameWitnessLogin() {
        hideModal('#witnessSameUserPrevModal');
        this.witnessLoginId.set("");
        this.witnessPassword.set("");
        super.doFocus('#witnessLoginId');
    }

    cancelAddWitness(): void {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.witnessCommentAttachmentComponent() ]).then(() => {
            setTimeout(() => {
                hideModal("#witnessModal");
                this.nonWitnessSerialNumbers = [];
                this.witnessSerialNumbers = [];
                this.witnessAuthenticated.set(false);
                this.witnessLoginId.set("");
                this.witnessPassword.set("");
                this.focusElementById("barCodeInput");
            }, 0);
        });
    }

    clockOffWitness(): void {
        if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T"
                && this.witnessClockState && this.witnessClockState.transactType == 'I' && this.isWitnessClockStateCurrentOp()) {
            this.tipSfeClockComponent().runClockOff(this.witnessLoginId(), this.domain, this.userData).then(result => {
                if (result.loggedOff) {
                    this.getClockState(this.witnessLoginId());
                }
            });
        }
    }

    validateAndCompleteAddWitness(): void {
        if (this.witnessComments() == "") {
            this.warningMessage.set(this.lang().WARN_ENTER_WITNESS_COMMENT);
            this.showWarningMessageOk(this.warningMessage());
        } else {
            TipAttachmentBarComponent.saveAttachmentBars([ this.witnessCommentAttachmentComponent() ]).then(() => {
                setTimeout(() => {
                    this.validateWitnessSkillLevel();
                }, 0);
            });
        }
    }

    loadSnWitnessedList(): void {
        let currentOp: ShopFloorOperationInfo = this.domain.currentOperationInfo;

        if (this.witnessSerialSet()) {//if this form was loaded before during this current window and auth
            this.loadWitnessSNForm();
        } else {
            this.witnessSerialNumbers = [];
            this.nonWitnessSerialNumbers = [];
            let params: SFEWitnessTransRequestDTO = {
                "workOrder":     this.domain.selectedWorkOrderData.workOrder,
                "businessUnit":  this.userData.businessUnit,
                "operationCode": currentOp.woOperationStepRecord.operationCode,
                "stepOrder":     currentOp.woOperationStepRecord.stepOrder,
                "stepOrderSub":  currentOp.woOperationStepRecord.stepOrderSub,
                "witnessId":     this.witnessLoginId()
            };
            this.shopFloorExecutionService.getOpNonWitnessedSn(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    this.nonWitnessSerialNumbers = data.serialList;
                    this.loadWitnessSNForm();
                }
            });
        }
    }
    genericWarningModalClose(): void {
        this.warningMessage.set("");
    }

    loadWitnessSNForm(): void {
        if ((this.domain.selectedWorkOrderData.woSerialCount > 0) &&
            ((this.nonWitnessSerialNumbers && this.nonWitnessSerialNumbers.length > 0) ||
                (this.witnessSerialNumbers && this.witnessSerialNumbers.length > 0))) {
            if (this.originalWitnessedList.length == 0 && this.originalNonWitnessedList.length == 0) {
                this.originalNonWitnessedList = lodash.cloneDeep(this.nonWitnessSerialNumbers);
                this.originalWitnessedList = lodash.cloneDeep(this.witnessSerialNumbers);
            }
            this.tempWitnessedList = lodash.cloneDeep(this.witnessSerialNumbers);
            this.tempNonWitnessedList = lodash.cloneDeep(this.nonWitnessSerialNumbers);

            if (this.nonWitnessSerialNumbers.length == 1 && this.witnessSerialNumbers.length == 0) {
                this.witnessSerialNumbers.push(this.nonWitnessSerialNumbers[0]);
                this.nonWitnessSerialNumbers = [];
            }
            showModal("#witnessSerialModal");
        }
    }

    witnessSnCompletionRight(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#witnessUnassignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.nonWitnessSerialNumbers, this.witnessSerialNumbers, selectedOpts);
    }

    witnessSnCompletionRightAll(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#witnessUnassignedSerial option');
        this.manageAssignedUnassignedSerials(this.nonWitnessSerialNumbers, this.witnessSerialNumbers, selectedOpts);
    }

    witnessSnCompletionLeft(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#witnessAssignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.witnessSerialNumbers, this.nonWitnessSerialNumbers, selectedOpts);
    }

    witnessSnCompletionLeftAll(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#witnessAssignedSerial option');
        this.manageAssignedUnassignedSerials(this.witnessSerialNumbers, this.nonWitnessSerialNumbers, selectedOpts);
    }

    witnessInputSerial(): void {
        let found: boolean = false;
        let selectedOpts: JQuery<HTMLOptionElement> = $('#witnessAssignedSerial option');
        for (let  i = 0; i < selectedOpts.length; i++) {
            if (selectedOpts[i].value == $('#witnessInputSerial').val()) {
                found = true;
                this.manageAssignedUnassignedSerialsInput(this.witnessSerialNumbers, this.nonWitnessSerialNumbers, selectedOpts[i]);
                $('#witnessInputSerial').val('');
            }
        }
        if (found == false) {
            selectedOpts = $('#witnessUnassignedSerial option');
            for (let i = 0; i < selectedOpts.length; i++) {
                if (selectedOpts[i].value == $('#witnessInputSerial').val()) {
                    found = true;
                    this.manageAssignedUnassignedSerialsInput(this.nonWitnessSerialNumbers, this.witnessSerialNumbers, selectedOpts[i]);
                    $('#witnessInputSerial').val('');
                }
            }
        }
    }

    cancelWitnessTransChange(): void {
        this.witnessSerialNumbers = lodash.cloneDeep(this.tempWitnessedList);
        this.nonWitnessSerialNumbers = lodash.cloneDeep(this.tempNonWitnessedList);
    }

    tempSaveWitnessTransList(): void {
        this.witnessSerialSet.set(true);
        this.witnessQuantity.set(this.witnessSerialNumbers.length);
    }

    completeAddWitness(): void {
        let currentOp: ShopFloorOperationInfo = this.domain.currentOperationInfo;
        let params: SFEWitnessTransSaveRequestDTO = {
            "workOrder":       this.domain.selectedWorkOrderData.workOrder,
            "partNumber":      this.domain.selectedWorkOrderData.partNumber,
            "businessUnit":    this.userData.businessUnit,
            "operationCode":   currentOp.woOperationStepRecord.operationCode,
            "stepOrder":       currentOp.woOperationStepRecord.stepOrder,
            "stepOrderSub":    currentOp.woOperationStepRecord.stepOrderSub,
            "operationStatus": currentOp.woOperationStepRecord.operationStatus,
            "auditTrailRevision": currentOp.woOperationStepRecord.auditTrailRevision,
            "serialNums":      this.witnessSerialNumbers ? this.witnessSerialNumbers : null,
            "quantity":        this.witnessQuantity(),
            "witnessId":       this.witnessLoginId(),
            "witnessComments": this.witnessComments(),
            "attachmentGroup": this.witnessCommentAttachSettings.attachmentGrp,
            "whoModifiedStep": this.userData.loginId
        };
        this.shopFloorExecutionService.saveSFEWitnessData(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessageOk(data.message);
            }
            this.witnessLoginId.set("");
            this.witnessPassword.set("");
            this.witnessSerialSet.set(false);
            if (data.isOperationStatusChanged && data.changedOperationStatus) {
                this.domain.currentOperationInfo.woOperationStepRecord.operationStatus = data.changedOperationStatus;
            }
        });
        hideModal("#witnessModal");
        this.focusElementById("barCodeInput");
    }

    validateWitnessSkillLevel(): void {
        if (this.domain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'S') {
            let params: TestInspectListRequestDTO = {
                "operationCode":      this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "loginid":            this.userData.loginId,
                "workOrder":          this.domain.selectedWorkOrderData.workOrder,
                "stepOrder":          this.domain.currentOperationInfo.woOperationStepRecord.stepOrder ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrder.toString() : "",
                "stepOrderSub":       this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub.toString() : "",
                "stepSn":             this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
                "planNumber":         lodash.get(this.domain, "selectedWorkOrderData.planNumber", null),
                "planRevision":       lodash.get(this.domain, "selectedWorkOrderData.planRevision", null),
                "goperationHistPk":   this.domain.currentOperationInfo.woOperationStepRecord.goperationHistPk
            };
            this.shopFloorExecutionService.validateUserSkillLevelForOperation(params).subscribe(data => {
                this.witnessSkillLevelList = [];
                if (data.message) {
                    this.showWarningMessageOk(data.message)
                    return false;
                } else if (!data.hasSkills) {
                    this.warningMessage.set(this.lang().USER_DOESNOT_HAVE_SKILL_LEVEL_FOR_OPERATION);
                    this.witnessSkillLevelList = data.userRequiredSkillLevelAccessInfo;
                    this.openSkillLevelModal(data, 'WITNESS');
                } else {
                    this.completeAddWitness();
                }
            });
        } else {
            this.completeAddWitness();
        }
    }

    checkWitnessQuantity(): void {
        if (this.witnessQuantity() < 0) {
            this.witnessQuantity.set(0);
        } else if (this.witnessQuantity() > (this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty - this.witnessCompleteQuantity)) {
            this.witnessQuantity.set((this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty - this.witnessCompleteQuantity));
        }
    }

    getWitnessTransQuantityWithLoginIdDetails() {
        let params: SFEWitnessTransRequestDTO = this.getWitnessTransListParams();
        this.shopFloorExecutionService.getOpWitnessTransListWithLoginIdDetails(params).subscribe(data => {
            this.witnessHistGridData = data.hasWitnessedList;
        });
    }

    saveInitCustomElementDataFrmGroupMangement(): void {
        if (!(this.isCustomElementEdited() || this.customCalcNeedToBeSaved)) {
            this.saveInitCustomElementsData(this.domain.selectedGroupManagementWoTabListingRow);
            return;
        }
        let elementsToSave: CustomElementDTO[] = this.domain.customElementDtoList[this.domain.groupManagementWoTabListingSelectedIdx][this.domain.showSpecInstIdx].elements;
        let elementIds: number[] = elementsToSave.map(record => record.elementId);
        this.groupManagementSameSegmentIdxes = [];
        let sameElementNames: string[] = [];

        //Finding same elements in other batches
        for (let i = 0; i < this.domain.customElementDtoList.length; i++) {
            let elems = [];
            if (this.domain.customElementDtoList[i].length > 0) {
                let j = 0;
                this.domain.customElementDtoList[i].forEach(customData => {
                    if (i != this.domain.groupManagementWoTabListingSelectedIdx || (i == this.domain.groupManagementWoTabListingSelectedIdx
                        && j != this.domain.showSpecInstIdx) && customData.elements && customData.elements)
                        elems = elems.concat(customData.elements);
                });
            }

            if (elems && elems.length > 0 && this.domain.groupManagementWoGridData[i].batchNumber) {
                let elemIds: number[] = [];
                for (let j = 0; j < elems.length; j++) {
                    if (elementIds.includes(elems[j].elementId)) {
                        elemIds.push(elems[j].elementId);
                        if (!sameElementNames.includes(elems[j].label)) {
                            sameElementNames.push(elems[j].label);
                        }
                    }
                }
                if (elemIds.length > 0) {
                    this.groupManagementSameSegmentIdxes.push([i, elemIds]);
                }
            }
        }
        if (this.groupManagementSameSegmentIdxes.length > 0) {
            let sameElems = sameElementNames.join(',');
            let msg = this.getVariMessage('OTHER_STEPS_WITHIN_GROUP_HAS_SAME_DATA_SEGMENT_DO_YOU_WISH_TO_APPLY_SAME_VALUE_TO_ALL_STEPS');
            msg = msg.replace('%1%', sameElems);
            this.messageDialogBoxService.show(msg, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.saveOtherStepsWithSameElement();
                } else {
                    this.saveInitCustomElementsData(this.domain.selectedGroupManagementWoTabListingRow);
                }
            });
        } else {
            this.saveInitCustomElementsData(this.domain.selectedGroupManagementWoTabListingRow);
        }
    }

    async saveOtherStepsWithSameElement() {
        let requestDtos: CustomElementSaveRequestDto[] = [];
        let batchPks: number[] = [];
        let groupsToUpdate: SfeWorkOrderGroups[] = [];
        for (let i = 0; i < this.groupManagementSameSegmentIdxes.length; i++) {
            let rowIndex = this.groupManagementSameSegmentIdxes[i][0];
            let groupManagementWoGridRow = this.domain.groupManagementWoGridData[rowIndex];
            batchPks.push(groupManagementWoGridRow.sfeBatchRecordsPk);
            await this.saveInitCustomElementsData(groupManagementWoGridRow, this.groupManagementSameSegmentIdxes[i][1]).then(() => {
                requestDtos.push(this.prepareCustomElemetSaveParam(this.dataToSave, groupManagementWoGridRow, false));
                let groupRecord = this.prepareGroupRecordParam(groupManagementWoGridRow);
                groupsToUpdate.push(groupRecord);
            });
        }
        let saveElemsInBatchParam: CustomElementsSaveInBatchRequestDTO = {
            "requestDtos":    requestDtos,
            "businessUnit":   this.userData.businessUnit,
            "groupsToUpdate": groupsToUpdate
        };
        this.shopFloorExecutionService.saveCustomElementsInBatches(saveElemsInBatchParam).subscribe(data => {
            if (data.message) {
                let msg: string = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(msg, MESSAGE_DIALOG_BOX.OK);
            } else if (data.success) {
                if (data.updatedGroups && data.updatedGroups.length > 0) {
                    data.updatedGroups.forEach(group => {
                        let correspondingRow: OperationStepBatchDTO = this.domain.groupManagementWoGridData.find(row => row.sfeWorkOrderGroupsPk == group.sfeWorkOrderGroupsPk);
                        correspondingRow.revision = group.revision;
                        correspondingRow.groupQuantity = group.groupQuantity;
                    });
                }
                let params: GetSfeBatchesByPksRequestDTO = {
                    "batchRecordPks": batchPks,
                    "businessUnit":   this.userData.businessUnit
                };
                //Need to show updated batch information on the grid
                this.shopFloorExecutionService.getBatchRecordsByPks(params).subscribe(data=> {
                    if (data.message) {
                        let msg: string = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(msg, MESSAGE_DIALOG_BOX.OK);
                    } else if (data.batchRecords && data.batchRecords.length > 0) {
                        let batchRecords: SfeBatchRecords[] = data.batchRecords;
                        batchRecords.forEach(batch => {
                            let groupMangementWoGridRow: OperationStepBatchDTO = this.domain.groupManagementWoGridData.find(record => record.stepSn == batch.snsn
                                && record.batchNumber == batch.batchNumber
                                && record.businessUnit == batch.businessUnit);
                            groupMangementWoGridRow.batchRevision = batch.revision;
                            groupMangementWoGridRow.quantity = batch.quantity;
                            groupMangementWoGridRow.status = batch.status;
                        });
                    }
                });
                this.saveInitCustomElementsData(this.domain.selectedGroupManagementWoTabListingRow);
            }
        });
    }

    saveInitCustomElementsData(groupManagementInfo?: OperationStepBatchDTO, specificElemSet?: number[]): Promise<void> {
        const customElementList = objectIsEmpty(groupManagementInfo) ? this.customDataCaptureView() : this.customDataCaptureInstView();
        return TipAttachmentBarComponent.saveAttachmentBars(this.getCustomElementAttachmentComponents(customElementList)).then(() => {
            let dataToSaveOperationLevel: SfeSnCustomElementDataDTO[] = this.createCustomElemenetDataDto(specificElemSet, !objectIsEmpty(groupManagementInfo));
            //Prepare elements for next data collection
            customElementList.forEach(record => record.addedToCustomDTO = false);
            if (objectIsEmpty(groupManagementInfo)) {
                let dataToSaveOperationPieceLevel: SfeSnCustomElementDataDTO[] = this.createPieceLeveCustomElemenetDataDto(specificElemSet);
                this.dataToSave = dataToSaveOperationLevel.concat(dataToSaveOperationPieceLevel);
            } else {
                this.dataToSave = dataToSaveOperationLevel;
            }
            if (objectIsEmpty(groupManagementInfo) && this.domain.shopDataOpenedFromGroupManagement()) {
                groupManagementInfo = lodash.cloneDeep(this.domain.selectedGroupManagementWoTabListingRow);
            }
            this.validateCustomElementsData(this.dataToSave, groupManagementInfo, specificElemSet);
            return Promise.resolve();
        });
    }

    validateCustomElementsData(dataToSave: SfeSnCustomElementDataDTO[], groupManagementInfo?: OperationStepBatchDTO, specificElemSet?: number[]) {
        if (this.pieceLevelDataCaptureDataGrid) {
            let pieceLevelDataGrid = this.pieceLevelDataCaptureDataGrid.getGridInstance();
            pieceLevelDataGrid.saveEditData().then(() => {
                this.actuallyValidateCustomElementsData(dataToSave, groupManagementInfo, specificElemSet);
            });
        } else {
            this.actuallyValidateCustomElementsData(dataToSave, groupManagementInfo, specificElemSet);
        }
    }

    actuallyValidateCustomElementsData(dataToSave: SfeSnCustomElementDataDTO[], groupManagementInfo?: OperationStepBatchDTO, specificElemSet?: number[]) {
        let failed: boolean = false;
        let customElementSource: SfeTipQaUiElement[] = objectIsEmpty(groupManagementInfo) ? this.customDataCaptureView() : this.customDataCaptureInstView();
        this.customeDataWarningMessage.set("");
        for (let  i = 0; i <= dataToSave.length - 1; i++) {
            if ( (dataToSave[i].numberValue || dataToSave[i].numberValue == 0) && ((dataToSave[i].numberValue > dataToSave[i].numMaxValue) || (dataToSave[i].numberValue < dataToSave[i].numMinValue))) {
                if (this.elementMap && this.elementMap.get(dataToSave[i].elementId)) {
                    let range = dataToSave[i].numMinValue + " to " + dataToSave[i].numMaxValue;
                    this.customeDataWarningMessage.set(this.customeDataWarningMessage() + this.elementMap.get(dataToSave[i].elementId).label + "(" + dataToSave[i].serialNum + ") : " + this.lang().RECORD_VALUE_OUTSIDE_MIN_MAX_RANGE_YES_NO.replace('%1%', dataToSave[i].numberValue) + "\n");
                    this.customeDataWarningMessage.set(this.customeDataWarningMessage().replace('%2%', range));
                    //this.validateCustomElementsDataIndex = i;
                    failed = true;
                }
            }
        }
        if (failed) {
            this.domain.groupManagementInfoForSaveCustomData = groupManagementInfo;
            this.customeDataWarningMessage.set(this.customeDataWarningMessage() + this.lang().DO_YOU_WISH_TO_CONTINUE);
            this.messageDialogBoxService.show(this.customeDataWarningMessage(), MESSAGE_DIALOG_BOX.YESNO)
                .then( response => {
                    if(response == MESSAGE_DIALOG_BOX.YES) {
                        this.saveCustomElementsDataFromShopDataModal(this.dataToSave, this.domain.groupManagementInfoForSaveCustomData, this.domain.shopDataOpenedFromGroupManagement());
                    }
                });
            return;
        }

        if (this.editedCustomDataCalcId != null && this.editCustomDataRow.get(this.editedCustomDataCalcId)) {
            let customCalcElement: SfeTipQaUiElement = customElementSource.find(x => x.id == this.editedCustomDataCalcId);
            if (!specificElemSet || specificElemSet.length == 0) {
                this.saveCustomDataChanges(customCalcElement, groupManagementInfo);
            } else {
                this.saveCustomDataChanges(customCalcElement);
            }
            return;
        }

        failed = failed || !this.doBatchValidation(groupManagementInfo);

        if (!failed) {
            this.validateAllRecordAssetNumberElementData(customElementSource).then(() => {
                if (!specificElemSet || specificElemSet.length == 0) {
                    this.saveCustomElementsDataFromShopDataModal(this.dataToSave, groupManagementInfo, this.domain.shopDataOpenedFromGroupManagement());
                }
            }).catch(() => {});
        }
    }

    customedataModalContinue() {
        hideModal('#customeDataWarningMessYesNo');
        this.saveCustomElementsDataFromShopDataModal(this.dataToSave, this.domain.groupManagementInfoForSaveCustomData, this.domain.shopDataOpenedFromGroupManagement());
    }

    saveCustomElementsDataFromShopDataModal(dataToSave: SnCustomElementDataDTO[], groupManagementInfo?: OperationStepBatchDTO, fromShopDataInsideGroupManagement: boolean = false) {
        if (fromShopDataInsideGroupManagement) {
            this.messageDialogBoxService.show(this.getVariMessage("DATA_RECORDED_SHALL_BE_APPLIED_TO_ALL_DATA_SEGMENT_BATCH_RECORDS_FOR_ALL_SERIAL_NUMBERS_IN_THE_GROUP"), MESSAGE_DIALOG_BOX.YESNO).then(response =>{
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.applyCustomDataChangesFromShopDataToAllBatchesInAGroup(dataToSave, groupManagementInfo, this.domain.groupManagementWoGridData);
                }
            });

        } else {
            this.saveCustomElementsData(dataToSave, groupManagementInfo);
        }
    }

    applyCustomDataChangesFromShopDataToAllBatchesInAGroup(dataToSave: CustomElementDataDTO[], groupManagementInfo?: OperationStepBatchDTO, groupRecordDtos?: OperationStepBatchDTO[]) {
        let params = this.prepareParamsForApplyingCustomDataChangesToAllBatchInAGroup(dataToSave, groupManagementInfo, groupRecordDtos);
        this.shopFloorExecutionService.applyCustomDataChangesFromShopDataToAllBatchesInAGroup(params).subscribe(data => {
            this.performAfterSaveActionsForCustomElementsSaveFromShopData(data, dataToSave, groupManagementInfo);
        });
    }

    prepareParamsForApplyingCustomDataChangesToAllBatchInAGroup(dataToSave, groupManagementInfo, groupRecordDtos) {
        let params = {
            "customElementsData":    dataToSave,
            "loginId":               this.userData.loginId,
            "operationCode":         groupManagementInfo.operationCode,
            "businessUnit":          this.userData.businessUnit,
            "gOperationPk":          groupManagementInfo.gOperationPk,
            "customDataEdited":      this.isCustomElementEdited() || this.customCalcNeedToBeSaved,
            "workOrderSerializable": this.domain.workOrderSerializable(),
            "groupRecordDtos":       groupRecordDtos,
            "screenName":            "shopData"
        };
        this.populateTimeLapseInfoForCustomElementSaveParam(params);
        return params;
    }

    populateTimeLapseInfoForCustomElementSaveParam(params) {
        if (this.domain.isTimeLapseElementInStep)  {
            params.operationTimeLapseDataPk = this.customDataCaptureView()[this.domain.timeLapseElementIndex].dateTimeRow.operationTimeLapseDataPk;
            params.opCollectionBatchNumber = this.customDataCaptureView()[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber;
        }
    }

    saveCustomElementsData(dataToSave: SfeSnCustomElementDataDTO[], groupManagementInfo?: OperationStepBatchDTO): void {
        this.getMinStepSn(groupManagementInfo).then(minStepSn => {
            if (minStepSn) {
                let batchRecordsDTO: SfeBatchRecordsDTO = {};
                batchRecordsDTO.serialNumbersAssociatedToBatch = this.domain.batchToSerialNumsMap.get(this.domain.currentSelectedBatch().batchNumber);
                batchRecordsDTO.isNewBatch = this.domain.isNewBatch;
                this.domain.currentSelectedBatch().snsn = minStepSn;
                batchRecordsDTO.batchReocord = this.domain.currentSelectedBatch();
                // Bug 2641233: capture the batch actually being saved now; currentSelectedBatch() may change before the async callback.
                const savedBatchNumber = batchRecordsDTO.batchReocord?.batchNumber;
                this.populateTimeLapseInfoForCustomElementSaveParam(batchRecordsDTO);
                let groupRecord: SfeWorkOrderGroups = null;
                if (this.domain.isNewBatch && groupManagementInfo) {
                    groupManagementInfo.batchNumber = this.domain.currentSelectedBatch().batchNumber;
                    groupManagementInfo.groupQuantity = this.domain.currentSelectedBatch().quantity;
                    groupRecord = this.prepareGroupRecordParam(groupManagementInfo);
                }
                let params: CustomElementSaveRequestDto = {
                    "customElementsData":    dataToSave,
                    "moduleSn":              minStepSn,
                    "loginId":               this.userData.loginId,
                    "workOrder":             !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrder : this.domain.selectedWorkOrderData.workOrder,
                    "operationCode":         !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationCode : this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                    "stepOrder":             !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrder : this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                    "businessUnit":          this.userData.businessUnit,
                    "moduleFk":              !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.gOperationPk : this.domain.currentOperationInfo.operation.goperationPk,
                    "moduleRev":             !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.opcodeRevision : this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                    "customDataEdited":      this.isCustomElementEdited() || this.customCalcNeedToBeSaved,
                    "workOrderSerializable": this.domain.workOrderSerializable(),
                    "batchRecordDTO":        batchRecordsDTO,
                    "groupRecord":           groupRecord,
                    "screenName":            objectIsEmpty(groupManagementInfo) ? "shopData" : "specificInstructions"
                };
                this.shopFloorExecutionService.saveCustomElementDataForSn(params).subscribe(data => {
                    if (!data.message && objectIsEmpty(groupManagementInfo)) {
                        this.markBatchForListHighlight(savedBatchNumber); // Bug 2641233
                    }
                    this.performAfterSaveActionsForCustomElementsSaveFromShopData(data, dataToSave, groupManagementInfo);
                });
            }
        });
    }

    performAfterSaveActionsForCustomElementsSaveFromShopData(saveResponse: CustomElementSaveResponseDTO,
                                                             customElementsDataToSave: SfeSnCustomElementDataDTO[], groupManagementInfo?: OperationStepBatchDTO): void {
        this.domain.groupManagementInfoForSaveCustomData = null;
        let message = saveResponse.message;
        if (message) {
            this.showWarningMessageOk(message);
        } else {
            this.domain.customElementsUpdated.set(false);
            if (this.pieceLevelDataToDelete && this.pieceLevelDataToDelete.length > 0) {
                this.deactivatePieceLevelData(this.pieceLevelDataToDelete);
            }
            this.initSaveMaterialAllocationCustomData(customElementsDataToSave, lodash.cloneDeep(this.customElementMaterialAllocation), lodash.cloneDeep(this.deletedMaterialAllocation), groupManagementInfo).then(() => {
                if (this.domain.isNewBatch) {
                    this.domain.currentSelectedBatchIndex = this.newBatchIndex;
                }
                if (!objectIsEmpty(groupManagementInfo)) {
                    this.updateAndRefreshGroupManagementInfoAfterCustomDataSave(groupManagementInfo, this.domain.shopDataOpenedFromGroupManagement());
                } else {
                    this.updateCustomElementAndAssociatedFlagsAfterCustomElementSave();
                }
            });
        }
    }

    updateCustomElementAndAssociatedFlagsAfterCustomElementSave(): void {
        this.unlockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk);
        this.refreshCustomElementsAfterChangesBeingSaved();
        this.isCustomElementEdited.set(false);
        this.customCalcNeedToBeSaved = false;
        this.domain.isBatchRecordEdited.set(false);
        this.materialExpirSupOverrides = [];
        // possible new batch recrods send batch update.
        this.domain.batchInfoFetchedAfterSaving = true;
        this.domain.dispatchEvent('OPERATION_CHANGED', { "doNotResetBatch": true });
    }

    updateAndRefreshGroupManagementInfoAfterCustomDataSave(groupManagementInfo?: OperationStepBatchDTO, shopDataOpenedFromGroupManagement: boolean = false): void {
        this.isCustomElementEdited.set(false);
        this.customCalcNeedToBeSaved = false;
        this.domain.isBatchRecordEdited.set(false);
        this.unlockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk);
        if (this.domain.isNewBatch) {
            groupManagementInfo.groupQuantity = this.domain.currentSelectedBatch().quantity;
            groupManagementInfo.revision = groupManagementInfo.revision + 1;
            groupManagementInfo.batchNumber = this.domain.currentSelectedBatch().batchNumber;
            if (this.domain.showGroupOperationList) {
                this.domain.infoWORoute.update(info => {
                    const affectedRow = info.gridData.find(record => record.workOrder == groupManagementInfo.workOrder && record.operationCode == groupManagementInfo.operationCode && record.stepOrder == groupManagementInfo.stepOrder && record.stepOrderSub == groupManagementInfo.stepOrderSub);
                    if (affectedRow) {
                        affectedRow.availableQuantity -= groupManagementInfo.groupQuantity;
                    }
                    return info;
                });
            }
        }
        this.startOperationIfNotStarted(groupManagementInfo).then(() => {
            this.setGroupManagementListingRows(groupManagementInfo);
            this.domain.showGroupManagementFooter.set(false);
            if (shopDataOpenedFromGroupManagement) {
                this.refreshCustomElementsAfterChangesBeingSaved(groupManagementInfo, this.domain.customElementsAssociatedToTheGroupOp);
            } else {
                this.goToGroupManagementWorkOrderTab(true);
            }
        });
    }

    refreshCustomElementsAfterChangesBeingSaved(groupManagementInfo?: OperationStepBatchDTO, customElementData?: CustomElementGetResponseDTO) {
        this.getBatchInfo(groupManagementInfo).then(()=> {
            if (!this.preventReload) {
                this.loadCustomElements(groupManagementInfo, customElementData).then(()=>{
                    this.updateDataSegmentsAccordingToBatchQuantity();
                    this.startOperationIfNotStarted(groupManagementInfo);
                    this.getSavedElementsData(null, groupManagementInfo).then(() => {
                        this.loadSfeUILayout(groupManagementInfo);
                    });
                });
            } else {
                this.getSavedElementsData(null, groupManagementInfo);
            }
        });
    }

    cancelChangesFromGroupManagement(): void {
        this.setGroupManagementListingRows(this.domain.selectedGroupManagementWoTabListingRow);
        this.domain.showGroupManagementFooter.set(false);
        this.cancelCustomElementsData(this.domain.selectedGroupManagementWoTabListingRow, this.domain.customElementDtoList[this.domain.groupManagementWoTabListingSelectedIdx]);
        this.goToGroupManagementWorkOrderTab(true);
    }

    cancelRecordTraceability(): void {
        const dataGrid =  this.tcLowerLevelGrid().getGridInstance();
        dataGrid.cancelEditData();
        TipAttachmentBarComponent.cancelAttachmentBars([ this.lowerLevelAttachmentComponent() ]).then(() => {
            setTimeout(() => {
                this.issuedQuantityMap.clear();
                this.isTcLowerUpdated.set(false);
                this.enableTcLowerApply.set(false);
                this.getTcLowerLevelListForMassDataEntry();
            }, 0);
        });
    }

    okShopDataCollection(): void {
        //checking whether any custom data calculation segment has unsaved changes
        this.expirationWarningFromMaterialAllocationLoad = false;
        if (this.unsavedChangesInDataCollectionTab() || this.isOperationNotesEdited()) {
            this.showWarningMessageOk(this.lang().SAVE_DATA_WARNING)
        } else {
            hideModal("#shopDataModal");
            this.focusElementById("barCodeInput");
            if (this.domain.shopDataOpenedFromGroupManagement()) {
                this.clickGroupManagementWorkOrderTab();
                this.domain.shopDataOpenedFromGroupManagement.set(false);
            }
        }
    }

    //For piece level
    createPieceLeveCustomElemenetDataDto(specificElemSet: number[]): SfeSnCustomElementDataDTO[] {
        let customElementDataDTO: SfeSnCustomElementDataDTO[] = [];
        //For each element id, loop through serial num and get the value
        if (this.elementMap && this.elementMap.size > 0) {
            for (let elementId of this.elementMap.keys()) {
                if (specificElemSet && specificElemSet.length > 0
                    && !specificElemSet.includes(Number(elementId))) {
                    continue;
                }
                this.pieceLevelElementsGridData().forEach((rowData) => {
                    let data: SfeSnCustomElementDataDTO = {};
                    data.elementId = elementId as number;
                    data.guiElementsFk = this.elementMap.get(elementId).guiElementsPk;
                    data.serialNum = rowData.serialNum;
                    if (rowData.pieceSequence != null) {
                        data.pieceSequence = rowData.pieceSequence;
                    }
                    if (rowData.isNewPieceDataRow != null) {
                        data.isNewPieceDataRow = rowData.isNewPieceDataRow;
                    }
                    switch (this.elementMap.get(elementId).elementType) {
                        case 'input':
                        case 'dropdown': {
                            data.textValue = rowData[elementId];
                            break;
                        }
                        case 'checkbox': {
                            data.textValue = rowData[elementId] == true ? 'T' : 'F';
                            break;
                        }
                        case 'number': {
                            data.numberValue = (rowData[elementId] != null) ? Number(rowData[elementId]) : rowData[elementId];
                            data.numMaxValue = this.elementMap.get(elementId).tempNumMaxValue;//TODO- Need this for validation
                            data.numMinValue = this.elementMap.get(elementId).tempNumMinValue;//TODO
                            break;
                        }
                        case 'date':
                        case 'datetime': {
                            data.dateValue = rowData[elementId] ? dateToFrmtDateDetailedWithoutAmPm(rowData[elementId], true) : null;
                            break;
                        }
                        default: {
                            break;
                        }
                    }
                    data.screenName = "shopData";
                    customElementDataDTO.push(data);
                });
            }
        }
        return customElementDataDTO;
    }

    unsavedChangesInDataCollectionTab(): boolean {
        let groupManagementInfo = this.domain.shopDataOpenedFromGroupManagement() ? this.domain.selectedGroupManagementWoTabListingRow : null;
        if (this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo)) {
            return false;
        }
        let customDataEdited = false;
        for (let value of this.editCustomDataRow.values()) {
            if (value) {
                customDataEdited = true;
            }
        }
        return !objectIsEmpty(this.domain.currentSelectedBatch()) && (this.isCustomElementEdited() || customDataEdited || this.domain.isBatchRecordEdited());
    }

    //For operation level
    createCustomElemenetDataDto(specificElemSet: number[], fromGroupManagement: boolean = false): SfeSnCustomElementDataDTO[] {
        let customElementDataDTO: SfeSnCustomElementDataDTO[] = [];
        let customElementSource = fromGroupManagement ? this.customDataCaptureInstView() : this.customDataCaptureView();
        if ( this.customElementData()) {
            for (let  key1 in this.customElementData()) {
                if (key1.includes('ev2') && (!this.customElementData()[key1.replace('ev2', '')] && this.customElementData()[key1.replace('ev2', '')] != 0)) {
                    let newKey = key1.replace('ev2', '');
                    this.customElementData()[newKey] = "";
                }
                if (key1.includes('ev3') && (!this.customElementData()[key1.replace('ev3', '')] && this.customElementData()[key1.replace('ev3', '')] != 0)) {
                    let newKey = key1.replace('ev3', '');
                    this.customElementData()[newKey] = "";
                }
                if (key1.includes('oven') && (!this.customElementData()[key1.replace('oven', '')] && this.customElementData()[key1.replace('oven', '')] != 0)) {
                    let newKey = key1.replace('oven', '');
                    this.customElementData()[newKey] = "";
                }
            }
            for (let key in this.customElementData()) {
                if (!key.includes('ev2') && !key.includes('ev3') && !key.includes('oven')) {
                    let data: SfeSnCustomElementDataDTO = {};
                    let fullKey = null;
                    let elemSearchId = null;
                    if (key.indexOf("groupNo") !== -1) {
                        //recordAsset element, custom key
                        fullKey = JSON.parse(key);
                        data.elementId = fullKey.elementId;
                    } else {
                        data.elementId = key as unknown as number;
                    }
                    if (specificElemSet && specificElemSet.length > 0
                        && !specificElemSet.includes(Number(data.elementId))) {
                        continue;
                    }
                    elemSearchId = data.elementId;
                    let elements = customElementSource.filter(o => o.elementId == elemSearchId && !o.addedToCustomDTO);
                    elements[0].addedToCustomDTO = true;
                    let element = elements[0];
                    data.guiElementsFk = element.guiElementsPk;
                    switch (element.elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup': {
                            data.textValue = this.customElementData()[key];
                            break;
                        }
                        case 'textarea':
                        case 'attachmentbarWithTextarea': {
                            data.memoText = this.customElementData()[key];
                            if (data.memoText != element.memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (element.attachmentSettings && element.attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = element.attachmentSettings.attachmentGrp;
                            }
                            break;
                        }
                        case 'number': {
                            data.numberValue = Number(this.customElementData()[key]);
                            data.numMaxValue = element.tempNumMaxValue;
                            data.numMinValue = element.tempNumMinValue;
                            break;
                        }
                        case 'spcDataEntry': {
                            let fields = {
                                "showSpcDataEntryGrid": element.showSpcDataEntryGrid,
                                "spcDataEntryList":     element.spcDataEntryList
                            };
                            data.memoText = JSON.stringify(fields);
                            if (data.memoText != element.memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            break;
                        }
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                        case 'timeLapseEvent': {
                            data.dateValue = this.customElementData()[key] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementData()[key], true) : null;
                            break;
                        }
                        case 'timeControlled': {//TODO
                            data.startTime = this.customElementData()[key + 'ev2'] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementData()[key + 'ev2'], true) : null;
                            data.endTime = this.customElementData()[key + 'ev3'] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementData()[key + 'ev3'], true) : null;
                            data.elapsedTime = this.customElementData()[key];
                            data.textValue = this.customElementData()[key + 'oven'];
                            break;
                        }
                        case 'customDataCalculation': {
                            if (this.savedCustomDataCalcElementId && element.elementId == this.savedCustomDataCalcElementId) {
                                data.numberValue = this.customElementData()[key];
                            } else {
                                data = null;
                            }
                            break;
                        }
                        case 'recordAsset': {
                            elements[0].addedToCustomDTO = false;
                            if (element.assetInputType === 'undefined') {
                                data.textValue = this.customElementData()[key];
                            } else if (!this.isNullOrEmpty(fullKey)) {
                                let recordAssetCustData = {
                                    "groupNo":    fullKey.groupNo,
                                    "assetValue": this.customElementData()[key]
                                };
                                let alreadyAddedToCustomDto = customElementDataDTO.filter(record => record.elementId == fullKey.elementId);
                                if (!alreadyAddedToCustomDto || alreadyAddedToCustomDto.length == 0) {
                                    data.screenName = "shopData";
                                    data.recordAssetData = [];
                                    data.recordAssetData.push(recordAssetCustData);
                                    customElementDataDTO.push(data);
                                } else {
                                    let correspondingElem: SfeSnCustomElementDataDTO = customElementDataDTO.find(record => record.elementId == fullKey.elementId);
                                    if (correspondingElem) {
                                        correspondingElem.recordAssetData.push(recordAssetCustData);
                                    }
                                }
                            }
                            break;
                        }
                        default: {
                            break;
                        }
                    }
                    if (data) {
                        data.screenName = fromGroupManagement ? "specificInstructions" : "shopData";
                        if (element.elementType != "recordAsset" || element.assetInputType === 'undefined') {
                            customElementDataDTO.push(data);
                        }
                    }
                }
            }
        }
        return customElementDataDTO;
    }

    materialAllocationModalClickOk(): void {
        let dataGrid = this.promptInvItemNumberDataGrid().getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            let materialRecord = this.customElementMaterialAllocation.get(this.currentElementRecord.id as number);
            this.customElementMaterialAllocation.set(this.currentElementRecord.id as number, materialRecord ? materialRecord : []);
            materialRecord = this.customElementMaterialAllocation.get(this.currentElementRecord.id as number);
            let curDate;
            this.shopFloorExecutionService.getCurrentDBTime().subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    curDate = data.currentDate;
                    selectedRows.forEach(row => {
                        if (materialRecord.findIndex(record => record.imMaterialAllocationPk == row.imMaterialAllocationPk) == -1) {
                            let warningMessage = "";
                            let flag = false;

                            if (!isNullOrEmpty(row.shelfLifeExpirationDate) && new Date(curDate) > new Date(row.shelfLifeExpirationDate)) {
                                warningMessage = this.lang().ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_DAYS_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW;
                                flag = true;
                            } else if (!isNullOrEmpty(row.shelfLifeWipExpirationDate) && new Date(curDate) > new Date(row.shelfLifeWipExpirationDate)) {
                                warningMessage = this.lang().ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_WIP_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW;
                                flag = true;
                            } else if (!isNullOrEmpty(row.roomTemperatureExpirationDate) && new Date(curDate) > new Date(row.roomTemperatureExpirationDate)) {
                                warningMessage = this.lang().ONE_OR_MORE_INVENTORY_ITEM_NUMBER_ROOM_LIFE_DAYS_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW;
                                flag = true;
                            }
                            if (flag) {
                                this.tempInventoryGridData = row;
                                if (this.userData.samlUser != true) {
                                    setTimeout(() => {
                                        this.domain.materialExpirationWarningMessageComponent.loadComponent().then(element => {
                                            element.openMaterialExpirationWarningMessages(warningMessage, [row]);
                                        });
                                    }, 0);
                                } else {
                                    this.openMaterialExpirationWarningMessageForSAMLUser(warningMessage, row);
                                }
                            } else {
                                let lData = JSON.parse(this.currentElementRecord.attributes);
                                if (lData.requireInventoryItems === 'T' && row.preReleaseState === 'T') {
                                    warningMessage = this.lang().THE_MATERIAL_ALLOCATED_IS_IN_PRERELEASE_STATE_DO_YOU_WISH_TO_CONTINUE;
                                    warningMessage = warningMessage.replace('%1%', '\n\nInventory Item Number: ' + row.inventoryItemNumber + '\n' +
                                        'Part Number: ' + row.partNumber + '\n' +
                                        'Inventory Status: ' + row.inventoryStatus);
                                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                                        .then(response => {
                                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                                materialRecord.push(row);
                                                this.customeElementDataUpdated();
                                            }
                                        });
                                } else {
                                    materialRecord.push(row);
                                    this.customeElementDataUpdated();
                                }
                            }
                        }
                    });
                }
            });
        }
    }

    initSaveMaterialAllocationCustomData(dataToSave: SfeSnCustomElementDataDTO[], customElementMaterialAllocation: Map<TipQaUiElementId, MaterialAllocationDTO[]>,
                                         deletedMaterialAllocationList: Map<number, any[]>, groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        if (dataToSave) {
            let promises = dataToSave.map(data => {
                if (data.elementId && customElementMaterialAllocation.get(data.elementId)) {
                    data.ovenAutoclave = data.textValue;
                    if (data.startTime && !data.endTime) {
                        return this.saveMaterialAllocationListForDataSegment(data, customElementMaterialAllocation, deletedMaterialAllocationList);
                    } else if (data.startTime && data.endTime) {
                        this.cureMaterialAllocationRecords(data, customElementMaterialAllocation, deletedMaterialAllocationList);
                    } else {
                        return new Promise<void>((resolve) => {
                            resolve();
                        });
                    }
                } else {
                    return new Promise<void>((resolve) => {
                        resolve();
                    });
                }
            });
            return Promise.all(promises).then(() => {
                return this.getSavedElementsData(null, groupManagementInfo).then(() => {
                    this.loadSfeUILayout(groupManagementInfo);
                });
            });
        } else {
            return Promise.resolve();
        }
    }

    processSaveMaterialAllocationRequest(element: SfeTipQaUiElement, customElementMaterialAllocation: Map<TipQaUiElementId, MaterialAllocationDTO[]>, deletedMaterialAllocationList: Map<number, any[]>) {
        let uniquePk = [];
        let materialAllocationList = customElementMaterialAllocation ? customElementMaterialAllocation.get(element.elementId) ? customElementMaterialAllocation.get(element.elementId) : [] : [];
        let deletedMaterialAllocation = deletedMaterialAllocationList ? deletedMaterialAllocationList.get(element.elementId) ?  deletedMaterialAllocationList.get(element.elementId) : null :  null;
        if (deletedMaterialAllocation && deletedMaterialAllocation) {
            let imMaterialAllocationPkSet = new Set();
            materialAllocationList.forEach(row => {
                imMaterialAllocationPkSet.add(row.imMaterialAllocationPk);
            });
            deletedMaterialAllocation.forEach(row => {
                if (!imMaterialAllocationPkSet.has(row.imMaterialAllocationPk)) {
                    uniquePk.push(row);
                    imMaterialAllocationPkSet.add(row.imMaterialAllocationPk);
                }
            });
        }
        materialAllocationList.forEach(item => {
            item.shelfLifeExpirationDate = item.shelfLifeExpirationDate ? dateToFrmtDateDetailedWithoutAmPm(item.shelfLifeExpirationDate) : item.shelfLifeExpirationDate;
            item.shelfLifeWipExpirationDate = item.shelfLifeWipExpirationDate ? dateToFrmtDateDetailedWithoutAmPm(item.shelfLifeWipExpirationDate) : item.shelfLifeWipExpirationDate;
        });
        uniquePk.forEach(item => {
            item.shelfLifeExpirationDate = item.shelfLifeExpirationDate ? dateToFrmtDateDetailedWithoutAmPm(item.shelfLifeExpirationDate) : item.shelfLifeExpirationDate;
            item.shelfLifeWipExpirationDate = item.shelfLifeWipExpirationDate ? dateToFrmtDateDetailedWithoutAmPm(item.shelfLifeWipExpirationDate) : item.shelfLifeWipExpirationDate;
        });
        return {
            materialAllocationList,
            "deletedList": uniquePk
        };
    }

    saveMaterialAllocationListForDataSegment(element: SfeTipQaUiElement, customElementMaterialAllocation: Map<TipQaUiElementId, MaterialAllocationDTO[]>, deletedMaterialAllocationList: Map<number, any[]>): Promise<void> {
        let processedDto: any = this.processSaveMaterialAllocationRequest(element, customElementMaterialAllocation, deletedMaterialAllocationList);
        let params: CureMaterialAllocationRecordRequestDTO = {
            ...processedDto,
            "ovenAutoclave":             element.ovenAutoclave,
            "elementId":                 this.elementIdSn,
            "businessUnit":              this.userData.businessUnit,
            "materialExpirSupOverrides": this.materialExpirSupOverrides
        };
        return firstValueFrom(this.shopFloorExecutionService.saveMaterialAllocationListForDataSegment(params))
            .then(data => {
                if (data.message) {
                                    } else {
                    this.deletedMaterialAllocation.set(element.id as number, []);
                }
            });
    }

    materialAllocationModalClickCancel(): void {
        if (this.fromStartTimeStamp) {
            this.currentElementRecord.dataSource[this.currentElementRecord.bindValue2] = "";
            this.updateTimeDurationFields(this.currentElementRecord);
        }
    }

    cureMaterialAllocationRecords(element: SfeTipQaUiElement, customElementMaterialAllocation: Map<TipQaUiElementId, MaterialAllocationDTO[]>, deletedMaterialAllocationList: Map<number, any[]>): void {
        let processedDto = this.processSaveMaterialAllocationRequest(element, customElementMaterialAllocation, deletedMaterialAllocationList);
        let params: CureMaterialAllocationRecordRequestDTO = {
            ...processedDto,
            "ovenAutoclave":             element.ovenAutoclave,
            "elementId":                 this.elementIdSn,
            "businessUnit":              this.userData.businessUnit,
            "materialExpirSupOverrides": this.materialExpirSupOverrides
        };
        this.shopFloorExecutionService.sfeCureMaterialAllocationRecord(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessageOk(data.message);
            } else {
                this.customElementMaterialAllocation.set(element.elementId, []);
            }
        });
    }

    canAddDataSegmentInvRecord(element: SfeTipQaUiElement): boolean {
        if (element.dataSource && !objectIsEmpty( this.domain.currentSelectedBatch()) && this.domain.currentSelectedBatch().batchNumber) {
            return element.dataSource[element.bindValue2] && this.domain.partNumberRecordWithExtention && this.domain.partNumberRecordWithExtention.cureType == 'Multiple Cure';
        } else {
            return false;
        }
    }

    canDeleteDataSegmentInvRecord(element: SfeTipQaUiElement): boolean {
        let dataGrid = this.domain.invItemNumberDataGridsOnShopData ?
            this.domain.invItemNumberDataGridsOnShopData.find(item => item.gridContainer == this.invItemNumberGridContainer + element.elementId) : null;
        if (dataGrid) {
            let selectedRow = dataGrid.getGridInstance().getSelectedRowsData();
            return (selectedRow && selectedRow.length && this.domain.partNumberRecordWithExtention && this.domain.partNumberRecordWithExtention.cureType == 'Multiple Cure') &&
                !objectIsEmpty(this.domain.currentSelectedBatch()) && this.domain.currentSelectedBatch().batchNumber != null;
        }
        return false;
    }

    deleteDataSegmentInvRecord(element: SfeTipQaUiElement): void {
        let dataGrid = this.domain.invItemNumberDataGridsOnShopData ?
            this.domain.invItemNumberDataGridsOnShopData.find(item => item.gridContainer == this.invItemNumberGridContainer + element.elementId) : null;
        let selectedRow = dataGrid.getGridInstance().getSelectedRowsData()[0];
        if (!this.deletedMaterialAllocation.has(element.id as number) || this.deletedMaterialAllocation.get(element.id as number).length == 0) {
            this.deletedMaterialAllocation.set(element.id as number, []);
        }
        this.deletedMaterialAllocation.get(element.id as number).push(lodash.cloneDeep(selectedRow));
        if (this.promptInvItemNumberGridData().findIndex(row => row.imMaterialAllocationPk == selectedRow.imMaterialAllocationPk) == -1) {
            this.promptInvItemNumberGridData.update(arr => [...arr, selectedRow]);
        }
        // element.invItemNumberGridData = element.invItemNumberGridData.filter(row => row.elementId != selectedRow.elementId);
        this.customElementMaterialAllocation.set(element.elementId, this.customElementMaterialAllocation.get(element.elementId).filter(row => row.imMaterialAllocationPk != selectedRow.imMaterialAllocationPk));
        this.customeElementDataUpdated();
    }

    getListInvItemNumberGridConfig(): TipGridConfig<MaterialAllocationDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.shopFloorExecutionService.getInvItemNumberGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 200;

        gridConfig.onContentReady = (e) => {
            let invItemNumberGridData = e.component.getVisibleRows().map(row => row.data);
            if (invItemNumberGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                } else {
                    e.component.selectRows([this.currentInvItemNumberSelectedRecord], false);
                }
            }
        };
        return gridConfig;
    }

    loadPartNumberRecord(groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        let partNumber = !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.partNumber : this.domain.selectedWorkOrderData.partNumber;
        if (!this.isNullOrEmpty(partNumber)) {
            let params = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.shopFloorExecutionService.getItemMaster(params))
                .then(data => {
                    if (data.message) {
                        this.warningMessage.set(this.getVariMessage(data.message));
                        showModal('#warningMessageTcDetail');
                    } else {
                        this.domain.partNumberRecordWithExtention = data.itemMaster;
                    }
                });
        }
    }

    submitDataEvent(element: SfeTipQaUiElement): Promise<void> {
        return this.getSpcSetup().then(success => {
            if (!success) {
                let params: SpcSessionUpdateRequestDTO = {
                    "spcSession": {
                        "workOrder":     this.domain.selectedWorkOrderData.workOrder,
                        "operationCode": this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                        "partNumber":    this.domain.selectedWorkOrderData.partNumber,
                        // partRevision: this.domain.selectedWorkOrderData.partRevision,
                        "machine":       'FROSFE',
                        "businessUnit":  this.userData.businessUnit,
                        // modLinkSn: modLinkSn,
                        "modLinkFrom":   'SFE',
                        "workCenter":    this.domain.selectedWorkOrderData.workCenter
                    },
                    "businessUnit": this.userData.businessUnit,
                    "isNew":        true
                };
                this.shopFloorExecutionService.saveOrUpdateSpcSession(params).subscribe(data => {
                    if (data.message) {
                        this.warningMessage.set(this.lang()[data.message] ? this.lang()[data.message] : data.message);
                        this.openWarningModel();
                    } else {
                        let params1: SpcNumResultRegisterRequestDTO = {
                            "sessionSn":    data.spcSession.sessionSn,
                            "critSn":       element.spcCritSn,
                            "measure":      +element.measure,
                            "endSubgroup":  element.samplesLeft <= 1,
                            "businessUnit": this.userData.businessUnit
                        };
                        this.shopFloorExecutionService.registerSpcNumResult(params1).subscribe(data1 => {
                            if (data1.message) {
                                this.warningMessage.set(this.lang()[data1.message] ? this.lang()[data1.message] : data1.message);
                                this.openWarningModel();
                            } else {
                                if (data1.wecoResult) {
                                    let rulesViolated = [];
                                    if (data1.wecoResult.xbar1OutsideZoneA === 'T' || data1.wecoResult.range1OutsideZoneA === 'T') {
                                        rulesViolated.push(this.lang().A_SINGLE_POINT_FALLS_OUTSIDE_THE_3_SIGMA_LIMIT);
                                    }
                                    if (data1.wecoResult.xbar2Of3SuccInZoneA === 'T' || data1.wecoResult.range2Of3SuccInZoneA === 'T') {
                                        rulesViolated.push(this.lang().SUCCESSIVE_POINTS_FALL_IN_ZONE_A_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                                    }
                                    if (data1.wecoResult.xbar4Of5SuccInZoneB === 'T' || data1.wecoResult.range4Of5SuccInZoneB === 'T') {
                                        rulesViolated.push(this.lang().SUCCESSIVE_POINTS_FALL_IN_ZONE_B_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                                    }
                                    if (data1.wecoResult.xbar8SuccInZoneC === 'T' || data1.wecoResult.range8SuccInZoneC === 'T') {
                                        rulesViolated.push(this.lang().SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                                    }
                                    if (data1.wecoResult.xbar9SuccInZoneC === 'T' || data1.wecoResult.range9SuccInZoneC === 'T') {
                                        rulesViolated.push(this.lang().NINE_SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                                    }
                                    if (data1.wecoResult.xbar6ConsTrend === 'T' || data1.wecoResult.range6ConsTrend === 'T') {
                                        rulesViolated.push(this.lang().SIX_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                                    }
                                    if (data1.wecoResult.xbar14ConsAlt === 'T' || data1.wecoResult.range14ConsAlt === 'T') {
                                        rulesViolated.push(this.lang().FOURTEEN_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                                    }
                                    if (data1.wecoResult.xbar8ConsNotInZoneC === 'T' || data1.wecoResult.range8ConsNotInZoneC === 'T') {
                                        rulesViolated.push(this.lang().MORE_CONSECUTIVE_POINTS_OCCURRING_ON_EITHER_SIDE_OF_THE_CENTER_LINE_AND_DO_NOT_ENTER_ZONE_C);
                                    }
                                    if (data1.wecoResult.xbar15ConsInZoneC === 'T' || data1.wecoResult.range15ConsInZoneC === 'T') {
                                        rulesViolated.push(this.lang().MORE_CONSECUTIVE_POINTS_OCCURRING_IN_THE_ZONE_C);
                                    }
                                    let rulesViolatedMessage;
                                    if (rulesViolated.length > 0) {
                                        let rulesViolatedText = rulesViolated.join(', ');
                                        if (this.spcSetup.sendShopViolationEmail === 'T' && this.spcSetup.shopEmailRecipient) {
                                            let params_: LoginIdQueryRequestDTO = {
                                                "loginid":      this.spcSetup.shopEmailRecipient
                                            };
                                            this.shopFloorExecutionService.getLoginIdQueryResult(params_).subscribe(data_ => {
                                                if (data_.message) {
                                                    this.warningMessage.set(data_.message);
                                                    this.openWarningModel();
                                                    return;
                                                } else {
                                                    if (data_.loginIdList && data_.loginIdList.length > 0) {
                                                        let item = data_.loginIdList.find(item => item.businessUnit == this.userData.businessUnit);
                                                        let name = '';
                                                        if (item) {
                                                            if (item.firstname) {
                                                                if (item.lastname) {
                                                                    name = `${item.firstname} ${item.lastname}`;
                                                                } else {
                                                                    name = item.firstname;
                                                                }
                                                            } else if (item.lastname) {
                                                                name = item.lastname;
                                                            }
                                                        }
                                                        if (name) {
                                                            rulesViolatedMessage = this.lang().SPC_RULE_VIOLATION_WITH_USER
                                                                .replace('%1%', rulesViolatedText)
                                                                .replace('%2%', this.spcSetup.shopEmailRecipient)
                                                                .replace('%3%', name);
                                                        } else {
                                                            rulesViolatedMessage = this.lang().SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', this.spcSetup.shopEmailRecipient);
                                                        }
                                                    } else {
                                                        rulesViolatedMessage = this.lang().SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', this.spcSetup.shopEmailRecipient);
                                                    }
                                                    this.warningMessage.set(rulesViolatedMessage);
                                                    this.openWarningModel();
                                                }
                                            });
                                        } else {
                                            rulesViolatedMessage = this.lang().SPC_RULE_VIOLATION.replace('%1%', rulesViolatedText);
                                            this.warningMessage.set(rulesViolatedMessage);
                                            this.openWarningModel();
                                        }
                                    }
                                } else {
                                    this.warningMessage.set(this.lang().SPC_NO_CRITERIA);
                                    this.openWarningModel();
                                }
                                element.samplesLeft--;
                            }
                        });
                    }
                });
            }
        });
    }

    openZoomMemoFindForm(element: TipQaUiElement) {
        if (element.id == "llComment" || this.witnessAuthenticated()) {
            this.tipZoomMemoForm().openZoomMemoForm(element);
        }
    }

    saveOperationNotesAttachments(attachmentGrp: number): void {
        this.domain.currentOperationInfo.woOperationStepRecord.stepOrderAttachmentGrp = attachmentGrp;
        this.domain.operationAttachSettings = {
            ...this.domain.operationAttachSettings,
            attachmentGrp: attachmentGrp,
        };
        this.isOperationNotesEdited.set(true);
    }

    operationNotesUpdated(): void {
        this.isOperationNotesEdited.set(true);
    }

    cancelOperationData(): void {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.operationNoteAttachmentComponent() ]).then(() => {
            setTimeout(() => {
                this.restorePreviousAttachMentsOnOperationNoteChangeCancel();
                let groupManagementInfo = this.domain.shopDataOpenedFromGroupManagement() ? this.domain.selectedGroupManagementWoTabListingRow : null;
                this.getOperationNotesData(groupManagementInfo);
            }, 0);
        });
    }

    restorePreviousAttachMentsOnOperationNoteChangeCancel(): void {
        let operationStepObj = this.domain.shopDataOpenedFromGroupManagement() ? lodash.get(this, "domain.selectedGroupManagementWoTabListingRow", null)
            : lodash.get(this, "domain.currentOperationInfo.woOperationStepRecord", null);

        if (!objectIsEmpty(operationStepObj)) {
            operationStepObj.stepOrderAttachmentGrp = this.domain.savedAttachmentGroupForCurrentOpStep;
        }
    }

    saveOperationData(): void {
        TipAttachmentBarComponent.saveAttachmentBars([ this.operationNoteAttachmentComponent() ]).then(() => {
            let operationStepObj = this.domain.shopDataOpenedFromGroupManagement() ? this.domain.selectedGroupManagementWoTabListingRow : this.domain.currentOperationInfo.woOperationStepRecord;
            let request = {
                "stepSn":                 operationStepObj.stepSn,
                "text":                   this.domain.operationNotes.text,
                "stepOrderAttachmentGrp": operationStepObj.stepOrderAttachmentGrp,
                "businessUnit":           this.userData.businessUnit
            };
            this.shopFloorExecutionService.updateOperationNotes(request)
                .subscribe(data => {
                    if (data.message && data.messageType == 'ERROR') {
                        this.showWarningMessageOk(data.message);
                    } else {
                        this.updateDmWhereUsedListFromOperationNotesTab();
                        this.domain.operationNotes = data ? data : {};
                        this.domain.setSfeOperationNotesData(data);
                        this.domain.savedAttachmentGroupForCurrentOpStep = operationStepObj.stepOrderAttachmentGrp;
                        this.isOperationNotesEdited.set(false);
                        this.addRedBorderToShopDataButton();
                    }
                });
        });
    }

    getTcLowerLevelListForMassDataEntry(): Promise<void> {
        let params: any = {
            "businessUnit":            this.userData.businessUnit,
            "workOrder":               this.domain.selectedWorkOrderData.workOrder,
            "lowerLevelElementIdList": this.lowerLevelCustomElementIds
        };
        return firstValueFrom(this.tcDetailService.filterTraceableConfiguration(params)).then(data => {
            let message = data.message;
            if (message) {
                this.showWarningMessageOk(message);
            } else {
                this.tcModifiedLowerLevelList = [];
                this.domain.tcLowerLevelList.set([]);
                this.mapSource = {};
                this.tcDetailService.updateTcDetailData(data.itemList, this);
                this.addCustomElementDataToLowerLevelRecords();
                this.addCustomElementColumnsToLowerLevelGrid();

                for (let item of data.itemList) {
                    this.snUpperLevelMap.set(item.snUpperLevel.ulsn, item.snUpperLevel.ulRev);
                }
                if (this.openingRecordTraceabilityModal()) {
                    if (!this.isOperationalizedBom()) {
                        this.showCurrentOperationSelected.set(false);
                    } else {
                        this.showCurrentOperationSelected.set(true);
                    }
                    this.openingRecordTraceabilityModal.set(false);
                }
                if (this.tcMultipleWorkOrders && this.tcMultipleWorkOrders.length > 0) {
                    this.loadOpenTraceableConfigurationsForWorkOrders(this.tcMultipleWorkOrders)
                        .then(() => this.handleUpdatedTcLowerLevelList());
                } else {
                    this.handleUpdatedTcLowerLevelList();
                }
            }
        });
    }

    handleUpdatedTcLowerLevelList(): void {
        this.updateTotalIssuedQuantities();

        this.tcGridLoaded.set(true);
        this.sortTraceableGrid();
        let dataGrid = this.tcLowerLevelGrid().getGridInstance();

        dataGrid.beginUpdate();
        dataGrid.refresh();
        // TWJ-11061: After datasource update grid selection reference is not updating regardless of how much time we wait
        // hence forcefully selecting the first row after updating lower level
        dataGrid.deselectAll();
        dataGrid.selectRowsByIndexes([0]);
        dataGrid.endUpdate();

        setTimeout(() => {
            if (this.oldSelectedLower) {
                let visibleLowerList = dataGrid.getVisibleRows().map(row => row.data);
                let index = visibleLowerList.findIndex(row => row.snLowerLevelPk == this.oldSelectedLower.snLowerLevelPk);
                if (index != -1) {
                    dataGrid.selectRowsByIndexes([index]);
                }
            }
            this.loadLowerLevelCommentAttachments(dataGrid.getSelectedRowsData()[0]);
        }, 100);
    }

    checkIfTraceableInformationIsSame(lowerRecordA: TcLowerLevel, lowerRecordB: TcLowerLevel): boolean {
        let proipertiesToCheck = [ "lotCode",
            //"llSerialNumber",
            "inventoryItemNumber", ];
        let equal = true;
        proipertiesToCheck.forEach(key => equal = equal && this.areTwoStringEqualAfterDenull(lowerRecordA[key], lowerRecordB[key]));
        return equal;
    }

    areTwoStringEqualAfterDenull(strA: string, strB: string): boolean {
        return strA == strB || (isNullOrEmptyString(strA) && isNullOrEmptyString(strB));
    }

    shouldTreatInventoryAsSingleItem(record: TcLowerLevel): boolean {
        return record.traceByInventoryItemNumber == "T" && record.treatInventoryAsSingleItem == "T";
    }

    checkIfSelectedLowerLevelReocrdsAreAllowedToBeSelected(selectedRows: TcLowerLevel[], selectedRowKeys: number[]) {
        let allowedSelectedRows = [];
        let deniedSelectedRowsKeys = [];
        if (!objectIsEmpty(selectedRows)) {
            let firstRow = selectedRows[0];
            if (this.shouldTreatInventoryAsSingleItem(firstRow)) {
                allowedSelectedRows.push(firstRow);
                deniedSelectedRowsKeys = selectedRowKeys.slice(1);
            } else {
                selectedRows.forEach((row, index) => {
                    if (row.llPartNumber == firstRow.llPartNumber
                        && !this.shouldTreatInventoryAsSingleItem(row)
                        && this.checkIfTraceableInformationIsSame(row, firstRow)) {
                        allowedSelectedRows.push(row);
                    } else {
                        deniedSelectedRowsKeys.push(selectedRowKeys[index]);
                    }
                });
            }
        }
        return {
            allowedSelectedRows,
            deniedSelectedRowsKeys
        };
    }

    getLowerLevelGridConfig(userCanEdit: boolean, isSerialized: boolean, sendWoMaterialTransactToOracle: boolean): TipGridConfig<TcLowerLevel> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tcLowerLevelGridContainer); //Load default config from Grid Component
        this.tcLowerLevelGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.tcLowerLevelGridContainer,
            this.tcLowerLevelConfigGenericName, this.tcLowerLevelGrid().getGridInstance());
        gridConfig.columns = this.shopFloorExecutionService.getLowerLevelGridColumns(this, userCanEdit, isSerialized, sendWoMaterialTransactToOracle);
        gridConfig.columnAutoWidth = true;
        gridConfig.keyExpr = "id";
        gridConfig.editing = {
            "mode":          'cell',
            'allowUpdating': this.gridCanEdit
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.scrolling = {
            "mode": "standard"
        };
        gridConfig.height = 600;

        gridConfig.onSelectionChanged = (e) => {
            if (e.currentDeselectedRowKeys[0]) {
                e.component.byKey(e.currentDeselectedRowKeys[0]).then(row => {
                    this.targetRow = row;
                    TipAttachmentBarComponent.saveAttachmentBars([ this.lowerLevelAttachmentComponent() ]).then(() => {
                        this.targetRow = null;
                        setTimeout(() => {
                            this.handleOnSelectionChanged(e);
                        }, 0);
                    });
                });
            } else {
                this.handleOnSelectionChanged(e);
            }
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            if (e.component.getSelectedRowsData() && e.component.getSelectedRowsData().length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
            let row = this.getSelectedRow();
            this.currentLowerRecord.set(row);

            if (this.tcGridLoaded()) {
                // TWJ-8497 - By default the "Traceable/Bulk Items Only" switch default to the 'On' position and until the user chooses to turn it off, the switch shall not change
                //this.tiOnly = true;
                if(row && this.isTcLowerGridFirstLoad()) {
                    this.isTcLowerGridFirstLoad.set(false);
                    this.filterChange();
                }
            }
            this.focusElementById("barCodeInputTraceabilityModal", 0);
            e.component.endUpdate();
        };

        gridConfig.onCellPrepared = (e) => {
            if(e.rowType == "data") {
                if (e.column.dataField == "llSerialNumber") {
                    if (this.shouldPaintCellBackgroundInBlue(e.data.traceBySerialNumber, e.data.llComponentType)) {
                        e.cellElement.classList.add('tip-required-traceability-blue-background');
                    } else if (this.isTraceabilityReadOnly(e.data)) {
                        e.cellElement.classList.add('readonly');
                    }
                }
                if (e.column.dataField == "lotCode") {
                    if (this.shouldPaintCellBackgroundInBlue(e.data.traceByLotCode, e.data.llComponentType)) {
                        e.cellElement.classList.add('tip-required-traceability-blue-background');
                    } else if (this.isTraceabilityReadOnly(e.data)) {
                        e.cellElement.classList.add('readonly');
                    }
                }
                if (e.column.dataField == "dateCode") {
                    if (this.shouldPaintCellBackgroundInBlue(e.data.traceByDateCode, e.data.llComponentType)) {
                        e.cellElement.classList.add('tip-required-traceability-blue-background');
                    } else if (this.isTraceabilityReadOnly(e.data)) {
                        e.cellElement.classList.add('readonly');
                    }
                }
                if (e.column.dataField == "heatCode") {
                    if (this.shouldPaintCellBackgroundInBlue(e.data.traceByHeatCode, e.data.llComponentType)) {
                        e.cellElement.classList.add('tip-required-traceability-blue-background');
                    } else if (this.isTraceabilityReadOnly(e.data)) {
                        e.cellElement.classList.add('readonly');
                    }
                }
                if (e.column.dataField == "traceCode") {
                    if (this.shouldPaintCellBackgroundInBlue(e.data.traceByTraceCode, e.data.llComponentType)) {
                        e.cellElement.classList.add('tip-required-traceability-blue-background');
                    } else if (this.isTraceabilityReadOnly(e.data)) {
                        e.cellElement.classList.add('readonly');
                    }
                }
                if (e.column.dataField == "receiverNumber") {
                    if (this.shouldPaintCellBackgroundInBlue(e.data.traceByReceiverNumber, e.data.llComponentType)) {
                        e.cellElement.classList.add('tip-required-traceability-blue-background');
                    } else if (this.isTraceabilityReadOnly(e.data)) {
                        e.cellElement.classList.add('readonly');
                    }
                }
                if (e.column.dataField == "workOrder") {
                    if (this.shouldPaintCellBackgroundInBlue(e.data.traceByWorkOrder, e.data.llComponentType)) {
                        e.cellElement.classList.add('tip-required-traceability-blue-background');
                    } else if (this.isTraceabilityReadOnly(e.data)) {
                        e.cellElement.classList.add('readonly');
                    }
                }
                if (e.column.dataField == "softwareCscName" || e.column.dataField == "softwareVersion") {
                    if (this.shouldPaintCellBackgroundInBlue(e.data.softwareRequired, e.data.llComponentType)) {
                        e.cellElement.classList.add('tip-required-traceability-blue-background');
                    } else if (this.isTraceabilityReadOnly(e.data)) {
                        e.cellElement.classList.add('readonly');
                    }
                }
                if (e.column.dataField == "shelfLifeExpiration") {
                    if (this.shouldPaintCellBackgroundInBlue(e.data.traceByShelfLife, e.data.llComponentType)) {
                        e.cellElement.classList.add('tip-required-traceability-blue-background');
                    } else if (this.isTraceabilityReadOnly(e.data)) {
                        e.cellElement.classList.add('readonly');
                    }
                }
                if (e.column.dataField == "shelfLifeWipExpiration") {
                    if (this.isTraceabilityReadOnly(e.data)) {
                        e.cellElement.classList.add('readonly');
                    }
                }
                if (e.column.dataField == "inventoryItemNumber" || e.column.dataField == "container") {
                    if (this.shouldPaintCellBackgroundInBlue(e.data.traceByInventoryItemNumber, e.data.llComponentType)) {
                        e.cellElement.classList.add('tip-required-traceability-blue-background');
                    } else if (this.isTraceabilityReadOnly(e.data)) {
                        e.cellElement.classList.add('readonly');
                    }
                }
            }
        };

        gridConfig.onEditingStart = (e) => {
            if (e.data.isConfigComplete === 'T') {
                e.cancel = true;
            } else if (e.column && e.column.dataField === "issuedQuantity" && e.data.suppressMatAllocToHost === "F" && this.userData.businessUnitObj.materialTransaction == 'T') {
                e.cancel = true;
            }
            if (this.isTcLowerUpdated() && !lodash.isEqual(e.data, this.currentLowerRecord())) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'llSerialNumber' && this.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'lotCode' && this.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'heatCode' && this.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'dateCode' && this.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'traceCode' && this.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'inventoryItemNumber' && this.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'container' && this.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'shelfLifeExpiration' && this.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'shelfLifeWipExpiration' && this.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            this.tcDetailService.onEditorPreparing(e);
            if (e.parentType == 'dataRow') {
                if (e.dataField == "allowRevDifference") {
                    e.editorOptions.onValueChanged =  (args) => {
                        let value = args.value ? 'T' : 'F';
                        e.row.data.allowRevDifference = value;
                        e.row.data.isModified = true;
                        this.isTcLowerUpdated.set(true);
                    }
                }
            }
        };
        gridConfig.onRowInserting = (e) => {
            if (e.data.llSerialNumber) {
                e.data.llSerialNumber = e.data.llSerialNumber ? e.data.llSerialNumber.toUpperCase() : null;
            }
            if (e.data.lotCode) {
                e.data.lotCode = e.data.lotCode ? e.data.lotCode.toUpperCase() : null;
            }
            if (e.data.dateCode) {
                e.data.dateCode = e.data.dateCode ? e.data.dateCode.toUpperCase() : null;
            }
            if (e.data.heatCode) {
                e.data.heatCode = e.data.heatCode ? e.data.heatCode.toUpperCase() : null;
            }
            if (e.data.receiverNumber) {
                e.data.receiverNumber = e.data.receiverNumber ? e.data.receiverNumber.toUpperCase() : null;
            }
            if (e.data.softwareCscName) {
                e.data.softwareCscName = e.data.softwareCscName ? e.data.softwareCscName.toUpperCase() : null;
            }
            if (e.data.softwareVersion) {
                e.data.softwareVersion = e.data.softwareVersion ? e.data.softwareVersion.toUpperCase() : null;
            }
            if(e.data.llDesignRevision) {
                e.data.llDesignRevision = e.data.llDesignRevision ? e.data.llDesignRevision.toUpperCase() : null;
            }
            if(e.data.llPartRevision) {
                e.data.llPartRevision = e.data.llPartRevision ? e.data.llPartRevision.toUpperCase() : null;
            }
        };
        gridConfig.onEditorPrepared = (e) => {
            this.tcDetailService.onEditorPrepared(e);
        };
        gridConfig.onRowUpdating = (e: RowUpdatingEvent<TcLowerLevel, number>) => {
            this.oldTcLowerLevel = lodash.cloneDeep(e.oldData);
            let tempData = lodash.cloneDeep(e.oldData);
            let keys = Object.keys(e.newData);
            for (let i = 0; i < keys.length; i++) {
                tempData[keys[i]] = e.newData[keys[i]];
            }
            if (!lodash.isEqual(tempData, this.currentLowerRecord())) {
                if (tempData.issuedQuantity != e.oldData.issuedQuantity) {
                    if (!this.issuedQuantityMap.has(e.oldData.id)) {
                        this.issuedQuantityMap.set(e.oldData.id, {
                            "oldIssuedQuantity": e.oldData.issuedQuantity,
                            "lowerRecord":       this.currentLowerRecord()
                        });
                    }
                }
                this.tcDetailService.rowUpdating(e, this);
                this.performSnUpperLevelRevValidation();
            }
        };
        gridConfig.onRowUpdated = (e) => {
            let rowdata: TcLowerLevel = {};
            e.component.byKey(e.key).then(result => {
                rowdata = result;
                if (rowdata.llSerialNumber != this.oldTcLowerLevel.llSerialNumber) {
                    this.handleLlSerialNumberChange(this.oldTcLowerLevel, rowdata.llSerialNumber);
                }
                if (rowdata.llPartNumber && rowdata.llPartNumber != this.oldTcLowerLevel.llPartNumber) {
                    this.tcDetailService.updateTraceByFields(rowdata).then(() => {
                        e.component.refresh();
                        e.component.repaint();
                    });
                }
                if (rowdata.lotCode != this.oldTcLowerLevel.lotCode) {
                    this.handleLotCodeChange(this.oldTcLowerLevel, rowdata.lotCode);
                }
                if (rowdata.receiverNumber != this.oldTcLowerLevel.receiverNumber) {
                    this.tcDetailService.evaluateReceiver(rowdata, this);
                } else {
                    this.tcDetailService.resolveRowUpdatingFunc(this, rowdata);
                }
            });
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.tcDetailService.onRowClick(e);
            }
        };

        gridConfig.onCellClick = (e) => {
            if (e.column && !isNullOrEmptyString(e.column.dataField)) {
                if (!this.hasEditData()) {
                    let index = e.component.getVisibleRows().map(x => x.data).indexOf(e.data);
                    e.component.selectRowsByIndexes([index]);
                }
            }
        };

        gridConfig.stateStoring = this.tcLowerLevelGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.tcLowerLevelGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    handleOnSelectionChanged(e): void {
        if (e.selectedRowsData.length > 0) {
            this.lowerLevelRowsSelected.set(true);
            const { allowedSelectedRows, deniedSelectedRowsKeys } = this.checkIfSelectedLowerLevelReocrdsAreAllowedToBeSelected(e.selectedRowsData, e.selectedRowKeys);
            e.component.deselectRows(deniedSelectedRowsKeys);
            let row = allowedSelectedRows[0];
            if (row) {
                this.loadLowerLevelCommentAttachments(row);
                this.configurationComplete.set(row.isConfigComplete === 'T');
            }
            this.currentLowerRecord.set(row);
        } else {
            this.lowerLevelRowsSelected.set(false);
        }
    }

    getSelectedRow(): TcLowerLevel {
        let rows = this.tcLowerLevelGrid()?.getGridInstance()?.getSelectedRowsData();
        return rows?.[0];
    }

    refreshTcGrid(): void {
        setTimeout(() => {
            let tcllGrid = this.tcLowerLevelGrid().getGridInstance();
            if (tcllGrid) {
                tcllGrid.columnOption("ulSerialNumber", "visible", this.isSerialized());
                tcllGrid.columnOption("ulLotCode", "visible", !this.isSerialized());
                if (this.abortRefresh()) {
                    this.abortRefresh.set(false);
                } else {
                    tcllGrid.refresh();
                }
            }
        }, 0);
    }

    clickApplyChanges(fromTransactMaterial: boolean = false): void {
        if (!this.tcDetailService.validateConfigAfterChange(this)) {
            return;
        }
        this.prepareIssuedQuantityChanges().then(success => {
            if (!success) {
                return;
            }
            this.applyIssuedQuantityChanges().then(() => {
                let snUpperLevelRevisionMismatch = false;
                for (let row of this.domain.tcLowerLevelList()) {
                    if (this.snUpperLevelMap.has(row.llUlsn) && this.snUpperLevelMap.get(row.llUlsn) != row.ulRev) {
                        snUpperLevelRevisionMismatch = true;
                        break;
                    }
                }
                if (snUpperLevelRevisionMismatch) {
                    this.messageDialogBoxService.show(this.getVariMessage("CONFIG_HAS_BEEN_UPDATED_WARN"), MESSAGE_DIALOG_BOX.OK);
                    return;
                }

                this.tcDetailService.validateChanges(this).then(result => { //mob 7/15/16 #32909
                    if (result) {
                        if (!this.massDataEntry()) {
                            this.tcModifiedLowerLevelList = [];
                            for (let row of this.domain.tcLowerLevelList()) {
                                let lowerLevelRow = this.tcDetailService.convertRow(row, row.isDeleted, row.isModified, row.isInserted);
                                lowerLevelRow.customElementDataMap = this.getUpdatedCustomElementData(row);
                                this.tcModifiedLowerLevelList.push(lowerLevelRow);
                            }
                        }
                        this.updateRows(fromTransactMaterial);
                        this.isTcLowerUpdated.set(false);
                        this.enableTcLowerApply.set(false);
                        this.domain.tcLowerLevelDataChanged = true;
                        this.startOperationIfNotStarted();
                        this.issuedQuantityMap.clear();
                    }
                });
            });
        });
    }

    updateRows(fromTransactMaterial: boolean = false): void {
        let rows = [];
        for (let row of this.tcModifiedLowerLevelList) {
            if (row.isConfigComplete !== 'T') {
                rows.push(row);
                if (row.isModified) {
                    if (!this.transactCompleted()) {
                        row.isModified = false;
                        row.isInserted = true;
                    } else {
                        this.transactCompleted.set(false);
                    }
                }
            }
        }
        let upperLevels : TraceableConfigurationUpdateLowerLevelRequestDTO[] = [];
        for (let row of rows) {
            let upperLevel = this.tcDetailService.findUpperLevel(upperLevels, this.userData.businessUnit, row.llUlsn, row.ulRev);
            upperLevel.fromTransactMaterial = fromTransactMaterial;
            upperLevel.lowerConfigurationList.push(row);
        }
        let filteredUpperLevels : TraceableConfigurationUpdateLowerLevelRequestDTO[] = [];
        this.currentLowerLevelTransactionType = this.lowerLevelTransactionTypeList.find(row => {
            return row.allocStatus === this.lowerLevelTransactionType();
        });
        for (let upperLevel of upperLevels) {
            upperLevel.allocationStatus = this.lowerLevelTransactionType();
            if( this.currentSelectedTransactionModalRecord){
                upperLevel.gLotLocatorId = this.currentSelectedTransactionModalRecord.locatorId;
                upperLevel.gLotTransactionsPk = this.currentSelectedTransactionModalRecord.gLotTransactionsPk;
                upperLevel.gSnTransactionsPk = this.currentSelectedTransactionModalRecord.gSnTransactionsPk;
            }

            if ( this.currentLowerLevelTransactionType && this.currentLowerLevelTransactionType.transactionType == "N") {
                upperLevel.issuedQuantity = -1 * this.transactMaterialPartQuantity();
            } else {
                upperLevel.issuedQuantity = this.transactMaterialPartQuantity();
            }

            for (let lowerLevel of upperLevel.lowerConfigurationList) {
                if (lowerLevel.isDeleted || lowerLevel.isModified || lowerLevel.isInserted) {
                    filteredUpperLevels.push(upperLevel);
                    break;
                }
            }
        }
        this.oldSelectedLower = lodash.cloneDeep(this.currentLowerRecord());
        this.actuallyUpdateRows(filteredUpperLevels);
    }

    actuallyUpdateRows(upperLevels: TraceableConfigurationUpdateLowerLevelRequestDTO[]): void {
        if (upperLevels.length > 0) {
            this.serializeDateBeforeUpdatingLowerLevel(upperLevels[0].lowerConfigurationList);
            if ( this.selectedReasonCode()) {
                upperLevels[0].reasonCode = this.selectedReasonCode();
            }
            this.tcDetailService.updateTcLowerLevel(upperLevels[0]).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateDmWhereUsedListFromTraceabiltyModal(upperLevels[0]);
                    upperLevels.splice(0, 1);
                    this.actuallyUpdateRows(upperLevels);
                }
            });
        } else {
            this.getTcLowerLevelListForMassDataEntry();
        }
    }

    toggleShowCurrentOperation(): void {
        this.showCurrentOperationSelected.set(!this.showCurrentOperationSelected);
        this.filterChange();
    }

    loadLowerLevelCommentAttachments(lowerLevelData: TcLowerLevel): void {
        if (lowerLevelData) {
            this.lowerLevelAttachSettings.attachmentGrp = lowerLevelData.attachmentGrp;
            let upperLevelTextReqDto: any = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         lowerLevelData.llCustMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (upperLevelTextReqDto.mtsn != null && upperLevelTextReqDto.mtsn != 0
                && !lowerLevelData.llcustTextLoaded) {
                this.tcDetailService.getMemoText(upperLevelTextReqDto)
                    .subscribe(data => {
                        this.lowerLevelComments.set(data.text);
                        lowerLevelData.llcustText = data.text;
                        lowerLevelData.llcustTextLoaded = true;
                    });
            } else {
                this.lowerLevelComments.set(lowerLevelData.llcustText);
            }
        }
    }

    updateLowerLevelCommentsText(): void {
        let row = this.getSelectedRow();
        if (row != null) {
            row.isModified = true;
            row.isLowerLevelTextRevised = true;
            row.llcustText = this.lowerLevelComments();
            this.isTcLowerUpdated.set(true);
        }
    }

    saveLowerLevelAttachments(attachmentGrp: number): void {
        let row = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if (row != null) {
            row.isModified = true;
            row.attachmentGrp = attachmentGrp;
            this.isTcLowerUpdated.set(true);
        }
    }

    filterChange(): void {
        window.localStorage.setItem('tiOnly', this.tiOnly()?.toString());
        window.localStorage.setItem('showTcmItemsOnly', this.showTcmItemsOnly()?.toString());
        window.localStorage.setItem('showOpenQuantityOnly', this.showOpenQuantityOnly()?.toString());
        window.localStorage.setItem('showCurrentOperationSelected', this.showCurrentOperationSelected()?.toString());
        let opFilter = null;
        let tiOnlyFilter = null;
        let comboFilter = [];

        let dataGrid = this.tcLowerLevelGrid().getGridInstance();
        if (dataGrid) {
            dataGrid.clearFilter("dataSource");
        }
        if (this.showCurrentOperationSelected()) {
            if (this.domain.currentOperationInfo.woOperationStepRecord) {
                let currentOp = this.domain.currentOperationInfo.woOperationStepRecord;
                opFilter = [
                    [ "stepOrder", "=", currentOp.stepOrder ],
                ];
                comboFilter.push(opFilter);
            }
        }

        if (this.showTcmItemsOnly()) {
            opFilter = [
                [ "temperatureControlledItem", "=", "T" ]
            ];
            comboFilter.push(opFilter);
        }

        if (this.showOpenQuantityOnly()) {
            opFilter = [
                [ "issuedQuantity", "=", null ]
            ];
            comboFilter.push(opFilter);
        }

        if (this.tiOnly()) {
            tiOnlyFilter = [
                [ "traceByDateCode", true ],
                "or",
                [ "traceByHeatCode", true ],
                "or",
                [ "traceByLotCode", true ],
                "or",
                [ "traceByReceiverNumber", true ],
                "or",
                [ "traceBySerialNumber", true ],
                "or",
                [ "traceByShelfLife", true ],
                "or",
                [ "traceByTraceCode", true ],
                "or",
                [ "traceByUid", true ],
                "or",
                [ "traceByWorkOrder", true ],
                "or",
                [ "traceByInventoryItemNumber", true ]
            ];
            comboFilter.push(tiOnlyFilter);
            comboFilter.push([ [ "llSupplyType", "<>", "Bulk"  ] ]);
            if(this.doesBuHaveCostpointInterfaceProfile()) {
                comboFilter.push([ [ "llComponentType", "=", "" ], "or", [ "llComponentType", "=", null ], "or", [ "llComponentType", "=", "S" ], "or", [ "llComponentType", "=", "B" ] ] );
            }
        }

        if (dataGrid && comboFilter.length > 0) {
            dataGrid.filter(comboFilter);
        }
    }

    getNullOrEmptyCheckGridFilter(columnName: string): any {
        return [
            [ columnName, "=", null ],
            "or",
            [ columnName, "" ]
        ];
    }

    openAssetNumberFindForm(): void {
        setTimeout(() => {
            this.domain.assetNumberFindFormComponent.loadComponent().then(element => element.showFindForm(null, null, null, true));
        }, 0);
    }

    assetNumberFindFormGridClickOK(data: AssetNumberFindFormResponseType): void {
        this.toolNumEntry.toolNum = data.selectedRows[0].toolNum;
    }

    dismissPushUpdate() {
        hideModal('#sfeModal');
    }

    printTraveler(): void {
        this.includeBatchData.set(window.localStorage.getItem('includeBatchData') != "false");
        this.includeInstructions.set(window.localStorage.getItem('includeInstructions') != "false");
        this.includeTimeCharges.set(window.localStorage.getItem('includeTimeCharges') == "true");
        this.domain.opGridContainer = 'sfeOperationsGridContainer';
        this.domain.sfeOperationsGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SFE_OPERATIONS_LIST_GENERIC_NAME;
        this.domain.travelerReportSelectedSteps = [];
        this.loadOperationsList();
        this.domain.travelerReportGridConfig = this.getTravelerReportGridConfig();
        // Once the modal is fully shown, force a clean selection state on the reused grid instance
        // (the Bootstrap modal is hidden, not destroyed, so selection from a previous open lingers)
        // and recalc layout (the grid is built while the modal is hidden, against a zero-size
        // container). Doing this after 'shown.bs.modal' guarantees the popup always opens with a
        // clean, correctly-rendered, selectable grid.
        ($('#travelerReportModal') as any).off('shown.bs.modal.travelerReport')
            .one('shown.bs.modal.travelerReport', () => {
                const grid = this.traverReportDataGrid()?.getGridInstance();
                if (grid) {
                    grid.clearSelection();
                    grid.option('selectionFilter', null);
                    grid.updateDimensions();
                }
            });
        showModal('#travelerReportModal');
    }

    loadOperationsList(): void {
        if (this.domain.originalOperationGridData()) {
            this.workOrderOperationsList = this.domain.originalOperationGridData();
            this.sfeOperationsGridData = this.workOrderOperationsList;
        }

        this.setOriginalOperationGridData(this.workOrderOperationsList);
    }

    getTravelerReportGridConfig(): TipGridConfig<ShopFloorWorkOrderStep> {
        let travelerReportGridConfig = GridComponent.getGridDefaultConfig(this.domain.opGridContainer);   //Load default config from Grid Component
        travelerReportGridConfig['columns'] =  [
            {
                "alignment":    'center',
                "dataField":    'operationStatus',
                "caption":      this.lang().OPERATION_STATUS,
                "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value ? value : '');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   this.lang().STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   this.lang().SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   this.lang().STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   this.lang().OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   this.lang().OPERATION_METHOD
            }
        ];
        travelerReportGridConfig['height'] = 400;
        travelerReportGridConfig['bindingOptions'] = {
            "dataSource": 'vm.results',
        };
        travelerReportGridConfig['onSelectionChanged'] = (e) => {
            this.domain.travelerReportSelectedSteps = e.selectedRowsData;
        };
        travelerReportGridConfig.selection = {
            "mode": 'multiple',
            // Use 'page' (key-based) selection instead of the inherited default 'allPages'. In
            // 'allPages' mode DevExtreme tracks bulk/Select-All selection via a deferred
            // selectionFilter; once that filter is inverted by a deselect, subsequent checkbox
            // clicks operate against the stuck filter and stop registering - this is the exact
            // "select, deselect, then select again does nothing" symptom. 'page' uses
            // selectedRowKeys, so every toggle is independent and reliable. The grid has no paging,
            // so a single page holds all rows and Select All still selects everything.
            "selectAllMode": 'page',
            "showCheckBoxesMode": 'always'
        };
        // Stable, serializable row key (same key the main operations grid uses). Without it
        // DevExtreme keys rows by object identity, which cannot reconcile selection reliably across
        // re-renders / modal reopen.
        travelerReportGridConfig.keyExpr = 'stepSn';
        travelerReportGridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.column.dataField == "operationStatus") {
                if ((e.data.openNcCount == 0) && (e.data.closedNcCount > 0)) {
                    e.cellElement.classList.add('tip-purple-background');
                } else if ((e.data.openNcCount + e.data.closedNcCount) > 0) {
                    e.cellElement.classList.add('tip-red-background');
                } else if (e.data.operationStatus == "W" && ((e.data.openNcCount + e.data.closedNcCount) == 0)) {
                    e.cellElement.classList.add('tip-light-blue-background');
                } else if (e.data.operationStatus == "C" && ((e.data.openNcCount + e.data.closedNcCount) == 0)) {
                    e.cellElement.classList.add('tip-green-background');
                } else if (e.data.operationStatus == "S" && ((e.data.openNcCount + e.data.closedNcCount) == 0)) {
                    e.cellElement.classList.add('tip-yellow-background');
                } else if (e.data.operationStatus == "S" && (e.data.openFailchainNcCount > 0)) {
                    e.cellElement.classList.add('tip-orange-background');
                }
            }
        };
        this.domain.traverReportGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.domain.opGridContainer,
            this.domain.sfeOperationsGenericName, this.traverReportDataGrid().getGridInstance());
        // Do NOT enable stateStoring here. This popup's GridHelper shares the persisted-layout key
        // (SFE_OPERATIONS_LIST_GENERIC_NAME) with the main SFE operations grid. With a real keyExpr
        // (stepSn), persisting/clearing this grid's selection would write into that shared key and
        // corrupt the main grid's remembered selection/columns. The popup is transient and has no
        // save-config toolbar, so it does not need persisted layout.
        return travelerReportGridConfig;
    }

    cancelTravelerReport(): void {
        this.domain.travelerReportSelectedSteps = [];
        const grid = this.traverReportDataGrid()?.getGridInstance();
        if (grid) {
            grid.clearSelection();
            grid.option('selectionFilter', null);
        }
        hideModal('#travelerReportModal');
    }

    processTravelerReport(): void {
        // Re-read the selection straight from the grid at submit time. The onSelectionChanged
        // snapshot can be captured while the grid is still rendering inside the just-opened
        // modal, which intermittently truncated "Select All". getSelectedRowsData() returns the
        // authoritative selected set once the grid is fully loaded.
        const travelerReportGrid = this.traverReportDataGrid()?.getGridInstance();
        if (travelerReportGrid) {
            this.domain.travelerReportSelectedSteps = travelerReportGrid.getSelectedRowsData();
        }
        // This was already buggy before I got to it. We need to add a check for if no Work Order Steps are selected.
        if (this.domain.travelerReportSelectedSteps.length < 1) {
            this.messageDialogBoxService.show(this.getVariMessage("MUST_SELECT_A_ROW"), MESSAGE_DIALOG_BOX.OK);
        } else {
            hideModal('#travelerReportModal');
            this.tipDownloadFileComponent().downloadFileFromServer({method: "PUT", name: 'workOrderTravelerReport', fields: this.prepParamsForReport()});
        }
    }

    prepParamsForReport(): WorkOrderQueryRequestDTO {
        let params: WorkOrderQueryRequestDTO = {};
        params.workOrder = this.domain.selectedWorkOrderData.workOrder ? this.domain.selectedWorkOrderData.workOrder : "";
        params.businessUnit = this.domain.selectedWorkOrderData.businessUnit;
        params.partNumber = this.domain.selectedWorkOrderData.partNumber ? this.domain.selectedWorkOrderData.partNumber : "";
        params.schCompleteDateTo = this.domain.selectedWorkOrderData.schCompleteDate ? this.domain.selectedWorkOrderData.schCompleteDate : null;
        params.partRevision = this.domain.selectedWorkOrderData.partRevision ? this.domain.selectedWorkOrderData.partRevision : "";
        params.project = this.domain.selectedWorkOrderData.project ? this.domain.selectedWorkOrderData.project : "";
        params.jobDate = this.domain.selectedWorkOrderData.jobdate ? this.domain.selectedWorkOrderData.jobdate : null;
        // Bug 2643516: The Work Order Traveler Report is a work-order-level report. When "Show Routing
        // Steps" is enabled, selectedWorkOrderData is an operation-step row (WorkOrderOperationsResponseDTO)
        // that carries a work center; leaking it here makes the server filter the traveler-detail query by
        // that single work center (WorkOrderDAO.getWorkOrderTravelerDetailRepor), which returns zero rows and
        // surfaces "No Routing exists for this Work Order". Step scoping is handled separately via
        // selectedWorkOrderStepsSnList, so the report must never inherit a step's work center.
        // Flag ON => never inherit the step's work center; flag OFF => original behavior.
        params.workCenter = this.featureFlagService.isEnabled(FeatureFlagKeys.SFE_2643516)
            ? ""
            : (this.domain.selectedWorkOrderData.workCenter ? this.domain.selectedWorkOrderData.workCenter : "");
        params.serialNmber = this.domain.selectedWorkOrderData.serialNmber ? this.domain.selectedWorkOrderData.serialNmber : "";
        params.printOneReportForEachSerial = this.printOneReportForEachSerial() ? this.printOneReportForEachSerial() : false;
        params.workOrderTemplateUsed = this.domain.selectedWorkOrderData.workOrderTemplateUsed ? this.domain.selectedWorkOrderData.workOrderTemplateUsed : "";  // TFS-2506375: Renamed from woRoutingTemplate
        params.selectedWorkOrderSteps = this.getSelectedWorkOrderSteps();
        params.selectedWorkOrderStepsSnList = this.getSelectedWorkOrderStepsSnList();
        params.includeBatchData = this.includeBatchData();
        params.includeInstructions = this.includeInstructions();
        params.includeTimeCharges = this.userData.businessUnitObj.activateTimeCharging == 'T' ? this.includeTimeCharges() : false;
        params.printRelatedAttachments = this.printRelatedAttachments();
        params.printRelatedAttachmentsAndLinkedDm = this.printRelatedAttachmentsAndLinkedDm();
        return params;
    }

    getSelectedWorkOrderStepsSnList(): number[] {
        return this.domain.travelerReportSelectedSteps.map(step => step.stepSn);
    }

    updateLocalStorage(): void {
        window.localStorage.setItem('includeBatchData', this.includeBatchData().toString());
        window.localStorage.setItem('includeInstructions', this.includeInstructions().toString());
        window.localStorage.setItem('includeTimeCharges', this.includeTimeCharges().toString());
    }

    getSelectedWorkOrderSteps(): string {
        let workOrderStepsString = "";
        let i;
        for (i = 0; i < this.domain.travelerReportSelectedSteps.length; i++) {
            workOrderStepsString += this.domain.travelerReportSelectedSteps[i].stepOrder + " ";
        }
        return workOrderStepsString;
    }

    //get SN PwAdmin Data
    getSnPwadmin(): Promise<void> {
        if (objectIsEmpty(this.domain.snPwadmin)) {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.shopFloorExecutionService.getSnPwAdmin(params))
                .then(data => {
                    if (data.message) {
                        this.showWarningMessageOk(data.message);
                    } else {
                        this.snPwadmin = data.snPwadmin;
                        this.domain.snPwadmin = data.snPwadmin;
                    }
                });
        } else {
            this.snPwadmin = this.domain.snPwadmin;
        }
    }

    initGrids(): void {
        this.selectBOMPartRevContainer = GRID_CONTAINERS_GENERIC_NAMES.SELECT_BOM_PART_REVISION_CONTAINER;
        this.selectBOMPartRevGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SELECT_BOM_PART_REVISION_GRID_GENERIC_NAME
        this.bomPartRevGridConfig = this.getBomPartRevisionGrid(this.lang());
    }

    initModals(): void {
        ($('#viewClockedTime').find('.modal-content') as any).resizable({ "minWidth": 900, "minHeight": 800, "handles": 'e' });
        ($('#recordTraceabilityModal').find('.modal-content') as any).resizable({ "minWidth": 800, "handles": 'e' });
        ($('#sfeWoBOMGrid').find('.modal-dialog') as any).draggable({ "handle": '.modal-header, .modal-footer' });
    }

    getBomPartRevisionGrid(lang): TipGridConfig<SnBomUpper> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.selectBOMPartRevContainer); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getBomPartRevListColumns(lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.onContentReady = (e) => {
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.BOMPartRevRowSelectedData = e.component.getSelectedRowsData()[0];
                if (this.multipleTCBom()) {
                    this.configurationPartRev.set(this.BOMPartRevRowSelectedData.ulPartRev);
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.BOMPartRevRowSelectedData = e.data;
                if (this.multipleTCBom()) {
                    this.configurationPartRev.set(this.BOMPartRevRowSelectedData.ulPartRev);
                }
            }
        };
        return gridConfig;
    }

    canCreateConfiguration(selectedRows: AssignedSerialNumberForWorkOrderDTO[]): boolean{
        if (selectedRows.length === 0) {
            return false;
        }
        return !this.domain.sfeViewOnly()
            && this.isConfigurationRequired()
            && this.hasAllSerialsWithoutConfiguration(selectedRows);
    }

    hasAllSerialsWithoutConfiguration(selectedRows: AssignedSerialNumberForWorkOrderDTO[]): boolean {
        let createConfig = true;
        for (let i = 0; i < selectedRows.length && createConfig; i++) {
            createConfig = selectedRows[i].configCreated === 'T' ? false : true;
        }
        if (createConfig && selectedRows.length == 0) {
            createConfig = false;
        }
        return createConfig;
    }

    isConfigurationRequired(): boolean {
        if (this.snPwadmin.allowConfigCreate === 'T') {
            return true;
        } else {
            return false;
        }
    }

    navigateToTc(selectedRow: AssignedSerialNumberForWorkOrderDTO) {
        let params = {
            "serialNum":  selectedRow.serialNum,
            "partNumber": this.domain.selectedWorkOrderData.partNumber,
            "snSetup":    this.snSetup,
            "snPwadmin":  this.snPwadmin
        };
        this.navigate(['/app/shopfloorexecution/sfetraceableconfiguration/sfetcdetail'], params);
    }

    clickConfiguration(): void {
        let dataGrid = this.serialNumbersDataGrid().getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows.length > 1) {
            this.createTc();
        } else if (selectedRows.length == 1) {
            if (selectedRows[0].configCreated === 'T') {
                this.navigateToTc(selectedRows[0]);
            } else {
                this.createTc();
            }
        }
    }

    createTc() {
        this.tccData = {};
        let dataGrid = this.serialNumbersDataGrid().getGridInstance();;
        let selectedRows = dataGrid.getSelectedRowsData();
        this.tccTopView = this.getTccTop();
        this.tccMiddleView = this.getTccMiddle();
        this.tccBottomView = this.getTccBottom();
        let combinedArrayOfAllSection = [ this.tccTopView, this.tccMiddleView, this.tccBottomView ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assignViewDataSourcesTc(this.tccTopView, this.tccMiddleView, this.tccBottomView);
        this.initCreateConfig(selectedRows);
        showModal('#sfeSnCreateConfigModal');
    }

    assignViewDataSourcesTc(tccTopView: TipQaUiElement[], tccMiddleView: TipQaUiElement[], tccBottomView: TipQaUiElement[]): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(tccTopView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(tccMiddleView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(tccBottomView);
    }

    initCreateConfig (selectedRows: AssignedSerialNumberForWorkOrderDTO[]) {
        //check for Part Revision
        this.createConfigRowsData = selectedRows;
        this.startCreateConfig();
    }

    startCreateConfig(): void {
        let selectedRows = this.createConfigRowsData;
        this.tccData.workOrder =  this.domain.selectedWorkOrderData.workOrder ? this.domain.selectedWorkOrderData.workOrder : (this.snSetup ? this.snSetup.substWorkOrder : 'N/A');
        this.tccData.partNumber = this.domain.selectedWorkOrderData.partNumber;
        this.tccData.partRevision = this.domain.selectedWorkOrderData.partRevision ? this.domain.selectedWorkOrderData.partRevision : this.snSetup ? this.snSetup.substPartRev : 'N/A';
        this.tccData.serialNumberList = [];
        //When only one row is selected
        if (selectedRows.length == 1 && selectedRows[0].serialNum) {
            this.tccData.serialNumber = selectedRows[0].serialNum;
            this.tccData.serialNumberList.push(this.tccData.serialNumber);
            this.lookUpUIElementById.get("tccSerialNumber").isVisible = true;
            this.tccData.quantity = 1; //does not exist in dto selectedRows[0].qtySn;
        } else if (selectedRows) {
            this.tccData.serialNumber = "";
            for (let key in selectedRows) {
                if (selectedRows[key].serialNum) {
                    this.tccData.serialNumberList.push(selectedRows[key].serialNum);
                }
                this.tccData.quantity = 1;
            }
        }
        this.tccData.lotCode = '';
        this.tccData.serialListToSkipValidation = [];
        this.tccData.dateCode = '';
        this.tccData.heatCode = '';
        this.tccData.traceCode = '';
        this.lookUpUIElementById.get("tccOperationCode").isRequired = this.snSetup && this.snSetup.operationValidate == 'V' ? true : false;
        if (this.snSetup && this.snSetup.activateTraceItemConfig == 'T') {
            //TODO enable this in future sprint as per req WR-III-35482-0107.15
        } else {
            this.lookUpUIElementById.get("tccLotCode").isReadOnly = false;
            this.lookUpUIElementById.get("tccDateCode").isReadOnly = false;
            this.lookUpUIElementById.get("tccHeatCode").isReadOnly = false;
            this.lookUpUIElementById.get("tccTraceCode").isReadOnly = false;
        }
        this.tccData.useTraceBom = 'T';
        this.tccData.usePickList = 'T';
        this.tccData.ulComments = '';
        this.defaultOperationWarningMessage.set(this.lang().USE_DEFAULT_OPERATION_CODE_FOR_TC);
        this.assignViewDataSourcesTc(this.tccTopView, this.tccMiddleView, this.tccBottomView);
        this.getUserPreference().then(() => {
            if (this.domain.enableDefaultOperationCodeForNewTC && this.domain.promptWhenSNAssignTCCreateIsInited) {
                showModal('#warningMessYesNoUseDefaultOperation');
                this.defaultOperationWarningMessage.set(this.lang().USE_DEFAULT_OPERATION_CODE_FOR_TC);
            } else if (this.domain.enableDefaultOperationCodeForNewTC) {
                this.useDefaultOpCode(true);
            } else if (!this.domain.enableDefaultOperationCodeForNewTC) {
                this.useDefaultOpCode(false);
            }
        });
    }

    retrivePartRev(): Promise<void> {
        let params: UpperLowerPartRevRequestDTO = {
            "loginId":      this.userData.loginId,
            "workOrder":    this.domain.selectedWorkOrderData.workOrder,
            "partNumber":   this.domain.selectedWorkOrderData.partNumber,
            "businessUnit": this.domain.selectedWorkOrderData.businessUnit,
            "partRevision": this.domain.selectedWorkOrderData.partRevision
        };
        return this.getConfigurationPartRev(params).then(data =>{
            this.configurationPartRev.set(data.partRev ? data.partRev : this.domain.selectedWorkOrderData.partRevision ? this.domain.selectedWorkOrderData.partRevision : this.snSetup.substPartRev);
            if (data.message) {
                if (data.message == "NO_TC_BOM_FOUND") {
                    this.partRevWarningMessage.set(this.lang().NO_TC_BOM_FIND_WANT_TO_YES_NO);
                    showModal('#noTcBomWarningMessYesNo');
                } else if (data.message == "SINGLE_TC_BOM_FOUND") {
                    this.partRevWarningMessage.set(this.lang().SINGLE_TC_BOM_FIND_WANT_TO_YES_NO);
                    this.partRevWarningMessage.set(this.partRevWarningMessage().replace("%1%", this.configurationPartRev));
                    showModal('#singleTcBomWarningMessYesNo');
                } else if (data.message == "MULTIPLE_TC_BOM_FOUND") {
                    this.snBOMUpperList = data.snBOMUpperList;
                    this.multipleTCBom.set(true);
                    showModal('#bomPartRevisionModal');
                    if (this.snBOMUpperList.length > 0) {
                        this.selectBOMPartRevDataGrid().getGridInstance().selectRows([this.snBOMUpperList[0]], false);
                    }
                } else {
                    this.showWarningMessageOk(data.message);
                }
            } else {
                this.createTCConfig();
            }
        });
    }

    noTcBomModalResponseYes(): void {
        this.onlyCreateSNUpper.set(true);
        this.createTCConfig();
    }

    noTcBomWarningResponse(): void  {
        hideModal('#noTcBomWarningMessYesNo');
        hideModal('#sfeSnCreateConfigModal');
    }

    singleTcBomWarningResponse(): void  {
        hideModal('#singleTcBomWarningMessYesNo');
        hideModal('#sfeSnCreateConfigModal');
    }

    singleTcBomModalResponseYes() : void {
        this.createTCConfig();
    }

    useTraceableBOM(confirmUse: boolean): void  {
        if (!confirmUse) {
            this.tccData.useTraceBom = "F";
        } else {
            this.tccData.useTraceBom = "T";
        }
        hideModal('#warningMessYesNoUseTraceableBom');
        this.createConfig(true);
    }

    useDefaultOpCode(confirmUse: boolean): void {
        if (!confirmUse) {
            this.tccData.operationCode = this.snSetup.defaultOpcodeConfig;
        } else {
            this.tccData.operationCode = this.domain.defaultOperationCode;
        }
        this.assignViewDataSourcesTc(this.tccTopView, this.tccMiddleView, this.tccBottomView);
        hideModal('#warningMessYesNoUseDefaultOperation');
    }

    createTCConfig() {
        this.createConfig();
    }

    createConfig(useTraceableBomConfirmed: boolean = false): void {
        //Ask user to use traceable config BOM
        if (!useTraceableBomConfirmed) {
            if (this.tccData.useTraceBom === 'F' && this.snPwadmin.promptUserForBom === 'T') {
                showModal('#warningMessYesNoUseTraceableBom');
                this.warningMessage.set(this.lang().DO_YOU_WANT_TO_USE_BOM);
                return;
            }
        }
        let params: TcCreateRequestDTO = lodash.cloneDeep(this.tccData);
        if (this.bomPartRevExits()) {
            params.partRevision = this.BOMPartRevRowSelectedData.ulPartRev;
            this.bomPartRevExits.set(false);
        } else {
            params.partRevision = this.configurationPartRev() ? this.configurationPartRev() :  (this.snSetup ? this.snSetup.substPartRev : 'N/A');
        }
        params.skipOperationCodeValidation = this.skipOperationCodeValidation();
        params.skipBomUpperLevelValidation = this.skipBomUpperLevelValidation();
        params.onlyCreateSNUpper = this.onlyCreateSNUpper() ? this.onlyCreateSNUpper() : false;
        params.loginId = this.userData.loginId;
        params.businessUnit = this.domain.selectedWorkOrderData.businessUnit;
        this.doCreateTc(params).then ((data) => {
            this.failedSerialList = [];
            if (data.message) {
                if (data.message == "INVALID_OPERATION_CODE") {
                    if (this.snSetup.operationValidate === 'V' || this.snSetup.operationValidate === 'N') {
                        this.validationWarningMessage.set(this.lang().WARNING_ENTER_VALID_OPERATION_CODE);
                        this.tccData.operationCode = "";
                        this.operationCodeField.set(true);
                        showModal('#validationWarningMess');
                    }
                    if (this.snSetup.operationValidate === 'L') {
                        this.validationWarningMessage.set(this.lang().SOFT_OPERATION_CODE_YES_NO);
                        this.operationCodeField.set(true);
                        showModal('#validationWarningMessYesNo');
                    }
                } else if (data.message == "NO_TRACEABLE_BOM_FOR_PN") {
                    this.validationWarningMessage.set(this.lang().NO_TC_BOM_FIND_WANT_TO_YES_NO);
                    this.NO_TRACEABLE_BOM_FOR_PN.set(true);
                    showModal('#validationWarningMessYesNo');
                } else if (data.message == "INVALID_SERIAL_NUM") {
                    this.failedSerialList = data.invalidSerialList;
                    let serial = null;
                    if (this.failedSerialList.length > 0) {
                        serial = this.failedSerialList[0]; //Always display error for first failed serial in list
                    }
                    if (this.snSetup.cnfgUSnValidate === 'V') {
                        this.validationWarningMessage.set(this.lang().PREVENT_INVALID_SERIAL_NUM);
                        this.serialNumberValidationFailed.set(true);
                        this.validationWarningMessage.set(this.validationWarningMessage().replace("%1%", this.tccData.partNumber));
                        this.validationWarningMessage.set(this.validationWarningMessage().replace("%2%", serial));
                        showModal('#validationWarningMess');
                    }
                    if (this.snSetup.cnfgUSnValidate === 'L') {
                        this.validationWarningMessage.set(this.lang().WARN_INVALID_SERIAL_NUM);
                        this.serialNumberValidationFailed.set(true);
                        this.validationWarningMessage.set(this.validationWarningMessage().replace("%1%", this.tccData.partNumber));
                        this.validationWarningMessage.set(this.validationWarningMessage().replace("%2%", serial));
                        showModal('#validationWarningMessYesNo');
                    }
                } else {
                    this.showWarningMessageOk(data.message);
                }
            } else {
                for (let responseRows in data.assignedSerialNumberList) {
                    for (let rows in this.serialNumbersGridData()) {
                        if (this.serialNumbersGridData()[rows].serialNum === data.assignedSerialNumberList[responseRows].serialNum) {
                            this.serialNumbersGridData()[rows].configCreated = data.assignedSerialNumberList[responseRows].configCreated;
                        }
                    }
                }
                this.serialNumbersDataGrid().getGridInstance().clearSelection();
                this.canCreateConfig.set(false);
            }
        });
    }

    cancelPartRevSelect(): void {
        hideModal('#bomPartRevisionModal');
        hideModal('#sfeSnCreateConfigModal');
    }

    partRevFromModal(): void {
        this.createConfig(true);
    }

    warningResponse() {
        if (this.operationCodeField()) {
            if (this.snSetup.operationValidate === 'L') {
                $('#validationWarningMessYesNo').on('hidden.bs.modal', (e) => {
                    $('#operationCode').focus();
                });
            } else {
                $('#validationWarningMess').on('hidden.bs.modal', (e) => {
                    $('#operationCode').focus();
                });
            }
            this.tccData.operationCode = "";
            this.skipOperationCodeValidation.set(false);
            this.operationCodeField.set(false);
        }
        if (this.serialNumberValidationFailed()) {
            //Auto select first row with invalid serial number
            let dataGrid = this.serialNumbersDataGrid().getGridInstance();
            let selectedRows = dataGrid.getSelectedRowsData();
            if (this.failedSerialList.length > 0) {
                for (let i = 0; i < selectedRows.length ; i++) {
                    if (selectedRows[i].serialNum == this.failedSerialList[0]) {
                        dataGrid.selectRows(selectedRows[i], false);
                    }
                }
            }
            this.skipSerialNUmberValidation.set(false);
            this.serialNumberValidationFailed.set(false);
        }
        if (this.NO_TRACEABLE_BOM_FOR_PN()) {
            hideModal('#validationWarningMessYesNo');
            this.NO_TRACEABLE_BOM_FOR_PN.set(false);
            this.skipBomUpperLevelValidation.set(false);
        }
    }

    modalResponseYes(): void {
        if (this.operationCodeField()) {
            $('#validationWarningMessYesNo').on('hidden.bs.modal', (e) => {
                $('#operationCode').blur();
            });
            this.skipOperationCodeValidation.set(true);
            this.operationCodeField.set(false);
        }
        if (this.serialNumberValidationFailed()) {
            if (this.failedSerialList.length > 0) {
                this.tccData.serialListToSkipValidation.push(this.failedSerialList[0]);
            }
            // this.tccData.skipSerialPartValidation = true;
            this.serialNumberValidationFailed.set(false);
            this.createConfig(true);
        }
        if (this.NO_TRACEABLE_BOM_FOR_PN()) {
            hideModal('#validationWarningMessYesNo');
            this.NO_TRACEABLE_BOM_FOR_PN.set(false);
            this.skipBomUpperLevelValidation.set(true);
            this.createConfig(true);
        }
    }

    // BEGINNING OF CODE FOR GENERATING TRACEABLE CONFIGURATIONS

    getConfigurationPartRev(params: UpperLowerPartRevRequestDTO): Promise<UpperLowerPartRevResponseDTO> {
        return firstValueFrom(this.shopFloorExecutionService.getConfigurationPartRev(params));
    }

    getTraceableBOMUpper(params): Promise<TcBOMUpperResponseDTO> {
        return firstValueFrom(this.shopFloorExecutionService.getTraceableBOMUpper(params));
    }

    getTccTop(): TipQaUiElement[] {
        let tccTopView: TipQaUiElement[] = [
            {
                "id":               "tccOperationCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "OPERATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.tccData,
                "bindValue":        "operationCode",
                "ngClickEvent":     this.openOperationFind.bind(this)
            },
            {
                "id":               "tccWorkOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSource":       this.tccData,
                "bindValue":        "workOrder",
                // "ngClickEvent":     this.openTccWorkOrderFind.bind(this), TODO Migration need to test if this works
            },
            {
                "id":               "tccPartNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSource":       this.tccData,
                "bindValue":        "partNumber",
                // "ngClickEvent":     this.openTccPartFind.bind(this) TODO Migration need to test if this works
            },
            {
                "id":             "tccPartRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSource":     this.tccData,
                "maxlength":      20,
                "bindValue":      "partRevision"
            },
            {
                "id":             "tccSerialNumber",
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      false,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.tccData,
                "bindValue":      "serialNumber"
            }
        ];
        return tccTopView;
    }

    getTccMiddle(): TipQaUiElement[] {
        let tccMiddleView: TipQaUiElement[] = [
            {
                "id":             "tccQuantity",
                "elementType":    "number",
                "displayLabelID": "QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.tccData,
                "bindValue":      "quantity"
            },
            {
                "id":             "tccLotCode",
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.tccData,
                "bindValue":      "lotCode"
            },
            {
                "id":             "tccDateCode",
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.tccData,
                "bindValue":      "dateCode"
            },
            {
                "id":             "tccHeatCode",
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.tccData,
                "bindValue":      "heatCode"
            },
            {
                "id":             "tccTraceCode",
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.tccData,
                "bindValue":      "traceCode"
            },
            {
                "id":             "tccReceiverNum",
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.tccData,
                "bindValue":      "receiverNum"
            }
        ];
        return tccMiddleView;
    }

    getTccBottom(): TipQaUiElement[] {
        let tccBottomView: TipQaUiElement[] = [
            {
                "id":             "useTraceBom",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_TRACE_BOM",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.tccData,
                "bindValue":      "useTraceBom"
            },
            {
                "id":             "usePickList",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_WO_PICK_LIST",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.tccData,
                "bindValue":      "usePickList"
            },
            {
                "id":             "ulComments",
                "elementType":    "textarea",
                "displayLabelID": "UPPER_LEVEL_COMMENTS",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.tccData,
                "bindValue":      "ulComments"
            }
        ];
        return tccBottomView;
    }

    doCreateTc(params: TcCreateRequestDTO): Promise<TcCreateResponseDTO> {
        return firstValueFrom(this.shopFloorExecutionService.createTc(params)).then(data => data);
    }

    openOperationFind(fromGroupCreationPrompt: boolean): void {
        let opFindParams: any = {};
        if (fromGroupCreationPrompt) {
            this.operationFindFormSelect.set('GroupCreationBySelectSerial');
            opFindParams.unsetAll = true;
            opFindParams.allowGrpOpCompletion = 'T';
            opFindParams.planNumber = 0;
            opFindParams.fixedPlanNumber = true;
        } else {
            opFindParams.appliesTo = [ "APPLIES_TO_ROUTING" ];
            this.operationFindFormSelect.set('TCC');
        }
        this.domain.operationFindFormParams = opFindParams;
        this.domain.operationFindFormComponent.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    isTimeLapseEndTimeStampDisabled(): boolean {
        return (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord
                && this.domain.currentOperationInfo.woOperationStepRecord.operationStatus == 'C')
            || objectIsEmpty(this.domain.currentSelectedBatch()) || !this.domain.currentSelectedBatch().batchNumber || this.domain.batchLockedByOther();
    }

    getTimeLapseInfoGridConfig(): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.shopFloorExecutionService.getTimeLapseInfoGridColumns(this.lang());
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig.filterRow = {
            "visible": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.height = 150;
        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.column.dataField == "duration") {
                const cssClass = this.shopFloorExecutionService.getTimeLapseCellBackgroundColor(e.data.duration,
                    e.data.minDuration, e.data.maxDuration, e.data.warnMinutes);
                if (cssClass) {
                    e.cellElement.classList.add(cssClass);
                }
            }
        };
        return gridConfig;
    }

    closeTimeLapseWarning() {
        hideModal('#timeLapseWarningModal');
        this.domain.timeLapseWarningResolveFunc();
    }

    cancelCustomDataChanges(customCalcElement: SfeTipQaUiElement): void {
        this.customDataCalcGridData.set(customCalcElement.id as number, lodash.cloneDeep(this.currentCustomGrid.get(customCalcElement.id)));
        this.editCustomDataRow.set(customCalcElement.id as number, false);
        this.unlockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk);
    }

    showWarnForToleranceOutOfRange(customCalcElement: SfeTipQaUiElement): Promise<boolean> {
        for (let index = 0; index < this.customDataCalcGridData.get(customCalcElement.id as number).length; index++) {
            let row = this.customDataCalcGridData.get(customCalcElement.id as number)[index];
            if (row.measure && row.toleranceMin && row.toleranceMax) {
                if (Number(row.measure) < Number(row.toleranceMin) || Number(row.measure) > Number(row.toleranceMax)) {
                    let message = this.lang().ONE_OR_MORE_CUSTOM_DATA_CALCULATIONS_ARE_NOT_WITHIN_TOLERANCE;
                    message = message.replace("%1%", customCalcElement.label);
                    return this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK)
                        .then(res => res == MESSAGE_DIALOG_BOX.OK);
                }
            }
        }
        return Promise.resolve(true);
    }

    saveCustomDataChanges(customCalcElement: SfeTipQaUiElement, groupManagementInfo?: OperationStepBatchDTO): void {
        if (!this.doBatchValidation(groupManagementInfo)) {
            return;
        }

        if (!objectIsEmpty(groupManagementInfo)) {
            let params: GetCustomDataCalcRunTimeDataForSnRequestDTO = {
                "snsn":         groupManagementInfo.minStepSn,
                "businessUnit": this.userData.businessUnit,
                "elementId":    customCalcElement.id as number,
                "batchNumber":  groupManagementInfo.batchNumber
            };
            this.shopFloorExecutionService.getCustomDataCalcRunTimeDataForSn(params).subscribe(data => {
                if (data.message) {
                    let msg = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(msg, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customData) {
                        groupManagementInfo.snCustomDataCalc = data.customData;
                    }
                    this.saveCustomDataToDb(customCalcElement, groupManagementInfo);
                }
            });
        } else {
            this.saveCustomDataToDb(customCalcElement, groupManagementInfo);
        }
    }

    saveCustomDataToDb(customCalcElement: SfeTipQaUiElement, groupManagementInfo?: OperationStepBatchDTO): void {
        let customDataCalc: any = {};
        let gridData = [];
        customDataCalc.customGrid = this.customDataCalcGridData.get(customCalcElement.id as number);
        let gridString = JSON.stringify(customDataCalc);
        let snCustomDataCalc = this.currentSnCustomData.get(customCalcElement.id) ? lodash.cloneDeep(this.currentSnCustomData.get(customCalcElement.id)) : null;
        if (!objectIsEmpty(groupManagementInfo) && !objectIsEmpty(groupManagementInfo.snCustomDataCalc)) {
            snCustomDataCalc = groupManagementInfo.snCustomDataCalc;
        }
        if (snCustomDataCalc) {
            snCustomDataCalc.customDataCalc = gridString;
        }
        let params: SaveCustomDataCalcRunTimeForSnRequestDTO = {
            "snCustDataCalc": snCustomDataCalc,
            "businessUnit":   this.userData.businessUnit
        };
        this.shopFloorExecutionService.saveCustomDataCalcRunTimeDataForSn(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessageOk(data.message);
            } else {
                if (data.snCustDataCalc) {
                    if (!objectIsEmpty(groupManagementInfo)) {
                        return;
                    }
                    this.currentSnCustomData.set(customCalcElement.id, data.snCustDataCalc);
                    let customData = data.snCustDataCalc.customDataCalc;
                    gridData = JSON.parse(customData).customGrid;
                    this.editCustomDataRow.set(customCalcElement.id as number, false);
                    this.editedCustomDataCalcId = null;
                    let finalValue = 0;
                    let i = 0;
                    for (; i < this.customDataCalcGridData.get(customCalcElement.id as number).length ; i++) {
                        if (this.customDataCalcGridData.get(customCalcElement.id as number)[i].finalChekbox == "T") {
                            this.customElementData()[customCalcElement.id] = this.customDataCalcGridData.get(customCalcElement.id as number)[i].measure;
                        }
                    }
                    this.savedCustomDataCalcElementId = customCalcElement.id as number;
                    this.preventReload = true;
                    //This variable is for saving custom data calculation number value
                    this.customCalcNeedToBeSaved = true;
                    this.saveInitCustomElementsData(groupManagementInfo);
                } else {
                    gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData.get(customCalcElement.id as number));
                    this.manipulateCustomGridData(gridData, customCalcElement);
                }
                this.isCustomElementEdited.set(false);
                this.domain.isBatchRecordEdited.set(false);
                this.unlockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk);
                this.editCustomDataRow = new Map();
            }
        });
    }

    validateCustomDataCalculationSegment(completeAll: boolean = false): boolean {
        let batches = [];
        if (completeAll && this.domain.batchList && this.domain.batchList.length > 0) {
            batches = lodash.cloneDeep(this.domain.batchList);
        } else if (!completeAll && !objectIsEmpty( this.domain.currentSelectedBatch())) {
            batches.push( this.domain.currentSelectedBatch());
        }
        let i = 0;
        for (; i < this.customDataCaptureView().length;) {
            if (this.customDataCaptureView()[i].elementType == 'customDataCalculation'
                && this.customDataCaptureView()[i].dataCaptureLevel == 'O') {
                batches.forEach(batchRecord => {
                    this.customElementData.set({});
                    this.updateView(this.customElementsDataFromDb, null, batchRecord, true);
                    if (!this.customElementData()[this.customDataCaptureView()[i].elementId]) {
                        let warningMessage = this.getVariMessage("THE_CUSTOM_DATA_CALCULATION_FORM_ASSOCIATED_HAVE_NOT_BEEN_COMPLETED");
                        warningMessage = warningMessage.replace("%1%", this.customDataCaptureView()[i].label);
                        warningMessage += "in " + batchRecord.batchNumber;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                        return false;
                    }
                });
                i++;
            } else {
                i++;
            }
        }
        return true;
    }

    dataCollectionClicked(event: Event): void {
        this.openTabFunction(event, 'customElements', 'shopDataTabContent', 'shopDataTabLink')
        this.triggerAutomaticBatchCreationForSingleQtyWO(this.customDataCaptureView(), false);
        if (this.selectedTab() == '') {
            let element = this.customDataCaptureView().find(x => x.elementType == 'timeControlled');
            let showMaterialExpirationPrompt = element && element.requireInventoryItems == 'T' ? true : false;
            let groupManagementInfo = this.domain.shopDataOpenedFromGroupManagement() ? this.domain.selectedGroupManagementWoTabListingRow : null;
            this.loadPromptInventoryGridData(showMaterialExpirationPrompt, groupManagementInfo);
            if (this.pieceLevelDataCaptureDataGrid) {
                let pieceLevelDataGridInstance = this.pieceLevelDataCaptureDataGrid.getGridInstance();
                if (pieceLevelDataGridInstance) {
                    pieceLevelDataGridInstance.refresh();
                }
            }
            this.shopDataModalOnScroll();
        }
    }

    clearInventoryItemNumber(): void {
        this.domain.submitData.invItemNumber = '';
    }

    inventoryItemNumberChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        options.setValue(e.value?.toUpperCase());
    }


    openItemNumberFindForm(idx: number): void {
        this.selectedTab.set('mtffrtraceability');
        this.itemRowIdx.set(idx);
        setTimeout(() => {
            this.domain.inventoryItemNumberFindFormComponent.loadComponent().then(element => element.showFindForm());
        }, 100);
    }

    openInventoryItemNumberFindForm(selectedTab: string): void {
        this.selectedTab.set(selectedTab);
        this.itemRowIdx.set(-1);

        setTimeout(() => {
            this.domain.inventoryItemNumberFindFormComponent.loadComponent().then(element => element.showFindForm());
        }, 100);
    }

    openInvFindFormShopDataCustomElement(selectedTab: string): void {
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.priorStepOrdersIncomplete();
        } else {
            this.openInventoryItemNumberFindForm(selectedTab);
        }
    }

    selectInventoryItemNumberFind(data?: InventoryItemNumberFindFormEvent): void {
        if (this.itemRowIdx() >= 0) {
            let datagrid = this.tcLowerLevelGrid().getGridInstance();
            datagrid.selectRowsByIndexes([ this.itemRowIdx() ]);
            let selectedRowsData = datagrid.getSelectedRowsData();
            let old = selectedRowsData[0].inventoryItemNumber;
            if (old != data[0].inventoryItemNumber) {
                selectedRowsData[0].inventoryItemNumber = data[0].inventoryItemNumber;
                selectedRowsData[0].isModified = true;
                this.isTcLowerUpdated.set(true);
                this.abortRefresh.set(true);
            }
        } else {
            this.domain.submitData.invItemNumber = data[0].inventoryItemNumber;
        }
        setTimeout(() => {
            $('#' + this.selectedTab()).trigger('click');
        }, 0);
    }

    inventoryItemNumberFindFormClickCancel(): void {
        setTimeout(() => {
            $('#' + this.selectedTab()).trigger('click');
        }, 0);
    }

    keypressOnInvItemNumber(keyEvent: any, element: SfeTipQaUiElement): void {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            this.barCodeHandleMethod();
            setTimeout(() => {
                this.initiateInventoryGrid(element);
            }, 0);
        }
    }

    clickInvItemNumberResfresh(element: SfeTipQaUiElement): void {
        if (this.domain.submitData.invItemNumber != null && this.domain.submitData.invItemNumber != '') {
            this.initiateInventoryGrid(element);
        }
    }

    barCodeHandleMethod(): void {
        let barCodeString = this.domain.submitData.invItemNumber;
        if (barCodeString && barCodeString.startsWith('PN:')) {
            let keyValuePair = this.parseValueFromBarcodeString(barCodeString);
            if (keyValuePair['INV']) {
                this.domain.submitData.invItemNumber = keyValuePair['INV'];
            }
        }
    }

    getDefaultForNewAlloc(): TCMAllocationStatusDTO {
        let lowerLevelTransactionType: TCMAllocationStatusDTO = null;
        this.lowerLevelTransactionTypeList.forEach(element => {
            if (element.defaultForNewAlloc === 'T') {
                lowerLevelTransactionType = element;
            }
        });
        return lowerLevelTransactionType;
    }

    getNegativeAlloc(): TCMAllocationStatusDTO {
        let lowerLevelTransactionType: TCMAllocationStatusDTO = null;
        this.lowerLevelTransactionTypeList.forEach(element => {
            if (!lowerLevelTransactionType && element.allocStatus === 'WIP NEGATIVE ISSUE' && element.transactionType == 'N') {
                lowerLevelTransactionType = element;
            }
        });
        if (!lowerLevelTransactionType) {
            this.lowerLevelTransactionTypeList.forEach(element => {
                if (element.transactionType === 'N') {
                    lowerLevelTransactionType = element;
                }
            });
        }
        return lowerLevelTransactionType;
    }

    openTransactMaterialModal(): void {
        if (this.hasEditData() || !this.disableRecordTraceabilityApply()) {
            this.showMessageBox('SAVE_DATA_WARNING', MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.hasNonOutMaterial = false;
        this.clearTransactMaterialLotCodedata();
        this.currentLowerRecord.set(this.getSelectedRow());
        if ( this.currentLowerRecord()) {
            this.populateValuesForInactiveInventory(false);
            if (this.currentLowerRecord().traceByInventoryItemNumber == 'T') { // TODO: what will happen for multiple traceable record with trace by inventory = checked and unchecked
                this.appliedThroughInventoryItemNumber = true;
                this.openInventoryItemNumberPrompt();
            } else if (this.tcLowerLevelGrid().getGridInstance().getSelectedRowsData().filter(item => item.traceBySerialNumber == 'T').length >= 1 && this.userData.businessUnitObj.materialTransaction == 'T') {
                if (this.tcLowerLevelGrid().getGridInstance().getSelectedRowsData().length == 1) {
                    this.openTransactMaterialSerialLotCodePrompt();
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage('ONLY_A_SINGLE_LOWER_LEVEL_CONFIGURATION_CAN_BE_SELECTED_FOR_TRANSACT_MATERIAL_WITH_TRACE_BY_SERIAL'), MESSAGE_DIALOG_BOX.OK);
                }
            } else if (this.currentLowerRecord().traceByLotCode == 'T') {
                this.openTransactMaterialLotCodePrompt();
            } else if (this.currentLowerRecord().traceByLotCode == 'F' && this.currentLowerRecord().traceByInventoryItemNumber == 'F' && this.currentLowerRecord().traceBySerialNumber == 'F') {
                this.openTransactMaterialLotCodePrompt();
            } else {
                this.appliedThroughInventoryItemNumber = false;
                this.actualOpenTransactMaterialModal();
            }
        }
    }

    validateWorkingQty(): void {
        if (this.workingQty() && this.workingQty() > 0) {
            let selectedRows = this.tcLowerLevelGrid().getGridInstance().getSelectedRowsData();
            let sumOfSelectedWorkOrdersQty = this.getTheSumOfOrderQtyForDistinctWOrkOrders(this.getDistinctUlWorkOrdersForTheSelectedTraceableRecord(selectedRows));
            if (this.workingQty() > sumOfSelectedWorkOrdersQty) {
                this.messageDialogBoxService.show(this.lang().WORKING_QTY_CANNOT_BE_GREATER_THAN_WO_QTY, MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#workingQty').focus();
                });
            } else {
                this.calculateTotalQtyToAllocate();
            }
        } else {
            this.messageDialogBoxService.show(this.lang().WORKING_QTY_CANNOT_BE_ZERO, MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#workingQty').focus();
            });
        }
    }

    transactMaterialModalClickCancel(): void {
        if ( this.isTcLowerUpdated()) {
            this.cancelRecordTraceability();
        }
        this.clearTransactionPromptField();
        hideModal("#transactMaterialModal");
    }

    toggleOpenQuantityOnly(): void {
        this.showOpenQuantityOnly.set(!this.showOpenQuantityOnly());
        this.filterChange();
    }

    toggleShowTcmItemsOnly(): void {
        this.showTcmItemsOnly.set(!this.showTcmItemsOnly());
        this.filterChange();
    }

    updateTotalIssuedQuantities(): void {
        for (let row of this.domain.tcLowerLevelList()) {
            row.totalIssuedQuantity = this.getTotalIssuedQuantity(row);
        }
    }

    getTotalIssuedQuantity(lowerRecord: TcLowerLevel): number {
        let qty = 0;
        for (let row of this.domain.tcLowerLevelList()) {
            if (row.llUlsn == lowerRecord.llUlsn && row.llPartNumber == lowerRecord.llPartNumber && row.componentId == lowerRecord.componentId) {
                qty = qty + (row.issuedQuantity ? row.issuedQuantity : 0);
            }
        }
        return Number(qty.toFixed(4));
    }

    getTotalIssuedQuantityForLl (lowerRecord: TcLowerLevel): number {
        let qty = 0;
        for (let row of this.getSimilarLowerRecords(lowerRecord)) {
            qty += row.issuedQuantity ? row.issuedQuantity : 0;
        }
        return qty;
    }

    getBlankLowerRecordIfAvailable(lowerRecord: TcLowerLevel): TcLowerLevel {
        if (this.currentLowerLevelTransactionType.transactionType === 'N') {
            return lowerRecord;
        }
        let records = this.getSimilarLowerRecords(lowerRecord);
        for (let record of records) {
            if (!record.issuedQuantity) {
                return record;
            }
        }
        return lowerRecord;
    }

    hasBlankLowerRecord(lowerRecord: TcLowerLevel): boolean {
        let records = this.getSimilarLowerRecords(lowerRecord);
        for (let record of records) {
            if (!record.issuedQuantity) {
                return true;
            }
        }
        return false;
    }

    getSimilarLowerRecords(lowerRecord: TcLowerLevel): TcLowerLevel[] {
        return this.domain.tcLowerLevelList().filter(row => {
            return row.llUlsn == lowerRecord.llUlsn &&
                row.llPartNumber == lowerRecord.llPartNumber && // removed part revision filter since now part revision will also be set from transact material
                row.llRefDesignator == lowerRecord.llRefDesignator &&
                row.llQuantity == lowerRecord.llQuantity &&
                row.businessUnit == lowerRecord.businessUnit &&
                row.componentId == lowerRecord.componentId &&
                row.llComponentBomConfigId == lowerRecord.llComponentBomConfigId;
        });
    }

    getWorkOrderDataForLowerRecord(lowerRecord: TcLowerLevel): ShopFloorWorkOrderItem {
        let lowerRecordWorkOrder = this.tcWorkOrderMap.get(lowerRecord.ulWorkOrder);
        if (!lowerRecordWorkOrder && lowerRecord.ulWorkOrder == this.domain.selectedWorkOrderData.workOrder) {
            lowerRecordWorkOrder = this.domain.selectedWorkOrderData;
        }
        return lowerRecordWorkOrder;
    }

    updateTransaction(lowerRecord: TcLowerLevel, insertPickList: boolean = true): void {
        let lowerRecordWorkOrder: ShopFloorWorkOrderItem = this.getWorkOrderDataForLowerRecord(lowerRecord);
        if (!this.currentSelectedTransactionModalRecord || this.suppressMatAllocToHost()) {
            let pramasForWorkOrder: UpdateGWorkOrdersPickListRequestDTO = {
                "businessUnit":                  this.userData.businessUnit,
                "sendEmailNotification":         this.sendTransactionEmailNotification(),
                "upperLevelWorkOrderPartNumber": lowerRecordWorkOrder.partNumber,
                "totalRequiredQuantity":         lowerRecord.totalRequiredQuantity,
                "issuedQuantity":                lowerRecord.issuedQuantity,
                "workOrder":                     lowerRecordWorkOrder.workOrder,
                "lowerLevelPartNumber":          lowerRecord.llPartNumber,
                "lotNumber":                     lowerRecord.lotCode,
                "partNumber":                    this.lowerItemMaster.partNumber,
                "rStatus":                       "A",
                "partDesc":                      this.lowerItemMaster.partDesc
            };
            if (insertPickList) {
                pramasForWorkOrder.issuedQuantity = this.transactMaterialPartQuantity() ;
                pramasForWorkOrder.llComponentBomConfigId = lowerRecord ? lowerRecord.llComponentBomConfigId : null;
                pramasForWorkOrder.projectId = lowerRecordWorkOrder.projectId;
                pramasForWorkOrder.taskId = lowerRecordWorkOrder.taskId;
                this.shopFloorExecutionService.createOrUpdateGWorkOrdersPickListRecord(pramasForWorkOrder).subscribe(data => {
                });
            }
        } else {
            let transactionRecord = lodash.cloneDeep(this.currentSelectedTransactionModalRecord);
            delete transactionRecord.isLotTransaction;
            delete transactionRecord.project;
            delete transactionRecord.task;
            let params: UpdateLotTransactionRecordRequestDTO = {
                "businessUnit":                  this.userData.businessUnit,
                // "transactionRecord":             transactionRecord,
                "sendEmailNotification":         this.sendTransactionEmailNotification(),
                "upperLevelWorkOrderPartNumber": lowerRecordWorkOrder.partNumber,
                "totalRequiredQuantity":         lowerRecord.totalRequiredQuantity,
                "issuedQuantity":                lowerRecord.issuedQuantity,
                "workOrder":                     lowerRecordWorkOrder.workOrder,
                "project":                       transactionRecord.project,
                "lowerLevelPartNumber":          lowerRecord.llPartNumber
            };
            let pramasForWorkOrder: UpdateGWorkOrdersPickListRequestDTO = {
                ...params,
                ...transactionRecord
            };
            params.transactionRecord = transactionRecord;
            if (this.currentSelectedTransactionModalRecord.isLotTransaction) {
                this.shopFloorExecutionService.updateLotTransactionRecord(params).subscribe(data => {
                    if (data.message && data.messageType == 'ERROR') {
                        this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                    }
                });
            } else {
                let paramsSn : UpdateSnTransactionRecordRequestDTO = params as unknown as UpdateSnTransactionRecordRequestDTO;
                this.shopFloorExecutionService.updateSnTransactionRecord(paramsSn).subscribe(data => {
                    if (data.message && data.messageType == 'ERROR') {
                        this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                    }
                });
            }
            if (insertPickList) {
                pramasForWorkOrder.issuedQuantity = this.transactMaterialPartQuantity() ;
                pramasForWorkOrder.llComponentBomConfigId = lowerRecord ? lowerRecord.llComponentBomConfigId : null;
                pramasForWorkOrder.projectId = lowerRecordWorkOrder.projectId;
                pramasForWorkOrder.taskId = lowerRecordWorkOrder.taskId;
                this.shopFloorExecutionService.createOrUpdateGWorkOrdersPickListRecord(pramasForWorkOrder).subscribe(data => {
                });
            }
        }
    }

    createTransactOutBoundRecord(lowerRecord: TcLowerLevel): void {
        let lowerRecordWorkOrder = this.getWorkOrderDataForLowerRecord(lowerRecord);
        let transactionMaterialList = [];
        transactionMaterialList.push(this.currentSelectedTransactionModalRecord);
        let params: OutboundRecordCreationNonTcmReqDTO = {
            "businessUnit":            this.userData.businessUnit,
            "workOrder":               lowerRecordWorkOrder.workOrder,
            "stepOrder":               lowerRecord.stepOrder,
            "transactionTypeId":       this.currentLowerLevelTransactionType.hostTransactionTypeId,
            "transactionQuantity":     this.transactMaterialPartQuantity(),
            "transactionType":         this.currentLowerLevelTransactionType.transactionType,
            "hostMrpType":             this.currentSelectedTransactionModalRecord.hostMrpType,
            "lineNumber":              lowerRecord.llComponentBomConfigId,
            "transactionMaterialList": transactionMaterialList.map(item => {
                item = lodash.cloneDeep(item);
                item.expirationDate = frmtDateToDate(item.expirationDate);
                return item;
            })
        };
        this.shopFloorExecutionService.createOutboundRecordNonTcm(params).subscribe(data => {
            if (data.message && data.messageType == 'ERROR') {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getSelectedUlSerialNumbers(): string[] {
        let serialNumbers: string[] = [];
        for (let row of this.tcLowerLevelGrid().getGridInstance().getSelectedRowsData()) {
            if  (row.ulSerialNumber != null && serialNumbers.indexOf(row.ulSerialNumber) == -1) {
                serialNumbers.push(row.ulSerialNumber);
            }
            if (row.ulSerialNumber == null && row.ulInventoryItemNumber != null && serialNumbers.indexOf(row.ulInventoryItemNumber) == -1) {
                serialNumbers.push(row.ulInventoryItemNumber);
            }
        }
        return serialNumbers;
    }

    calculateTransaction(forIssuedQuantity: boolean): void {
        let serialNumbers = this.getSelectedUlSerialNumbers();
        //updating if user wants to transact decimals on serials let them. 41719
        this.transactMaterialPartQuantity.set(
            serialNumbers.length == 0 ? this.transactMaterialModalTransactionQuantity :
                this.transactMaterialModalTransactionQuantity / serialNumbers.length);

        if (!objectIsEmpty(this.tempInventoryItemData)) {
            let params: TCMInventorySaveOrUpdateRequestDTO = {
                "inventory":                        { ...this.tempInventoryItemData } as TcmInventory,
                "businessUnit":                     this.userData.businessUnit,
                "manufactureDateValidationIgnored": true,
                "isNew":                            false,
                "reasonCode":                       this.selectedReasonCode()
            };

            this.formateBeforeSaving(params);

            this.shopFloorExecutionService.saveOrUpdateInventory(params).subscribe(data => {
                if (data.inventory) {
                    this.savedInventoryItemData = lodash.cloneDeep(data.inventory);
                    this.tempInventoryItemData = {};
                }
                this.transactBlankLowerRecords(forIssuedQuantity);
            });
        } else {
            this.transactBlankLowerRecords(forIssuedQuantity);
        }
    }

    transactBlankLowerRecords(forIssuedQuantity: boolean): void {
        let blankLowerRecords = this.getBlankLowerRecords();
        const lastRecordIndex = blankLowerRecords.length - 1;
        blankLowerRecords
            .forEach((row, index) => this.actuallyCalculateTransaction(row, forIssuedQuantity, index == lastRecordIndex)); // apply changes only once
        this.clearTransactionPromptField();
    }

    getBlankLowerRecords(): TcLowerLevel[] {
        let rows: TcLowerLevel[] = [];
        for (let row of this.tcLowerLevelGrid().getGridInstance().getSelectedRowsData()) {
            row = this.getBlankLowerRecordIfAvailable(row);
            if (rows.indexOf(row) == -1) {
                rows.push(row);
            }
        }
        return rows;
    }

    deleteAssociatedBlankRowIfRequiredQtyIssued(lowerRecord: TcLowerLevel): void {
        let similarRows = this.getSimilarLowerRecords(lowerRecord);
        let similarBlankLowerRecords = similarRows.filter(x =>  (x.lotCode == null || x.lotCode == '')
            && (x.llSerialNumber == null || x.llSerialNumber == ''));
        let totalIssuedQuantity = this.getTotalIssuedQuantityForLl(lowerRecord);
        let rowRemoved = false;
        if (totalIssuedQuantity >= lowerRecord.totalRequiredQuantity) {
            similarBlankLowerRecords.forEach(itemToRemove => {
                let indexToRemove = this.domain.tcLowerLevelList().indexOf(itemToRemove);
                if (indexToRemove > -1) {
                    this.domain.tcLowerLevelList.update(arr => { const newArr = [...arr]; newArr.splice(indexToRemove, 1); return newArr; });
                    rowRemoved = true;
                }
            });

            if (rowRemoved) {
                let firstNonBlankRow = similarRows.find(x => x.lotCode || x.llSerialNumber);
                firstNonBlankRow.isModified = true; // updateRow funciton only works if any of the lower level updated, but since we are deleting this record, there will be no trace of modification for that upper level. Thats why we are making the first non blank record as modified record.
            }
        }
    }

    getNextLowerLevelId(): number {
        let id = 1;
        this.domain.tcLowerLevelList().forEach(item => {
            if (item.id) {
                if (item.id >= id) {
                    id = item.id + 1;
                }
            }
        });
        return id;
    }

    actuallyCalculateTransaction(lowerRecord: TcLowerLevel, forIssuedQuantity: boolean, applyRowChanges: boolean): void {
        let issuedQuantity = lowerRecord.issuedQuantity ? lowerRecord.issuedQuantity : 0;

        let findBlankRowMatchingLowerLevel =() => this.domain.tcLowerLevelList().find(x => x.stepOrder == lowerRecord.stepOrder
            && x.stepOrderSub == lowerRecord.stepOrderSub
            && x.llPartNumber == lowerRecord.llPartNumber
            && x.workOrder == lowerRecord.workOrder
            && x.llUlsn == lowerRecord.llUlsn
            && x.snLowerLevelPk != lowerRecord.snLowerLevelPk
            && x.componentId == lowerRecord.componentId
            && x.llComponentBomConfigId == lowerRecord.llComponentBomConfigId
            && (x.lotCode == null || x.lotCode == '')
            && (x.llSerialNumber == null || x.llSerialNumber == ''));

        let deleteBlankRowIfExists =() => {
            let itemToRemove = findBlankRowMatchingLowerLevel();
            let indexToRemove = this.domain.tcLowerLevelList().indexOf(itemToRemove);
            if (indexToRemove > -1) {
                this.domain.tcLowerLevelList.update(arr => { const newArr = [...arr]; newArr.splice(indexToRemove, 1); return newArr; });
                deleteBlankRowIfExists();
            }
        };

        this.transactMaterialPartQuantity.set(Number(this.transactMaterialPartQuantity().toFixed(4)));

        if (this.currentLowerLevelTransactionType.transactionType === 'N') {
            lowerRecord.issuedQuantity = this.makeIssuedQuantityNull() ? null : issuedQuantity - this.transactMaterialPartQuantity();
            if (lowerRecord.issuedQuantity === 0 || lowerRecord.issuedQuantity === null) {
                this.handleLotCodeChange(lowerRecord, null);
                lowerRecord.lotCode = null;
                lowerRecord.llSerialNumber = null;
                lowerRecord.inventoryItemNumber = null;
                lowerRecord.container = null;
                lowerRecord.shelfLifeExpiration = null;
                lowerRecord.shelfLifeWipExpiration = null;
                deleteBlankRowIfExists();
                this.deleteAssociatedBlankRowIfRequiredQtyIssued(lowerRecord);
            } else if (!this.hasBlankLowerRecord(lowerRecord)
                && (this.getTotalIssuedQuantityForLl(lowerRecord) < lowerRecord.totalRequiredQuantity)) {
                let newRecord = lodash.cloneDeep(lowerRecord);
                newRecord.isModified = false;
                newRecord.isInserted = true;
                newRecord.snLowerLevelPk = 0;
                newRecord.receiverNumber = null;
                newRecord.llSerialNumber = null;
                newRecord.issuedQuantity = null;
                newRecord.inventoryItemNumber = "";
                newRecord.shelfLifeExpiration = null;
                newRecord.shelfLifeWipExpiration = null;
                newRecord.lotCode = "";
                newRecord.dateCode = "";
                newRecord.heatCode = "";
                newRecord.traceCode = "";
                newRecord.container = "";
                newRecord.id = this.getNextLowerLevelId();
                this.unconfirmLowerLevel(newRecord);
                this.domain.tcLowerLevelList.update(arr => [...arr, newRecord]);
            }
            this.transactCompleted.set(true);
            lowerRecord.isModified = true;
            this.unconfirmLowerLevel(lowerRecord);
            this.isTcLowerUpdated.set(true);
            if (this.currentSelectedTransactionModalRecord) {
                this.currentSelectedTransactionModalRecord.transactionQuantity = this.currentSelectedTransactionModalRecord.transactionQuantity + this.transactMaterialPartQuantity();
            }
            if (!forIssuedQuantity) {
                this.updateTransaction(lowerRecord, false);
                if (applyRowChanges) {
                    this.clickApplyChanges(true);
                }
                if (!this.suppressingMatAllocForInventory() && !(this.suppressHostDeAllocation == "T" && (this.selectedReasonCode() && this.selectedReasonCode().trim().length > 0))) {
                    this.createTransactOutBoundRecord(lowerRecord);
                }
            }
        } else {
            if (this.transactMaterialPartQuantity() + this.getTotalIssuedQuantityForLl(lowerRecord) < lowerRecord.totalRequiredQuantity) {
                this.updateLowerRecordTransactionRelatedField(lowerRecord, true);

                let newRecord = lodash.cloneDeep(lowerRecord);
                newRecord.isModified = false;
                newRecord.isInserted = true;
                newRecord.snLowerLevelPk = 0;
                newRecord.receiverNumber = null;
                newRecord.llSerialNumber = null;
                newRecord.issuedQuantity = null;
                newRecord.inventoryItemNumber = "";
                newRecord.shelfLifeExpiration = null;
                newRecord.shelfLifeWipExpiration = null;
                newRecord.lotCode = "";
                newRecord.dateCode = "";
                newRecord.heatCode = "";
                newRecord.traceCode = "";
                newRecord.container = "";
                newRecord.id = this.getNextLowerLevelId();
                this.unconfirmLowerLevel(newRecord);
                this.domain.tcLowerLevelList.update(arr => [...arr, newRecord]);
            } else if (this.getTotalIssuedQuantityForLl(lowerRecord) >= lowerRecord.totalRequiredQuantity) {
                let newRecord = lodash.cloneDeep(lowerRecord);
                newRecord.isModified = false;
                newRecord.isInserted = true;
                newRecord.snLowerLevelPk = 0;
                newRecord.id = this.getNextLowerLevelId();
                newRecord.issuedQuantity = this.transactMaterialPartQuantity();
                this.updateLowerRecordTransactionRelatedField(newRecord, false);
                this.domain.tcLowerLevelList.update(arr => [...arr, newRecord]);
            } else {
                this.updateLowerRecordTransactionRelatedField(lowerRecord, true);
            }

            if (this.currentSelectedTransactionModalRecord) {
                this.currentSelectedTransactionModalRecord.transactionQuantity = this.currentSelectedTransactionModalRecord.transactionQuantity - this.transactMaterialPartQuantity();
            }
            this.transactCompleted.set(true);
            this.isTcLowerUpdated.set(true);
            if (!forIssuedQuantity) {
                this.deleteAssociatedBlankRowIfRequiredQtyIssued(lowerRecord);
                this.updateTransaction(lowerRecord);
                if (applyRowChanges) {
                    this.clickApplyChanges(true);
                }
                if (!this.suppressingMatAllocForInventory() && !(this.suppressHostDeAllocation == "T" && (this.selectedReasonCode() && this.selectedReasonCode().trim().length > 0))) {
                    this.createTransactOutBoundRecord(lowerRecord);
                }
            }
        }
        this.updateTotalIssuedQuantities();
        if (applyRowChanges) {
            this.savedInventoryItemData = null;
        }
        //this.clearTransactionPromptField();
    }

    updateLowerRecordTransactionRelatedField(lowerRecord: TcLowerLevel, addCurrentTransaction: boolean): void {
        if (this.savedInventoryItemData) {
            this.handleLotCodeChange(lowerRecord, this.savedInventoryItemData.lotCode);
            lowerRecord.lotCode = this.savedInventoryItemData.lotCode;
            lowerRecord.inventoryItemNumber = this.savedInventoryItemData.inventoryItemNumber;
            lowerRecord.container = this.savedInventoryItemData.container;
            lowerRecord.shelfLifeExpiration = this.savedInventoryItemData.shelfLifeExpirationDate;
            lowerRecord.shelfLifeWipExpiration = this.savedInventoryItemData.shelfLifeWipExpirationDate;
        } else {
            lowerRecord.container = null;
        }
        if (addCurrentTransaction) {
            lowerRecord.issuedQuantity = (lowerRecord.issuedQuantity ? lowerRecord.issuedQuantity : 0) + this.transactMaterialPartQuantity() ;
        }
        if (this.currentSelectedTransactionModalRecord) {
            let newLotCode, newLlSerialNumber;

            if (this.userData.businessUnitObj.materialTransaction === 'T' &&  this.userData.businessUnitObj.gBusinessUnitExt.hostMatConsumption  === 'P') {
                newLotCode = this.selectedLotCode() ? this.selectedLotCode() : lowerRecord.lotCode;
                newLlSerialNumber = this.selectedSerialNumber() ? this.selectedSerialNumber() : lowerRecord.llSerialNumber;
            } else {
                newLotCode = this.currentSelectedTransactionModalRecord.lotNumber ? this.currentSelectedTransactionModalRecord.lotNumber : lowerRecord.lotCode;
                newLlSerialNumber = this.currentSelectedTransactionModalRecord.serialnum ? this.currentSelectedTransactionModalRecord.serialnum : lowerRecord.llSerialNumber;
            }
            this.handleLotCodeChange(lowerRecord, newLotCode);
            lowerRecord.lotCode = newLotCode;
            this.handleLlSerialNumberChange(lowerRecord, newLlSerialNumber);
            lowerRecord.llSerialNumber = newLlSerialNumber;
            if (!this.appliedThroughInventoryItemNumber) {
                lowerRecord.shelfLifeExpiration = this.currentSelectedTransactionModalRecord.expirationDate ? this.currentSelectedTransactionModalRecord.expirationDate : lowerRecord.shelfLifeExpiration;
            }
            lowerRecord.llPartRevision =  this.currentSelectedTransactionModalRecord ? this.currentSelectedTransactionModalRecord.partRevision
                : lowerRecord.llPartRevision;
        }
        if (this.selectedSerialNumber()) {
            this.handleLlSerialNumberChange(lowerRecord, this.selectedSerialNumber());
            lowerRecord.llSerialNumber = this.selectedSerialNumber();
            this.selectedSerialNumber.set(null);
        }
        if (!lowerRecord.isInserted) {
            lowerRecord.isModified = true;
        }
        this.unconfirmLowerLevel(lowerRecord);
    }

    clearTransactionPromptField(): void {
        this.clearTransactMaterialLotCodedata();
        this.clearTransactMaterialSerialLotCodeData();
        this.clearInventoryItemNumberdata();
    }

    transactMaterialModalClickTransact(): void {
        if (isNullOrEmptyString( this.lowerLevelTransactionType())) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_TRANSACTION_TYPE"), MESSAGE_DIALOG_BOX.OK);
        } else {
            if (!this.transactMaterialModalTransactionQuantity || this.transactMaterialModalTransactionQuantity == 0) {
                this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_A_TRANSACTION_QUANTITY'), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.currentLowerLevelTransactionType = this.lowerLevelTransactionTypeList.find(row => {
                    return row.allocStatus === this.lowerLevelTransactionType();
                });
                if (this.currentLowerRecord().traceByInventoryItemNumber == 'T' &&
                    !this.isValidInventoryStatusForPositiveTransactionType()) {
                    return;
                }
                let remainingContainerQty = (this.tempInventoryGridData as TCMInventoryListFindFormRecordDTO).remainingContainerQty;
                if (!isNullOrEmptyZeroAsNotNull(remainingContainerQty)
                    && this.currentLowerLevelTransactionType.transactionType === "P"
                    && (this.transactMaterialModalTransactionQuantity > remainingContainerQty)) {
                        this.messageDialogBoxService.show(this.getVariMessage("QTY_TO_ALLOCATE_IS_GREATER_THAN_REMAINING_QTY_CONTINUE"),
                            MESSAGE_DIALOG_BOX.YESNO).then((response) => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                this.checkLifeWarningsBeforeTransact();
                            } else {
                                this.focusId = "transactMaterialModalTransactionQuantity";
                                setTimeout(() => {
                                    $('#' + this.focusId).trigger("focus");
                                }, 200);
                            }
                        });

                } else {
                    this.checkLifeWarningsBeforeTransact();
                }
            }
        }
    }

    continueTransactMaterialModalClickTransact(): void {
        this.applyTraceability(this.currentSelectedTransactionModalRecord);
        this.transactMaterialModalClickTransactMain();
    }

    checkLifeWarningsBeforeTransact(): void {
        const isPositiveTransaction = this.currentLowerLevelTransactionType?.transactionType !== 'N';

        // REQ-2.4: Hard block — Positive transaction with expired Mechanical Life
        if (isPositiveTransaction && this.transactModalMechanicalLifeIsExpired) {
            this.messageDialogBoxService.show(this.transactModalMechanicalLifeWarning, MESSAGE_DIALOG_BOX.OK);
            return;
        }

        // REQ-3.4: Hard block — Positive transaction with expired Shelf Life
        if (isPositiveTransaction && this.transactModalShelfLifeIsExpired) {
            this.messageDialogBoxService.show(this.transactModalShelfLifeWarning, MESSAGE_DIALOG_BOX.OK);
            return;
        }

        // REQ-1.2 / REQ-1.4: Handling Life soft confirmation (warning and expired both require Yes/No)
        this.checkHandlingLifeWarningConfirmation(() => {
            // REQ-2.2: Mechanical Life soft confirmation (only for warning, not expired)
            this.checkMechanicalLifeWarningConfirmation(() => {
                // REQ-3.2: Shelf Life soft confirmation (only for near-expiration, not expired)
                this.checkShelfLifeWarningConfirmation(() => {
                    this.continueTransactMaterialModalClickTransact();
                });
            });
        });
    }

    checkHandlingLifeWarningConfirmation(onContinue: () => void): void {
        if (this.transactModalHandlingLifeWarning) {
            const confirmMsg = this.transactModalHandlingLifeWarning + ' ' + this.getVariMessage('DO_YOU_WISH_TO_CONTINUE');
            this.messageDialogBoxService.show(confirmMsg, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response === MESSAGE_DIALOG_BOX.YES) {
                    onContinue();
                }
            });
        } else {
            onContinue();
        }
    }

    checkMechanicalLifeWarningConfirmation(onContinue: () => void): void {
        // Expired + Positive is already hard-blocked above; Expired + Negative proceeds without confirmation
        if (this.transactModalMechanicalLifeWarning && !this.transactModalMechanicalLifeIsExpired) {
            const confirmMsg = this.transactModalMechanicalLifeWarning + ' ' + this.getVariMessage('DO_YOU_WISH_TO_CONTINUE');
            this.messageDialogBoxService.show(confirmMsg, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response === MESSAGE_DIALOG_BOX.YES) {
                    onContinue();
                }
            });
        } else {
            onContinue();
        }
    }

    checkShelfLifeWarningConfirmation(onContinue: () => void): void {
        // Expired + Positive is already hard-blocked above; Expired + Negative proceeds without confirmation
        if (this.transactModalShelfLifeWarning && !this.transactModalShelfLifeIsExpired) {
            const confirmMsg = this.transactModalShelfLifeWarning + ' ' + this.getVariMessage('DO_YOU_WISH_TO_CONTINUE');
            this.messageDialogBoxService.show(confirmMsg, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response === MESSAGE_DIALOG_BOX.YES) {
                    onContinue();
                }
            });
        } else {
            onContinue();
        }
    }

    formatTransactWarningDate(date: Date): string {
        return date.toLocaleString('en-US', {
            month: '2-digit', day: '2-digit', year: 'numeric',
            hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
        });
    }

    checkAllocationPrompt() {
        if (this.suppressHostDeAllocation == 'F') {
            this.transactMaterialModalClickTransact();
        } else {
            this.selectedReasonCode.set("");
            showModal("#selectReasonCode");
        }
    }

    selectReasonCodeOKClick() {
        if (!this.selectedReasonCode() || (this.selectedReasonCode() && this.selectedReasonCode().trim().length == 0)) {
            let reasonCodeMsg = this.getVariMessage("SELECT_REASON_CODE");
            this.messageDialogBoxService.show(reasonCodeMsg, MESSAGE_DIALOG_BOX.OK);
        } else {
            hideModal("#selectReasonCode");
            this.transactMaterialModalClickTransact();
        }
    }

    selectReasonCodeCancelClick() {
        this.selectedReasonCode.set("");
        hideModal("#selectReasonCode");
    }

    openInventoryItemNumberPrompt(): void {
        this.hasInventoryNumber.set(true);
        this.originalLowerTcInventoryItemNumber.set(this.currentLowerRecord().inventoryItemNumber);
        if (!isNullOrEmpty(this.currentLowerRecord().inventoryItemNumber)) {
            this.selectedInventoryItemNumber.set(this.currentLowerRecord().inventoryItemNumber);
            showModal('#inventoryItemNumberPrompt');
            setTimeout(() => {
                this.prepareTempInventoryItemDataOnBlur(this.currentLowerRecord().llPartNumber);
            }, 100);
        } else {
            this.selectedInventoryItemNumber.set(null);
            this.clearInventoryItemNumberdata();
            this.focusElementById("selectedInventoryItemNumber");
            showModal('#inventoryItemNumberPrompt');
        }
    }

    clearInventoryItemNumberdata(): void {
        this.savedInventoryItemData = null;
        this.tempInventoryItemData = {};
        this.tempshelfLifeDaysWip.set(null);
        this.isDateContainerOpenedEdit.set(false);
        $("#shelfLifeExpiration").css("color", "black");
        $("#shelfLifeWIPExpiration").css("color", "black");
        this.transactModalHandlingLifeWarning = null;
        this.transactModalMechanicalLifeWarning = null;
        this.transactModalShelfLifeWarning = null;
        this.transactModalHandlingLifeIsExpired = false;
        this.transactModalMechanicalLifeIsExpired = false;
        this.transactModalShelfLifeIsExpired = false;
    }

    openTransactMaterialLotCodePrompt(): void {
        this.hasSelectedLotCode = true;

        if (!isNullOrEmpty(this.currentLowerRecord().lotCode)) {
            this.selectedLotCode.set(this.currentLowerRecord().lotCode);
            this.selectInput("selectedTransactMaterialLotCode");
        } else {
            this.focusElementById("selectedTransactMaterialLotCode");
        }

        showModal('#transactMaterialLotCodePrompt');
    }

    clearTransactMaterialLotCodedata(): void {
        this.selectedLotCode.set(null);
        this.hasSelectedLotCode = false;
        this.hasInventoryNumber.set(false);
        this.suppressingMatAllocForInventory.set(false);
    }

    isNull(field: any): boolean {
        return (field == null || field == '' || field == undefined);
    }

    processInventoryItem(inventoryItem: TCMInventoryListFindFormRecordDTO): void {
        this.overrideInv = true;
        this.showDetailsForQty.set(true);
        this.savedInventoryItemData = null;
        this.tempInventoryGridData = inventoryItem;
        let params: ItemMasterRequestDTO = {
            "businessUnit": this.currentLowerRecord().businessUnit,
            "partNumber":   this.currentLowerRecord().llPartNumber
        };
        this.shopFloorExecutionService.getItemMaster(params).subscribe(result =>{
            this.tempInventoryGridData = inventoryItem;
            let itemMaster = result.itemMaster;
            const now = new Date();
            this.transactModalHandlingLifeWarning = null;
            this.transactModalMechanicalLifeWarning = null;
            this.transactModalShelfLifeWarning = null;
            this.transactModalHandlingLifeIsExpired = false;
            this.transactModalMechanicalLifeIsExpired = false;
            this.transactModalShelfLifeIsExpired = false;

            // REQ-1.3 / REQ-1.1: Handling Life — expired takes precedence over warning (REQ-1.3.1)
            // remainingHandlingLifeMinutes <= 0 is the definitive "expired" signal (avoids timezone-mismatch on handlingLifeExpirationDate)
            const remainingHandlingMins = this.tempInventoryItemData?.remainingHandlingLifeMinutes != null
                ? +(this.tempInventoryItemData.remainingHandlingLifeMinutes)
                : null;
            // Determine expiration date for display — prefer stored date, fall back to computing from minutes
            const hlExpDate: Date = this.tempInventoryItemData?.handlingLifeExpirationDate
                ? new Date(this.tempInventoryItemData.handlingLifeExpirationDate as string)
                : (remainingHandlingMins != null
                    ? new Date(now.getTime() + remainingHandlingMins * 60 * 1000)
                    : null);
            if (remainingHandlingMins != null && remainingHandlingMins <= 0) {
                // Explicitly expired based on remaining minutes — use for decision; use hlExpDate for display
                this.transactModalHandlingLifeIsExpired = true;
                this.transactModalHandlingLifeWarning = this.getVariMessage('HANDLING_LIFE_EXPIRATION_DATE_HAS_EXPIRED')
                    .replace('%1%', hlExpDate ? this.formatTransactWarningDate(hlExpDate) : '');
            } else if (hlExpDate) {
                if (hlExpDate <= now) {
                    this.transactModalHandlingLifeIsExpired = true;
                    this.transactModalHandlingLifeWarning = this.getVariMessage('HANDLING_LIFE_EXPIRATION_DATE_HAS_EXPIRED')
                        .replace('%1%', this.formatTransactWarningDate(hlExpDate));
                } else if (!this.isNull(itemMaster.handlingLifeWarningMinutes)) {
                    const hlWarningThreshold = new Date(now.getTime() + itemMaster.handlingLifeWarningMinutes * 60 * 1000);
                    if (hlExpDate < hlWarningThreshold) {
                        this.transactModalHandlingLifeWarning = this.getVariMessage('HANDLING_LIFE_EXPIRATION_DATE_LESS_THAN_WARNING_MINUTES')
                            .replace('%1%', this.formatTransactWarningDate(hlExpDate))
                            .replace('%2%', itemMaster.handlingLifeWarningMinutes.toString());
                    }
                }
            }

            // REQ-2.3 / REQ-2.1: Mechanical Life — expired takes precedence over warning (REQ-2.3.1)
            const remainingRoomMins = inventoryItem.remainingRoomMinutes != null
                ? +(inventoryItem.remainingRoomMinutes)
                : (this.tempInventoryItemData?.remainingRoomMinutes != null
                    ? +(this.tempInventoryItemData.remainingRoomMinutes)
                    : null);
            if (remainingRoomMins !== null) {
                const remainingMs = remainingRoomMins * 60 * 1000;
                const mlExpDate = new Date(now.getTime() + remainingMs);
                if (remainingRoomMins <= 0) {
                    this.transactModalMechanicalLifeIsExpired = true;
                    this.transactModalMechanicalLifeWarning = this.getVariMessage('MECHANICAL_LIFE_EXPIRATION_DATE_HAS_EXPIRED')
                        .replace('%1%', this.formatTransactWarningDate(mlExpDate));
                } else if (!this.isNull(itemMaster.roomLifeWarningMinutes) && itemMaster.roomLifeWarningMinutes > remainingRoomMins) {
                    this.transactModalMechanicalLifeWarning = this.getVariMessage('MECHANICAL_LIFE_EXPIRATION_DATE_IS_LESS_THAN_MECHANICAL_LIFE_WARNING_MINUTES')
                        .replace('%1%', this.formatTransactWarningDate(mlExpDate))
                        .replace('%2%', itemMaster.roomLifeWarningMinutes.toString());
                }
            }

            // REQ-3.3 / REQ-3.1: Shelf Life — expired takes precedence over near-expiration (REQ-3.3.1)
            if (!this.isNull(inventoryItem.shelfLifeExpirationDate)) {
                const slExpDate = new Date(inventoryItem.shelfLifeExpirationDate);
                const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                if (slExpDate < todayMidnight) {
                    this.transactModalShelfLifeIsExpired = true;
                    this.transactModalShelfLifeWarning = this.getVariMessage('SHELF_LIFE_EXPIRATION_DATE_IS_LESS_THAN_CURRENT_DATE')
                        .replace('%1%', this.formatTransactWarningDate(slExpDate));
                } else if (!this.isNull(itemMaster.shelfLifeWarningDays)) {
                    const slWarningDate = new Date(todayMidnight.getTime());
                    slWarningDate.setDate(slWarningDate.getDate() + itemMaster.shelfLifeWarningDays);
                    if (slExpDate < slWarningDate) {
                        this.transactModalShelfLifeWarning = this.getVariMessage('SHELF_LIFE_EXPIRED_OR_NEAR_EXPIRATION')
                            .replace('%1%', this.formatTransactWarningDate(slExpDate));
                    }
                }
            }

            this.continueTransaction();
        });
    }

    async selectInventoryItemNumber(): Promise<void> {
        if (isNullOrEmpty(this.selectedInventoryItemNumber()) && this.userData.businessUnitObj.materialTransaction == 'T' && this.userData.businessUnitObj.gBusinessUnitExt.hostMatConsumption == 'P') {
            this.messageDialogBoxService.show(this.lang().AN_INVENTORY_NUMBER_IS_REQUIRED_TO_BE_ENTERED, MESSAGE_DIALOG_BOX.OK).then(() => {
                this.openInventoryItemNumberPrompt();
                super.doFocus("#selectedInventoryItemNumber");
            });
            return;
        }

        if (isNullOrEmpty(this.selectedInventoryItemNumber())) {
            this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_A_VALID_INVENTORY_ITEM_NUMBER_BEFORE_CONTINUING'), MESSAGE_DIALOG_BOX.OK).then(() => {
                showModal('#inventoryItemNumberPrompt');
            });
            return;
        }

        let workOrderAllocationParams : TcmInventoryWorkOrderDataDTO = {
            "workOrder": this.woNumber()
        };
        const { message: msg } = await firstValueFrom(this.shopFloorExecutionService.checkWorkOrderAllocationStatus(workOrderAllocationParams));
        if (msg == "WORK_ORDER_CONTAINS_NON_OUT_TRANSACTIONS") {
            const choice = await this.showMessageBox(msg, MESSAGE_DIALOG_BOX.OKCONTINUE);
            if (choice == MESSAGE_DIALOG_BOX.OK) {
                return;
            }
            this.hasNonOutMaterial = true;
        } else if (msg) {
            this.showMessageBox(msg, MESSAGE_DIALOG_BOX.OK);
            return;
        }

        const params: TCMInventoryFindFormQueryRequestDTO = {
            "inventoryItemNumber": this.selectedInventoryItemNumber()
        };
        const data = await firstValueFrom( this.shopFloorExecutionService.findInventoryItemNumberList(params));
        if (data.message) {
            this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let inventoryList = data.inventoryList ? data.inventoryList : [];
        if (!inventoryList?.length) {
            this.messageDialogBoxService.show(this.getVariMessage('CANNOT_FIND_IIN'), MESSAGE_DIALOG_BOX.OK);
        }
        let pnList = inventoryList.map(item => item.partNumber);
        if (pnList.indexOf(this.currentLowerRecord().llPartNumber) == -1) {
            this.messageDialogBoxService.show(this.getVariMessage('PN_ON_IIN_NOT_MATCH_SELECTED'), MESSAGE_DIALOG_BOX.OK).then(() => {
                this.openInventoryItemNumberPrompt();
            });
            return;
        }

        let transOut = false;
        for (let row of inventoryList) {
            if (row.status == "OUT") {
                transOut = true;
            }
        }
        await this.isInventoryStatusValidForTransact(transOut);
        if (this.selectedInventoryItemNumber() != this.originalLowerTcInventoryItemNumber()) {
            this.duplicateInventoryValidated.set(true);
            const validInventory = await this.validateDuplicateInventoryItemNumber(inventoryList);
            if (validInventory) {
                this.continueSelectInventoryItemNumber(inventoryList);
            }
        } else {
            this.duplicateInventoryValidated.set(false);
            this.continueSelectInventoryItemNumber(inventoryList);
        }
    }

    isInventoryStatusValidForTransact(transOut: boolean) {
        if (!transOut) {
            this.hasNonOutMaterial = true;
            return this.messageDialogBoxService.show(this.getVariMessage('INVENTORY_NOT_OUT_STATUS_ONLY_NEGATIVE_ALLOCATIONS_ALLOWED'), MESSAGE_DIALOG_BOX.OK);
        } else {
            return Promise.resolve();
        }
    }

    validateDuplicateInventoryItemNumber(inventoryList?: TCMInventoryListFindFormRecordDTO[]): Promise<boolean> {
        let params: ValidateInventoryForSingleUseItemNumberRequestDTO = {
            "inventoryItemNumber": this.tempInventoryItemData.inventoryItemNumber,
            "partNumber":          this.tempInventoryItemData.partNumber,
            "businessUnit":        this.currentLowerRecord().businessUnit
        };

        return firstValueFrom(this.shopFloorExecutionService.validateLowerTcForSingleUseItemNumber(params)).then(data => {
            let isSelectedInventoryDuplicateCheckPassed = false;
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else if (data.duplicateInventoryForSingleUseItemNumberList && data.duplicateInventoryForSingleUseItemNumberList.length > 0) {
                this.duplicateInventoryModalGridData = data.duplicateInventoryForSingleUseItemNumberList;
                this.duplicateInventoryModalGridConfig = this.getDuplicateInventoryWarningGridConfig();
                this.warningMessage.set(this.getVariMessage(' DUPLICATE_SINGLE_USE_INVENTORY_ITEM_NUMBER_FOUND_IN_TRACEABLE_CONFIGURATION').replace('%1%', this.currentLowerRecord().inventoryItemNumber));
                this.pendingInventoryListAfterDuplicateWarning = inventoryList ?? [];
                showModal("#duplicateInventoryWarningModalForTCLower");
            } else {
                isSelectedInventoryDuplicateCheckPassed = true;
            }
            return isSelectedInventoryDuplicateCheckPassed;
        });
    }

    continueSelectInventoryItemNumber(inventoryList: TCMInventoryListFindFormRecordDTO[]): void {
        let params: ItemMasterRequestDTO = {
            "businessUnit": this.currentLowerRecord().businessUnit,
            "partNumber":   this.currentLowerRecord().llPartNumber
        };
        this.shopFloorExecutionService.getItemMaster(params)
            .subscribe(result => {
                this.lowerItemMaster = result.itemMaster;
                this.suppressingMatAllocForInventory.set((result.itemMaster && result.itemMaster.suppressMatAllocToHost == 'T') ? true : false);
                // Populate tempInventoryItemData to get handlingLifeExpirationDate (not in find form DTO)
                let invParams: TCMInventoryFindFormQueryRequestDTO = {
                    "inventoryItemNumber": inventoryList[0].inventoryItemNumber,
                    "partNumber":          this.currentLowerRecord().llPartNumber
                };
                this.shopFloorExecutionService.getInventoryList(invParams).subscribe(invData => {
                    if (invData.inventoryList && invData.inventoryList.length > 0) {
                        this.tempInventoryItemData = invData.inventoryList[0];
                        if (invData.handlingLifeExpirationDate) {
                            this.tempInventoryItemData.handlingLifeExpirationDate = invData.handlingLifeExpirationDate;
                        }
                    }
                    this.processInventoryItem(inventoryList[0]);
                });
            });
    }

    checkAndPrepInventoryItemDataOnBlur(): void {
        if (this.inventoryCheckCalledInternally()) {
            this.inventoryCheckCalledInternally.set(false);
            return;
        }
        this.prepareTempInventoryItemDataOnBlur();
    }

    prepareTempInventoryItemDataOnBlur(llPartNumber?: string): void {
        llPartNumber =  llPartNumber ? llPartNumber : this.currentLowerRecord().llPartNumber;
        this.clearInventoryItemNumberdata();
        if (!isNullOrEmpty(this.selectedInventoryItemNumber())) {
            let params: TCMInventoryFindFormQueryRequestDTO = {
                "inventoryItemNumber":  this.selectedInventoryItemNumber(),
                "partNumber":           llPartNumber
            };
            this.populateValuesForInactiveInventory(false);
            this.shopFloorExecutionService.getInventoryList(params).subscribe(data => {
                if (data.inventoryList && data.inventoryList.length > 0) {
                    this.tempInventoryItemData = data.inventoryList[0];
                    if(data.handlingLifeExpirationDate){
                        this.tempInventoryItemData.handlingLifeExpirationDate = data.handlingLifeExpirationDate;
                    }
                    if (this.tempInventoryItemData.rStatus == "I") {
                        let warnMessage = this.getVariMessage("INVENTORY_ITEM_NUMBER_INACTIVE_ONLY_NEGATIVE_TRANSACTIONS_ALLOWED");
                        this.messageDialogBoxService.show(warnMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                this.populateValuesForInactiveInventory(true);
                                this.continuePrepareTempInventoryItemDataOnBlur();
                            } else {
                                this.selectedInventoryItemNumber.set(null);
                                this.clearInventoryItemNumberdata();
                            }
                        });
                    } else {
                        this.continuePrepareTempInventoryItemDataOnBlur();
                    }
                }
            });
        }
    }

    populateValuesForInactiveInventory(isInactive: boolean): void {
        this.isInactiveInventoryItemNumber = isInactive;
        this.disableToalQtyToAllocate.set(isInactive);
    }

    continuePrepareTempInventoryItemDataOnBlur(): void {
        this.tempInventoryItemData.dateContainerOpened = frmtDateToDate(this.tempInventoryItemData.dateContainerOpened);

        if (this.tempInventoryItemData.inventoryStatusType == 'OUT'
            && !isNullOrUndefined(this.tempInventoryItemData.remainingHandlingLifeMinutes)
            && !isNullOrUndefined(this.tempInventoryItemData.handlingLifeWarningMinutes)
            && this.tempInventoryItemData.remainingHandlingLifeMinutes < this.tempInventoryItemData.handlingLifeWarningMinutes) {
            this.tempInventoryItemData.validationFailMessage = this.getVariMessage("THE_REMAINING_HANDLING_LIFE_MINUTES_LESS_THAN_THE_HANDLING_LIFE_WARNING_MINUTES")
                                                                .replace("%1%", this.tempInventoryItemData.remainingHandlingLifeMinutes.toString())
                                                                .replace("%2%", this.tempInventoryItemData.handlingLifeWarningMinutes.toString());
        }

        this.shopFloorExecutionService.getCurrentDBTime().subscribe(result => {
            if (!isNullOrEmpty(this.tempInventoryItemData.shelfLifeExpirationDate) && new Date(result.currentDate).setHours(0, 0, 0, 0) > new Date(this.tempInventoryItemData.shelfLifeExpirationDate).getTime()) {
                $("#shelfLifeExpiration").css("color", "red");
            }

            if (!isNullOrEmpty(this.tempInventoryItemData.shelfLifeWipExpirationDate)) {
                if (new Date(result.currentDate) > new Date(this.tempInventoryItemData.shelfLifeWipExpirationDate)) {
                    $("#shelfLifeWIPExpiration").css("color", "red");
                }
            }

            if (isNullOrEmpty(this.tempInventoryItemData.shelfLifeWipExpirationDate) || isNullOrEmpty(this.tempInventoryItemData.dateContainerOpened)) {
                let params = {
                    "businessUnit": this.tempInventoryItemData.businessUnit,
                    "partNumber":   this.tempInventoryItemData.partNumber
                };
                this.shopFloorExecutionService.getItemMaster(params).subscribe(result =>{
                    if (result && result.itemMaster) {
                        let itemMaster = result.itemMaster;
                        if (itemMaster.shelfLifeDaysWip && itemMaster.shelfLifeDaysWip > 0) {
                            this.tempshelfLifeDaysWip.set(itemMaster.shelfLifeDaysWip);
                            this.tempInventoryItemData.dateContainerOpened = new Date().toLocaleString();
                            this.tempInventoryItemData.shelfLifeWipExpirationDate = new Date();
                            this.tempInventoryItemData.shelfLifeWipExpirationDate.setDate(this.tempInventoryItemData.shelfLifeWipExpirationDate.getDate() + this.tempshelfLifeDaysWip());
                            this.tempInventoryItemData.dateContainerOpened = frmtDateToDate(this.tempInventoryItemData.dateContainerOpened);
                            this.isDateContainerOpenedEdit.set(true);
                            this.tempInventoryItemData.containerOpened = 'T';

                        }
                    }
                    setTimeout(() => {
                        $('#inventoryItemNumberOk').focus();
                    }, 100);
                });
            } else {
                setTimeout(() => {
                    $('#inventoryItemNumberOk').focus();
                }, 100);
            }
        });
    }

    async selectTransactMaterialLotCode(): Promise<void> {
        if (isNullOrEmpty(this.selectedLotCode()) && this.userData.businessUnitObj.materialTransaction == 'T' && this.userData.businessUnitObj.gBusinessUnitExt.hostMatConsumption == 'P') {
            this.messageDialogBoxService.show(this.lang().A_LOT_CODE_IS_REQUIRED_TO_BE_ENTERED, MESSAGE_DIALOG_BOX.OK).then(() => {
                this.openTransactMaterialLotCodePrompt();
                super.doFocus("#selectedTransactMaterialLotCode");
            });
            return;
        }

        let rowdata = this.currentLowerRecord();
        rowdata.validateLotCode = !rowdata.lotCode || this.selectedLotCode() != rowdata.lotCode;
        let shouldContinue = true;
        if (rowdata.validateLotCode) {
            const savedLotCode = rowdata.lotCode;
            rowdata.lotCode = this.selectedLotCode();
            rowdata.validateLotCode = true;
            rowdata.isModified = true;
            shouldContinue = await this.tcDetailService.validateChanges(this);
            rowdata.lotCode = savedLotCode;
            rowdata.validateLotCode = false;
            rowdata.isModified = false;
        }
        if (shouldContinue) {
            this.appliedThroughInventoryItemNumber = false;
            this.actualOpenTransactMaterialModal(this.selectedLotCode());
            hideModal('#transactMaterialLotCodePrompt');
        }
    }

    dateContainerOpenedChanged(): void {
        if (!isNullOrEmpty(this.tempInventoryItemData.dateContainerOpened) && !isNullOrEmpty(this.tempshelfLifeDaysWip())) {
            const expirationDate = new Date(this.tempInventoryItemData.shelfLifeWipExpirationDate);
            const openedDate = new Date(this.tempInventoryItemData.dateContainerOpened);
            expirationDate.setDate(openedDate.getDate() + this.tempshelfLifeDaysWip());
            this.tempInventoryItemData.shelfLifeWipExpirationDate = expirationDate;
        }
    }

    openTransactMaterialSerialLotCodePrompt(): void {
        this.selectedSerialNumber.set(this.currentLowerRecord().llSerialNumber);
        this.hasSelectedLotCode = true;
        this.selectedLotCodeDisabled.set(true);
        this.selectedSerialNumberChanged().then(() => {
            showModal('#transactMaterialSerialLotCodePrompt');
            this.selectInput("selectedTransactMaterialSerialNumber");
        });
    }

    selectedSerialNumberChanged(): Promise<void> {
        if (this.currentLowerRecord()?.llPartNumber) {
            let params: TraceableConfigurationLotCodeRequestDTO = {
                "serialNumber": this.selectedSerialNumber(),
                "partNumber":   this.currentLowerRecord().llPartNumber,
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.shopFloorExecutionService.lookupLotCode(params, true)).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else if (lodash.size(data.lotCodes)) {
                    this.selectedLotCodeDisabled.set(true);
                    this.selectedLotCode.set(data.lotCodes[0]);
                } else {
                    this.selectedLotCodeDisabled.set(this.currentLowerRecord().traceByLotCode != 'T');
                    this.selectedLotCode.set(null);
                }
            });
        } else {
            this.selectedLotCodeDisabled.set(true);
            this.selectedLotCode.set(null);
            return Promise.resolve();
        }
    }

    clearTransactMaterialSerialLotCodeData(): void {
        this.selectedSerialNumber.set(null);
        this.selectedLotCode.set(null);
        this.selectedLotCodeDisabled.set(true);
    }

    async selectTransactMaterialSerialLotCode(): Promise<void> {
        if (isNullOrEmpty(this.selectedSerialNumber()) && this.userData.businessUnitObj.materialTransaction == 'T' && this.userData.businessUnitObj.gBusinessUnitExt.hostMatConsumption == 'P') {
            this.messageDialogBoxService.show(this.lang().A_SERIAL_NUMBER_IS_REQUIRED_TO_BE_ENTERED, MESSAGE_DIALOG_BOX.OK).then(() => {
                this.openTransactMaterialSerialLotCodePrompt();
                super.doFocus("#selectedTransactMaterialSerialNumber");
            });
            return;
        }

        if ((this.snSetup.cnfgLSnValidate != 'O' && this.snSetup.cnfgLSnValidate != 'N') && !this.selectedSerialNumber()) {
            this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_SERIAL_NUMBER'), MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    $('#selectedTransactMaterialSerialNumber').focus();
                }, 100);
            });
            return;
        }

        let rowdata = this.currentLowerRecord();
        rowdata.validateSerialNumber = !rowdata.llSerialNumber || this.selectedSerialNumber() != rowdata.llSerialNumber;
        rowdata.validateLotCode = !this.selectedLotCodeDisabled() &&
            (!rowdata.lotCode || this.selectedLotCode() != rowdata.lotCode);
        let shouldContinue = true;
        if (rowdata.validateSerialNumber || rowdata.validateLotCode) {
            const savedLlSerialNumber = rowdata.llSerialNumber;
            const savedLotCode = rowdata.lotCode;
            rowdata.llSerialNumber = this.selectedSerialNumber();
            rowdata.lotCode = this.selectedLotCode();
            rowdata.isModified = true;
            shouldContinue = await this.tcDetailService.validateChanges(this);
            rowdata.llSerialNumber = savedLlSerialNumber;
            rowdata.lotCode = savedLotCode;
            rowdata.validateSerialNumber = false;
            rowdata.validateLotCode = false;
            rowdata.isModified = false;
        }
        if (shouldContinue) {
            this.appliedThroughInventoryItemNumber = false;
            this.actualOpenTransactMaterialModal(this.selectedLotCode());
            hideModal('#transactMaterialSerialLotCodePrompt');
        }
    }

    selectLowerRecordIssuedQuantityById (id: number): void {
        setTimeout(() => {
            let dataGrid = this.tcLowerLevelGrid().getGridInstance();
            let rowIndex = dataGrid.getRowIndexByKey(id);
            let cellElement = dataGrid.getCellElement(rowIndex, "issuedQuantity");
            dataGrid.focus(cellElement);
            dataGrid.editCell(rowIndex, "issuedQuantity");
        }, 250);
    }

    prepareIssuedQuantityChanges(): Promise<boolean> {
        return new Promise<boolean>((resolve) => {
            let newIssuedQuantityMap = new Map();
            this.issuedQuantityMap.forEach((entry, id) => {
                entry.reached = false;
            });
            let prepareIssuedQuantityLoop =() => {
                let continuing = true;
                this.issuedQuantityMap.forEach((entry, id) => {
                    if (continuing && !entry.reached) {
                        let issuedQuantityChange = (entry.lowerRecord.issuedQuantity ? entry.lowerRecord.issuedQuantity : 0) - (entry.oldIssuedQuantity ? entry.oldIssuedQuantity : 0);
                        entry.issuedQuantityChange = getToFixedOrIntegerValue(issuedQuantityChange, 4);
                        if (entry.issuedQuantityChange >= 0) {
                            entry.lowerLevelTransactionType = this.getDefaultForNewAlloc();
                        } else {
                            entry.lowerLevelTransactionType = this.getNegativeAlloc();
                        }
                        if (entry.issuedQuantityChange != 0 && entry.lowerLevelTransactionType) {
                            newIssuedQuantityMap.set(id, entry);
                        }
                        if (entry.issuedQuantityChange + entry.oldIssuedQuantity < 0) {
                            let message = this.getVariMessage('CANNOT_DEALLOCATE_MORE_MATERIAL_THAN_HAS_BEEN_ISSUED');
                            this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.selectLowerRecordIssuedQuantityById(id);
                            });
                            continuing = false;
                            resolve(false);
                        } else if (entry.issuedQuantityChange > 0) {
                            if (this.getTotalIssuedQuantityForLl(entry.lowerRecord) > entry.lowerRecord.llQuantity) {
                                if (entry.lowerRecord.tcmOverConsumptionValid == 'P') {
                                    this.overConsumptionAuthorizationFromTransactionModal.set(true);
                                    let warningMessage = this.lang().THE_REQUIRED_QUANTITY_FOR_THIS_ITEM_IS_RQ_AND_YOU_ARE_TRANSACTING_TQ_WITHOUT_CONT;
                                    warningMessage = warningMessage.replace('%1%', entry.lowerRecord.llQuantity);
                                    warningMessage = warningMessage.replace('%2%', this.getTotalIssuedQuantityForLl(entry.lowerRecord));
                                    this.overConsumptionWarningDetail.set(warningMessage);
                                    this.resumeIssuedQuantity = (success) => {
                                        if (success) {
                                            entry.reached = true;
                                            prepareIssuedQuantityLoop();
                                        } else {
                                            this.selectLowerRecordIssuedQuantityById(id);
                                            resolve(false);
                                        }
                                    };
                                    continuing = false;
                                    if (this.userData.samlUser != true) {
                                        showModal("#supervisorOverride");
                                    } else if (this.userData.samlUser === true) {
                                        // check already override or not
                                        this.skillLevelOverrideListData = [];
                                        let params: SkillLevelOverrideDTO = {
                                            "modLinkFrom":   "SN",
                                            "modLinkPk":     this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
                                            "overriddenFor": this.userData.loginId,
                                            "businessUnit":  this.userData.businessUnit,
                                        };
                                        this.shopFloorExecutionService.checkSkillOverride(params).subscribe(skillData => {
                                            if (skillData.message) {
                                                this.showWarningMessageOk(skillData.message);
                                            } else {
                                                this.skillLevelOverrideListData = skillData.gSkillLevelOverrideList;
                                                if (this.skillLevelOverrideListData && this.skillLevelOverrideListData.length > 0) {
                                                    // After authenticate
                                                    hideModal("#transactMaterialModal");
                                                    this.overConsumptionAuthorizationFromTransactionModal.set(false);
                                                    if (this.resumeIssuedQuantity) {
                                                        this.resumeIssuedQuantity(true);
                                                    } else {
                                                        this.calculateTransaction(this.issuedQuantityValidation());
                                                    }
                                                } else {
                                                    // To open SAML login window for supervisor authentication SAML User
                                                    window.localStorage.setItem('modLinkFrom', 'SN');
                                                    window.localStorage.setItem('modLinkPk', this.domain.currentOperationInfo.woOperationStepRecord.stepSn.toString());
                                                    window.localStorage.setItem('supervisorLoginId', this.supervisorLoginId());
                                                    window.localStorage.setItem('overriddenFor', this.userData.loginId);
                                                    window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                                    window.localStorage.setItem('validateSuperviseOverride', "true");
                                                    window.localStorage.setItem('overConsumptionAuthorizationFromTransactionModal', "true");
                                                    window.localStorage.setItem('overConsumptionWarningDetail', this.overConsumptionWarningDetail());
                                                    window.localStorage.setItem('moduleName', 'SFE_SUPERVISOR_OVERRIDE');
                                                    window.open("../saml/login", '_blank');
                                                    showModal('#newuserDetectMessage');
                                                }
                                            }
                                        });
                                    }
                                    return;
                                } else if (entry.lowerRecord.tcmOverConsumptionValid == 'M') {
                                    let warningMessage = this.lang().THE_REQUIRED_QUANTITY_FOR_THIS_ITEM_IS_RQ_AND_YOU_ARE_TRANSACTING_TQ;
                                    warningMessage = warningMessage.replace('%1%', entry.lowerRecord.llQuantity);
                                    warningMessage = warningMessage.replace('%2%', this.getTotalIssuedQuantityForLl(entry.lowerRecord));
                                    continuing = false;
                                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                        if (response == MESSAGE_DIALOG_BOX.YES) {
                                            entry.reached = true;
                                            prepareIssuedQuantityLoop();
                                        } else {
                                            this.selectLowerRecordIssuedQuantityById(id);
                                            resolve(false);
                                        }
                                    });
                                } else {
                                    entry.reached = true;
                                }
                            } else {
                                entry.reached = true;
                            }
                        } else {
                            entry.reached = true;
                        }
                    }
                });
                if (continuing) {
                    this.issuedQuantityMap = newIssuedQuantityMap;
                    resolve(true);
                }
            };
            prepareIssuedQuantityLoop();
        });
    }

    applyIssuedQuantityChanges() {
        return new Promise<boolean>((resolve) => {
            this.issuedQuantityMap.forEach((entry, id) => {
                this.transactMaterialPartQuantity.set(Math.abs(entry.issuedQuantityChange));
                this.currentLowerLevelTransactionType = entry.lowerLevelTransactionType;
                this.makeIssuedQuantityNull.set(entry.lowerRecord.issuedQuantity == null);
                entry.lowerRecord.issuedQuantity = entry.oldIssuedQuantity;
                this.actuallyCalculateTransaction(entry.lowerRecord, true, false);
            });
            resolve(true);
        });
    }

    transactMaterialModalClickTransactMain(): boolean {
        this.resumeIssuedQuantity = null;
        this.issuedQuantityValidation.set(false);
        this.sendTransactionEmailNotification.set(false);
        this.currentLowerLevelTransactionType = this.lowerLevelTransactionTypeList.find(row => {
            return row.allocStatus === this.lowerLevelTransactionType();
        });
        let serialNumbers = this.getSelectedUlSerialNumbers();
        this.transactMaterialPartQuantity.set(
            serialNumbers.length == 0 ? this.transactMaterialModalTransactionQuantity :
                this.transactMaterialModalTransactionQuantity / serialNumbers.length);
        let rows = this.getBlankLowerRecords();
        if (this.currentLowerLevelTransactionType.transactionType === 'N') {
            for (let row of rows) {
                let rowIssuedQuantity = row.issuedQuantity ? row.issuedQuantity : 0;
                if (this.transactMaterialPartQuantity() > rowIssuedQuantity) {
                    let message = this.getVariMessage('CANNOT_DEALLOCATE_MORE_MATERIAL_THAN_HAS_BEEN_ISSUED');
                    this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
            }
            hideModal("#transactMaterialModal");
            this.calculateTransaction(this.issuedQuantityValidation());
        } else {
            if (this.currentSelectedTransactionModalRecord && this.currentSelectedTransactionModalRecord.transactionQuantity < this.transactMaterialModalTransactionQuantity) {
                let message = this.getVariMessage("AVAILABLE_QUANTITY_LESS_THAN_QUANTITY_TO_ALLOCATE");
                this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK).then(() => {
                    super.doFocus('#transactMaterialModalTransactionQuantity');
                });
                return;
            }
            let currentRows = lodash.cloneDeep(rows);
            this.sendTransactionEmailNotification.set(false);
            let testRow =() => {
                if (currentRows.length == 0) {
                    for (let currentRow of lodash.cloneDeep(rows)) {
                        if (this.transactMaterialPartQuantity() + this.getTotalIssuedQuantityForLl(currentRow) > currentRow.llQuantity) {
                            if (currentRow.tcmOverConsumptionValid === 'P') {
                                this.sendTransactionEmailNotification.set(true);
                                this.overConsumptionAuthorizationFromTransactionModal.set(true);
                                let warningMessage = this.lang().THE_REQUIRED_QUANTITY_FOR_THIS_ITEM_IS_RQ_AND_YOU_ARE_TRANSACTING_TQ_WITHOUT_CONT;
                                warningMessage = warningMessage.replace('%1%', currentRow.llQuantity);
                                warningMessage = warningMessage.replace('%2%', this.transactMaterialPartQuantity() + this.getTotalIssuedQuantityForLl(currentRow));
                                this.overConsumptionWarningDetail.set(warningMessage);

                                if (this.userData.samlUser != true) {
                                    showModal("#supervisorOverride");
                                } else if (this.userData.samlUser === true) {
                                    // check already override or not
                                    this.skillLevelOverrideListData = [];
                                    let params = {
                                        "modLinkFrom":   "SN",
                                        "modLinkPk":     this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
                                        "overriddenFor": this.userData.loginId,
                                        "businessUnit":  this.userData.businessUnit,
                                    };
                                    this.shopFloorExecutionService.checkSkillOverride(params).subscribe(skillData => {
                                        if (skillData.message) {
                                            this.showWarningMessageOk(skillData.message);
                                        } else {
                                            this.skillLevelOverrideListData = skillData.gSkillLevelOverrideList;
                                            if (this.skillLevelOverrideListData && this.skillLevelOverrideListData.length > 0) {
                                                // After authenticate
                                                hideModal("#transactMaterialModal");
                                                this.overConsumptionAuthorizationFromTransactionModal.set(false);
                                                if (this.resumeIssuedQuantity) {
                                                    this.resumeIssuedQuantity(true);
                                                } else {
                                                    this.calculateTransaction(this.issuedQuantityValidation());
                                                }
                                            } else {
                                                // To open SAML login window for supervisor authentication SAML User
                                                window.localStorage.setItem('modLinkFrom', 'SN');
                                                window.localStorage.setItem('modLinkPk', this.domain.currentOperationInfo.woOperationStepRecord.stepSn.toString());
                                                window.localStorage.setItem('supervisorLoginId', this.supervisorLoginId());
                                                window.localStorage.setItem('overriddenFor', this.userData.loginId);
                                                window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                                window.localStorage.setItem('validateSuperviseOverride', 'true');
                                                window.localStorage.setItem('overConsumptionAuthorizationFromTransactionModal', 'true');
                                                window.localStorage.setItem('overConsumptionWarningDetail', this.overConsumptionWarningDetail());
                                                window.localStorage.setItem('moduleName', 'SFE_SUPERVISOR_OVERRIDE');
                                                window.open("../saml/login", '_blank');
                                                showModal('#newuserDetectMessage');
                                            }
                                        }
                                    });
                                }
                                return;
                            }
                        }
                    }
                    hideModal("#transactMaterialModal");
                    this.calculateTransaction(this.issuedQuantityValidation());
                } else {
                    let currentRow = currentRows[0];
                    let totalIssuedQuantity = this.getTotalIssuedQuantity(currentRow);
                    currentRows.splice(0, 1);
                    if (this.transactMaterialPartQuantity() + this.getTotalIssuedQuantityForLl(currentRow) > currentRow.llQuantity) {
                        if (currentRow.tcmOverConsumptionValid === 'M') {
                            let warningMessage = this.lang().THE_REQUIRED_QUANTITY_FOR_THIS_ITEM_IS_RQ_AND_YOU_ARE_TRANSACTING_TQ;
                            warningMessage = warningMessage.replace('%1%', currentRow.llQuantity);
                            warningMessage = warningMessage.replace('%2%', this.transactMaterialPartQuantity() + totalIssuedQuantity);
                            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == MESSAGE_DIALOG_BOX.YES) {
                                    this.sendTransactionEmailNotification.set(true);
                                    testRow();
                                }
                            });
                        } else {
                            testRow();
                        }
                    } else {
                        testRow();
                    }
                }
            };

            if (!this.hasInventoryNumber()) {
                testRow();
            } else {
                if (this.duplicateInventoryValidated()) {
                    testRow();
                } else {
                    if (this.tempInventoryItemData.inventoryItemNumber) {
                        //Only validate if there is an inventory item number.
                        this.validateDuplicateInventoryItemNumber().then(validInventory => {
                            if (validInventory) {
                                testRow();
                            } else {
                                hideModal("#transactMaterialModal");
                            }
                        });
                    } else {
                        hideModal("#transactMaterialModal");
                    }
                }
            }
        }
        return true;
    }

    hideAcceptForMachine(element) {
        return !element.isInPollingMode;
    }

    disableMachineDataPromptOk(deviceId) {
        return !(deviceId != null && deviceId.length > 0) || (this.currentMachineElement.elementType == 'customDataCalculation' && !this.machineVariableActual());
    }

    machineDataPromptClickOk(element: SfeTipQaUiElement): void {
        hideModal("#sfeMachineModal");
        if (element.elementType == 'customDataCalculation') {
            this.customDataCalcGridData.get(element.id)[element.selectedRowIndex].measure = this.machineVariableActual();
            this.domain.customElementGridComponents.get(element.id as number).getGridInstance().saveEditData().then(() => {
                this.evaluateFormula(element.id as number);
            });
            this.editCustomDataRow.set(element.id as number, true);
            element.isInPollingMode = false;
        } else {
            this.initiateMachineFunction(element, () => { this.customeElementDataUpdated(); });
        }
    }

    initiateMachineFunctionForCustomElement(element: SfeTipQaUiElement) {
        this.initiateMachineFunction(element, () => { this.customeElementDataUpdated(); });
    }

    saveResultAttachments (attachmentGrp: number) {
    }

    async saveRecordTraceabilityGridChanges(): Promise<void> {
        if (!await this.tcDetailService.isUpdatingValueValid(this.tcLowerLevelGrid())) {
            return;
        }
        if (this.domain.snSetup.validateConfigAfterChange == 'T' && this.validateCustomElementRequiredFields()) {
            return;
        }
        TipAttachmentBarComponent.saveAttachmentBars([ this.lowerLevelAttachmentComponent() ]);
        this.enableTcLowerApply.set(true);
        this.isTcLowerUpdated.set(false);
    }

    disableRecordTraceabilityApply(): boolean {
        return this.domain.sfeViewOnly() || this.hasEditData() || !this.enableTcLowerApply() || !this.doesUserHaveSkill();
    }

    hasEditData(): boolean {
        const dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
        if (dataGrid) {
            return dataGrid.hasEditData() || this.isTcLowerUpdated();
        } else {
            return false;
        }
    }

    timeLapseNonSerializedBatchSelectPromptClickOk(): void {
        if (this.isFromSetQuantity && this.domain.currentSelectedTimeLapseBatchRecord && this.setWorkingQtyBatchRow) {
            this.currentSetWorkingQuantityParams.opCollectionBatchNumber = this.domain.currentSelectedTimeLapseBatchRecord.batchNumber;
            this.isFromSetQuantity.set(false);
            this.domain.timeLapsePromptCheckDeferred(this.currentSetWorkingQuantityParams);
            return;
        } else if (this.domain.timeLapsePromptCheckDeferred) {
            this.domain.timeLapsePromptCheckDeferred();
        }
        if (this.domain.isBatchSelectForWarning) {
            this.domain.isBatchSelectForWarning = false;
            if (this.domain.currentSelectedTimeLapseBatchRecord) {
                let selectedIndex = this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseOperationDataList.findIndex(row => row.batchNumber === this.domain.currentSelectedTimeLapseBatchRecord.batchNumber);
                if (selectedIndex > -1) {
                    this.currentTimeLapseWarneBatchIndex = selectedIndex;
                    this.initiateTimeLapseWarning();
                }
            }
        } else {
            this.domain.isBatchRecordEdited.set(true);
            this.initiateNewBatchRecord();
        }
    }

    timeLapseSerializedBatchSelectPromptClickOk(): void {
        if (this.domain.isBatchSelectForWarning) {
            this.domain.isBatchSelectForWarning = false;
            if (this.domain.currentSelectedTimeLapseBatchRecords && this.domain.currentSelectedTimeLapseBatchRecords.length > 0) {
                let selectedIndex = this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseOperationDataList.findIndex(row => row.batchNumber === this.domain.currentSelectedTimeLapseBatchRecords[0].batchNumber);
                if (selectedIndex > -1) {
                    this.currentTimeLapseWarneBatchIndex = selectedIndex;
                    this.initiateTimeLapseWarning();
                }
            }
        } else {
            this.domain.isBatchRecordEdited.set(true);
            this.lockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk);
            this.domain.currentSelectedBatch.update(b => ({ ...b, quantity: this.domain.currentSelectedTimeLapseBatchRecords.length }));
            this.domain.batchToSerialNumsMap.set(this.domain.currentSelectedBatch().batchNumber, []);
            let serialNumberList = this.domain.currentSelectedTimeLapseBatchRecords.map(row => row.serialNumber);
            this.formBatchToSerialNumsRelation(serialNumberList);
            this.setCurrentBatchSerialNumbers();
            if (this.domain.currentSelectedTimeLapseBatchRecords && this.domain.currentSelectedTimeLapseBatchRecords.length > 0) {
                //Need to save the copy for instruction batch records as the original time lapse selected batch
                //row gets cleared after populating data to time lapse segment
                if (this.customDataCaptureView() && this.customDataCaptureView().length > 0) {
                    this.customDataCaptureView()[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber = this.domain.currentSelectedTimeLapseBatchRecords[0].batchNumber;
                    this.customDataCaptureView()[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = frmtDateToDate(this.domain.currentSelectedTimeLapseBatchRecords[0].startDateTime);
                    this.domain.currentSelectedTimeLapseBatchRecords = [];
                } else {
                    this.domain.copyOfSelectedTimeLapseBatchRec = lodash.cloneDeep(this.domain.currentSelectedTimeLapseBatchRecords[0]);
                    this.domain.dispatchEvent('BATCH_NUMBER_UPDATE');
                }
            }
            hideModal('#timeLapseSerializedBatchSelectPrompt');
        }
    }

    allowPrevTimeLapseWarn(): boolean {
        return this.currentTimeLapseWarneBatchIndex > 0;
    }

    allowNextTimeLapseWarn(): boolean {
        return this.timeLapseWarningResponseData && this.currentTimeLapseWarneBatchIndex < this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseOperationDataList.length - 1;
    }

    firstTimeLapseWarnRecord(): void {
        this.currentTimeLapseWarneBatchIndex = 0;
        this.initiateTimeLapseWarning();
    }

    prevTimeLapseWarnRecord(): void {
        this.currentTimeLapseWarneBatchIndex -= 1;
        this.initiateTimeLapseWarning();
    }

    nextTimeLapseWarnRecord(): void {
        this.currentTimeLapseWarneBatchIndex += 1;
        this.initiateTimeLapseWarning();
    }

    lastTimeLapseWarnRecord(): void {
        this.currentTimeLapseWarneBatchIndex = this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseOperationDataList.length - 1;
        this.initiateTimeLapseWarning();
    }

    openTimeLapseWarningBatchSelectPrompt(isSerial: boolean): void {
        this.domain.isBatchSelectForWarning = true;
        if (isSerial) {
            this.domain.timeLapseSerializedBatchPromptFirstLoad = true;
            showModal('#timeLapseSerializedBatchSelectPrompt');
        } else {
            showModal('#timeLapseNonSerializedBatchSelectPrompt');
        }
    }

    setElementReadOnly(element: SfeTipQaUiElement): void {
        let batchViewOnly =  false;
        if (objectIsEmpty(this.domain.currentSelectedBatch()) || !this.domain.currentSelectedBatch().batchNumber
            || this.domain.currentSelectedBatch().status == 'C' || this.domain.batchLockedByOther()) {
            batchViewOnly = true;
        }
        element.isReadOnly = element.isReadOnlyOrig || batchViewOnly;
        if (element.elementType === "recordAsset") {
            if (element.subElements && element.subElements.length > 0) {
                element.subElements.forEach(subElement => {
                    subElement.isReadOnly = element.isReadOnly;
                });
            }
        } else if (element.elementType == 'attachmentbarWithTextarea') {
            element.attachmentSettings.isViewOnly = element.isReadOnlyOrig || batchViewOnly || this.priorStepIncompleteForSingleQtyWO();
        }
    }

    disableSaveDataCollection(groupManagementInfo?: OperationStepBatchDTO): boolean {
        let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);
        return sfeViewOnly || objectIsEmpty(this.domain.currentSelectedBatch()) || (!this.isCustomElementEdited()
                && !this.domain.isBatchRecordEdited()) || this.domain.currentSelectedBatch().status == 'C' || this.domain.batchLockedByOther()
            || this.priorStepIncomplete() || !this.doesUserHaveSkill();
    }

    disableShopDataNavigation(): boolean {
        return this.isCustomElementEdited() || this.domain.isBatchRecordEdited();
    }

    disableSelectSerialOp(): boolean {
        let orderQuantity;
        let groupManagementAdditionalCond = false;
        if (!objectIsEmpty(this.domain.selectedGroupManagementWoTabListingRow)) {
            orderQuantity = this.domain.selectedGroupManagementWoTabListingRow.workOrderQty;
            groupManagementAdditionalCond = !this.domain.isNewBatch || this.domain.shopDataOpenedFromGroupManagement();
        } else {
            orderQuantity = this.getStepQty();
        }
        let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(this.domain.selectedGroupManagementWoTabListingRow);
        return ((this.enableCustomDataCapture() || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture))
            && (objectIsEmpty(this.domain.currentSelectedBatch()) || this.domain.currentSelectedBatch().status == 'C')
            || this.domain.batchLockedByOther()) || groupManagementAdditionalCond || (!this.domain.isFromPartialComplete && orderQuantity == 1) || isStepAlreadyReversedFromComplete;
    }

    assetUsage() {
        if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder) {
            this.loadAssetUsageData(true);
        } else {
            this.shopToolsGridData.set([]);
            this.shopToolsGridConfig = this.getShopToolsGridConfig();
            this.sfeRequiredToolListingGridConfiguration = this.getSfeRequiredToolListingGridConfig();
            showModal("#assetUsageModal");
            this.focusElementById("barCodeInputAssetUsageModal");
        }
    }

    checkTraceability(): void {
        if (this.shouldPreventCurrentOperationToComplete()) {
            return;
        }
        this.lowerLevelIdToElementMap.clear();
        if (this.userData && this.userData.businessUnitObj && this.userData.businessUnitObj.gBusinessUnitExt &&
            this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && this.doesUserHaveSkill()
             && !this.domain.sfeViewOnly()) {
            this.tipSfeClockComponent().runClockOn(this.userData.loginId, this.domain, this.userData).then(result => {
                if (result.lessSerialValidationFailed) {
                    return;
                }
                if (result.clockedOn) {
                    this.getClockState();
                }
                this.initiateTraceability();
            });
        } else {
            this.initiateTraceability();
        }
    }

    initiateTraceability(): void {
        let wparams: TcListRequestDTO = {
            "workOrder":    this.domain.selectedWorkOrderData.workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.shopFloorExecutionService.getTraceableConfigList(wparams).subscribe(data => {
            let message = data.message;
            if (message) {
                this.warningMessage.set(this.lang()[message] ? this.lang()[message] : message);
                showModal("#sfeWarningMess");
                if (message === "TRACEABLE_CONFIGURATION_IS_REQUIRED_NONE_EXIST_FOR_WO"
                    || message === "TRACEABLE_CONFIGURATION_IS_NOT_REQUIRED_NONE_EXIST_FOR_WO") {
                    this.recordTraceability();
                }
            } else {
                this.recordTraceability();
            }
        });
    }

    recordTraceability(): void {
        this.tiOnly.set(window.localStorage.getItem('tiOnly') == "false" ? false : true);
        this.showTcmItemsOnly.set(window.localStorage.getItem('showTcmItemsOnly') == "true" ? true : false);
        this.showOpenQuantityOnly.set(window.localStorage.getItem('showOpenQuantityOnly') == "true" ? true : false);
        this.showCurrentOperationSelected.set(window.localStorage.getItem('showCurrentOperationSelected') == "true" ? true : false);
        this.traceableItemOptions = [
            {
                "value": 'lotCode',
                "label": this.getVariMessage('LOT_CODE')
            },
            {
                "value": 'heatCode',
                "label": this.getVariMessage('HEAT_CODE')
            },
            {
                "value": 'dateCode',
                "label": this.getVariMessage('DATE_CODE')
            },
            {
                "value": 'traceCode',
                "label": this.getVariMessage('TRACE_CODE')
            },
            {
                "value": 'inventoryItemNumber',
                "label": this.getVariMessage('INVENTORY_ITEM_NUMBER')
            }
        ];
        this.traceableItemOptions.sort((a, b) => {
            let labelA = a.label.toUpperCase();
            let labelB = b.label.toUpperCase();
            if (labelA > labelB) {
                return 1;
            } else if (labelA < labelB) {
                return -1;
            } else {
                return 0;
            }
        });
        if (this.sendWoMaterialTransactToOracle()) {
            this.traceableItemOptions = this.traceableItemOptions.filter(item => item.value != 'LOT' && item.value != 'INVENTORY_ITEM');
        }
        this.traceableItemSelected.set(null);
        this.valueSelected.set("");
        this.snSetupObj = this.snSetup;
        if (!this.snSetupObj) {
            this.getSnSetup();
        }
        this.tcGridLoaded.set(false);
        this.isOperationalizedBom.set(false); //Initializing this flag
        const previousViewOnlyState = this.recordIsViewOnly();
        this.recordIsViewOnly.set(previousViewOnlyState || !this.doesUserHaveSkill());
        this.gridCanEdit.set(!this.recordIsViewOnly());
        this.lowerLevelAttachSettings.isViewOnly = this.recordIsViewOnly();
        this.tcLowerLevelGridContainer = 'tcLowerLevelShopDataGridContainer';
        this.tcLowerLevelConfigGenericName = 'tcLowerLevelShopData';
        this.openingRecordTraceabilityModal.set(true);
        this.tcMultipleWorkOrders = [];
        this.tcWorkOrderMap = new Map();
        this.tcWorkOrderMap.set(this.domain.selectedWorkOrderData.workOrder, this.domain.selectedWorkOrderData);
        this.snUpperLevelMap = new Map();
        this.issuedQuantityMap.clear();
        this.populateValuesForInactiveInventory(false);
        this.getLowerLevelTransactionTypeList();
        this.isSerialized.set(this.domain.selectedWorkOrderData.woSerialCount && this.domain.selectedWorkOrderData.woSerialCount > 0 ? true : false);
        this.isTcLowerUpdated.set(false);
        if (!this.tcLowerLevelGridConfig) {
            this.tcLowerLevelGridConfig = this.getLowerLevelGridConfig(!this.recordIsViewOnly(), this.isSerialized(), this.sendWoMaterialTransactToOracle());
        }

        this.lowerLevelCustomElementIds = [];
        if (isMapNullOrUndefinedOrEmpty(this.lowerLevelIdToElementMap)) {
            this.getUILayoutForLowerLevel().then(() => {
                this.getTcLowerLevelListForMassDataEntry();
            });
        } else {
            this.getTcLowerLevelListForMassDataEntry();
        }

        this.isTcLowerGridFirstLoad.set(true);
        showModal("#recordTraceabilityModal");
        this.focusElementById("barCodeInputTraceabilityModal");
    }

    okRecordTraceability() {
        if (this.hasEditData() || !this.disableRecordTraceabilityApply()) {
            this.warningMessage.set(this.lang().SAVE_DATA_WARNING);
            showModal("#sfeWarningMess");
        } else {
            hideModal("#recordTraceabilityModal");
            this.focusElementById("barCodeInput");
            if (this.domain.tcLowerLevelDataChanged) {
                this.tipSharedService.appDomain.dispatchEvent('GET_TC_LOWER_LEVEL_LIST');
            }
            this.domain.tcLowerLevelList.set([]);
            this.tcModifiedLowerLevelList = [];
            this.tcMultipleWorkOrders = [];
            this.tcWorkOrderMap = new Map();
            this.traceableItemSelected.set(null);
            this.lowerLevelComments.set('');
            this.lowerLevelAttachSettings.attachmentGrp = 0;
            this.domain.tcLowerLevelDataChanged = false;
        }
    }

    performActionFromBarcodeSFE(barCodeString: string): void {
        if (this.domain.originalOperationGridData().length > 0 && !this.domain.disableWOButtons() && !this.domain.sfeViewOnly() && this.doesUserHaveSkill()) {
            switch (barCodeString.toLowerCase()) {
                case 'partial':
                    if (!this.domain.completionDisabled() && !this.domain.customElementsUpdated() && this.completionsVisible()) {
                        this.performActionFromBarcode("completeParialButton", true);
                    }
                    break;
                case 'complete':
                    if (!this.domain.completionDisabled() && !this.domain.customElementsUpdated() && this.completionsVisible()) {
                        this.performActionFromBarcode("completeAllButton", true);
                    }
                    break;
                case "shop data":
                    if (!this.domain.shopDataDisabled) {
                        this.performActionFromBarcode("shopDataButton", true);
                    }
                    break;
                case 'asset':
                    if (this.domain.currentOperationInfo.operation.launchExternalType === 'N') {
                        this.performActionFromBarcode("assetUsageButton", true);
                    }
                    break;
                case 'traceability':
                    this.performActionFromBarcode("traceabilityButton", true);
                    break;
                case 'serial':
                    if (!this.domain.serialNumbersDisabled) {
                        this.performActionFromBarcode("serialNumberButton", true);
                    }
                    break;
                case 'witness':
                    if (!(!this.domain.selectedWorkOrderData || !this.domain.selectedWorkOrderData.workOrder
                        || this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness == 'N'
                        || this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness == 'null')) {
                        this.performActionFromBarcode("witnessButton", true);
                    }
                    break;
                case 'clock':
                    if (!(this.userData.businessUnitObj.activateTimeCharging == 'F' || this.userData.businessUnitObj.allowMultiTime == 'T'
                        || this.userData.businessUnitObj.allowClockMultipleOp == 'T'
                        || (this.domain.sfeClockState && this.domain.sfeClockState.transactType != 'O'))) {
                        this.performActionFromBarcode("clockOnButton", true);
                    } else if (!(this.userData.businessUnitObj.activateTimeCharging == 'F' || this.userData.businessUnitObj.allowMultiTime == 'T'
                        || this.userData.businessUnitObj.allowClockMultipleOp == 'T'
                        || !this.domain.sfeClockState || this.domain.sfeClockState.transactType == 'O')) {
                        this.performActionFromBarcode("clockOffButton", true);
                    } else if (!(this.userData.businessUnitObj.activateTimeCharging == 'F' || (this.userData.businessUnitObj.allowMultiTime != 'T' && this.userData.businessUnitObj.allowClockMultipleOp != 'T'))) {
                        this.performActionFromBarcode("multiTimeClockOnButton", true);
                    }
                    break;
                case 'data-entry':
                    //this.performActionFromBarcode("completeParialButton", true);
                    this.domain.dispatchEvent('FOCUS_ON_INSTRUCTION_DATA_SEGMENT');
                    break;
                case 'select':
                    this.performActionFromBarcode("qeInput", false);
                    break;
                case 'view time':
                    this.performActionFromBarcode("viewTimeButton", true);
                    break;
                default:
                    break;
            }
        }
    }

    performActionFromBarcodeModals(barCodeString: string, fromModal: string): void {
        switch (fromModal) {
            case 'shopDataModal':
                if (barCodeString.toLowerCase() === 'ok') {
                    this.okShopDataCollection();
                }
                break;
            case 'assetUsageModal':
                if (barCodeString.toLowerCase() === 'ok') {
                    this.assetUsageModalClickOk();
                }
                break;
            case "recordTraceabilityModal":
                if (barCodeString.toLowerCase() === 'ok') {
                    this.okRecordTraceability();
                }
                break;
            case 'serialNumbersModal':
                if (barCodeString.toLowerCase() === 'ok') {
                    this.serialNumbersModalClickOk();
                }
                break;
            case 'witnessModal':
                if (barCodeString.toLowerCase() === 'ok') {
                    this.validateAndCompleteAddWitness();
                } else if (barCodeString.toLowerCase() === 'cancel') {
                    this.cancelAddWitness();
                }
                break;
            case 'viewClockedTime':
                if (barCodeString.toLowerCase() === 'ok') {
                    this.viewTimeModalClickOk();
                }
                break;
            default:
                break;
        }
    }

    barCodeInputChanged(keyEvent: any, fromModal?: string): void {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            if (this.domain.isMultipleOperationStepSelected() && this.barCodeInput() != "complete") {
                this.barCodeInput.set("");
                return;
            }
            if (!fromModal) {
                this.performActionFromBarcodeSFE(this.barCodeInput());
                this.barCodeInput.set("");
                return;
            }
            this.performActionFromBarcodeModals(this.barCodeInput(), fromModal);
            this.barCodeInput.set("");
        }
    }

    assetUsageModalClickOk(): void {
        hideModal("#assetUsageModal");
        this.focusElementById("barCodeInput");
    }

    serialNumbersModalClickOk(): void {
        const dataGrid = this.serialNumbersDataGrid().getGridInstance();
        const selectedRows = dataGrid.getSelectedRowsData();
        hideModal("#serialNumbersModal");
        if (selectedRows.length === 1
            && selectedRows[0].configCreated === 'T'
            && this.snPwadmin.allowConfigUpdate === 'T'
            && this.snSetup.enableConfigUpdate === 'T') {
            this.navigateToTc(selectedRows[0]);
        } else {
            this.focusElementById("barCodeInput");
        }
    }

    viewTimeModalClickOk(): void {
        hideModal("#viewClockedTime");
        this.focusElementById("barCodeInput");
    }

    disableGroupManagement(): boolean {
        return this.userData.businessUnitObj.activateWoGroupProcessing != 'T';
    }

    groupManagementClicked(): void {
        showModal('#groupManagementModal');
        this.domain.currentGroupManagementModalState = "fullScreen";
        this.toggleBetweenFullScreenAndModal();
    }

    viewExistingGroups(): void {
        hideModal('#groupManagementModal');
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.shopFloorExecutionService.getAllOpenGroupsByBusinessUnit(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.readOnlyShopDataOperationNotes.set(true);
                showModal('#sfeGroupManagement');
                this.focusElementById("barCodeInputGroupManagement");
                setTimeout(() => {
                    $('#gmListing').trigger('click');
                    $('#groupManagementListingTab').addClass('active');
                });
                this.populateGroupListing(data.groupListingRecords, false, false, true);
            }
        });
    }

    populateGroupListing(selectedRows: OperationStepBatchDTO[], afterCreateGroup: boolean, filterOutCompleteGroups: boolean = false,
                         useAllSelectedRowsWithoutFiltering: boolean = false): void {
        this.domain.sfeGroupListingGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.domain.sfeGroupListingGridContainer, this.domain.sfeGroupListingGenericName,
            this.sfeGroupListingDataGrid().getGridInstance());
        this.domain.sfeGroupListingGridConfig = this.getGroupListingGridConfig();
        this.domain.currentlySelectedGroupManagementRow = {};

        if (selectedRows && selectedRows.length > 0) {
            if (useAllSelectedRowsWithoutFiltering) {
                this.domain.groupListingGridData = lodash.cloneDeep(selectedRows);
            } else {
                let selectedWorkOrders = selectedRows.map(row => row.workOrder);
                let selectedOperations = null;
                if (this.domain.showGroupOperationList || this.domain.serializedGroup()) {
                    selectedOperations = selectedRows.map(row => row.operationCode);
                }
                this.domain.groupListingGridData = [];
                this.domain.groupListingGridData = this.domain.completeGroupListingData.filter(record => {
                    if (selectedWorkOrders.includes(record.workOrder) && ((selectedOperations && selectedOperations.includes(record.operationCode)) || !selectedOperations)) {
                        return record;
                    }
                });
            }
        }

        if (filterOutCompleteGroups) {
            this.domain.groupListingGridData = this.domain.groupListingGridData.filter(record => record.groupStatus != 'C');
        }

        if (afterCreateGroup) {
            let newlyCreatedGroupRows = this.domain.groupListingGridData.filter(record => record.groupNumber == this.domain.newlyCreatedGroup.groupNumber);
            this.domain.currentlySelectedGroupManagementRow = newlyCreatedGroupRows[0];
            this.domain.currentlySelectedGroupManagementRowIndex = this.domain.groupListingGridData.indexOf(this.domain.currentlySelectedGroupManagementRow);
        } else {
            this.domain.currentlySelectedGroupManagementRow = this.domain.groupListingGridData[0];
            this.domain.currentlySelectedGroupManagementRowIndex = 0;
        }
    }

    getGroupListingGridConfig(): TipGridConfig<OperationStepBatchDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.sfeGroupListingGridContainer);
        gridConfig.columns = this.shopFloorExecutionService.getGroupManagementListGridColumns(this.lang(), this.domain);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (!e.component.getSelectedRowsData() || e.component.getSelectedRowsData().length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };

        gridConfig.stateStoring = this.domain.sfeGroupListingGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.domain.sfeGroupListingGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.domain.currentlySelectedGroupManagementRow = e.data;
                this.domain.currentlySelectedGroupManagementRowIndex = this.domain.groupListingGridData.indexOf(e.data);
                this.domain.customElementDtoList = [];
                setTimeout(function() {
                    $('#bmWoTab')[0].click();
                    $('#groupManagementWorkOrderTab').addClass('active');
                });
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                this.domain.customElementDtoList = [];
                this.domain.currentlySelectedGroupManagementRow = e.selectedRowsData[0];
                this.domain.currentlySelectedGroupManagementRowIndex = this.domain.groupListingGridData.indexOf(e.selectedRowsData[0]);
            }
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.column.dataField == "operationStatus") {
                if (e.data.ncFlagCount > 0) {
                    e.cellElement.classList.add('tip-red-background');
                } else if (e.data.ncClosedFlagCount > 0) {
                    e.cellElement.classList.add('tip-purple-background');
                } else if (e.data.operationStatus == "W") {
                    if (e.data.launchExternalType == "P") {
                        e.cellElement.classList.add('tip-light-gray-background');
                    } else {
                        e.cellElement.classList.add('tip-light-blue-background');
                    }
                } else if (e.data.operationStatus == "C") {
                    e.cellElement.classList.add('tip-green-background');
                } else if (e.data.operationStatus == "S" && (e.data.openFailchainNcCount > 0)) {
                    e.cellElement.classList.add('tip-orange-background');
                } else if (e.data.operationStatus == "S") {
                    e.cellElement.classList.add('tip-yellow-background');
                }
            }
        };

        return gridConfig;
    }
    getGroupManagementWoGridConfig(): TipGridConfig<OperationStepBatchDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.sfeGroupManagementWoGridContainer);
        gridConfig.columns = this.shopFloorExecutionService.getGroupManagementWoGridColumns(this.lang(), this.domain);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        gridConfig.editing = {
            "mode":          "cell",
            "allowUpdating": this.domain.allowGroupManagementOperation()
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (!e.component.getSelectedRowsData() || e.component.getSelectedRowsData().length == 0) {
                e.component.selectRowsByIndexes([this.domain.groupManagementWoTabListingSelectedIdx]);
            }
            if (this.domain.focusWoTabWoCell) {
                e.component.focus(e.component.getCellElement(this.domain.groupManagementWoTabListingSelectedIdx, 'workOrder'));
                e.component.editCell(this.domain.groupManagementWoTabListingSelectedIdx, 'workOrder');
                this.domain.woTabWoCellFocusCount += 1;
                if (this.domain.woTabWoCellFocusCount >= 2) {
                    this.domain.focusWoTabWoCell = false;
                }
            } else if (this.domain.focusWoTabSerialCell) {
                e.component.focus(e.component.getCellElement(this.domain.groupManagementWoTabListingSelectedIdx, 'serialNum'));
                e.component.editCell(this.domain.groupManagementWoTabListingSelectedIdx, 'serialNum');
                this.domain.focusWoTabSerialCell = false;
            }
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.column.dataField == "operationStatus") {
                if ((e.data.openNcCount == 0) && (e.data.closedNcCount > 0)) {
                    e.cellElement.classList.add('tip-purple-background');
                } else if ((e.data.openNcCount + e.data.closedNcCount) > 0) {
                    e.cellElement.classList.add('tip-red-background');
                } else if (e.data.operationStatus == "W" && ((e.data.openNcCount + e.data.closedNcCount) == 0)) {
                    if (e.data.launchExternalType == "P") {
                        e.cellElement.classList.add('tip-light-gray-background');
                    } else {
                        e.cellElement.classList.add('tip-light-blue-background');
                    }
                } else if (e.data.operationStatus == "C" && ((e.data.openNcCount + e.data.closedNcCount) == 0)) {
                    e.cellElement.classList.add('tip-green-background');
                } else if (e.data.operationStatus == "S" && ((e.data.openNcCount + e.data.closedNcCount) == 0)) {
                    e.cellElement.classList.add('tip-yellow-background');
                } else if (e.data.operationStatus == "S" && (e.data.openFailchainNcCount > 0)) {
                    e.cellElement.classList.add('tip-orange-background');
                }
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType === "dataRow") {
                if (!this.domain.allowGroupManagementWoGridCellEdit || !this.domain.selectedGroupManagementWoTabListingRow.isNew) {
                    e.editorOptions.readOnly = true;
                }
                this.groupManagementGridInfo = {
                    "selectedRow": this.domain.selectedGroupManagementWoTabListingRow,
                    "selectedIdx": this.domain.groupManagementWoTabListingSelectedIdx,
                    "container":   this.domain.sfeGroupManagementWoGridContainer,
                    "gridData":    this.domain.groupManagementWoGridData,
                    "component":   this.sfeGroupManagementWoDataGrid()
                };
                if (e.dataField === "workOrder") {
                    e.editorElement.classList.add("uppercase");
                    e.editorOptions.onValueChanged =  (args) => {
                        this.domain.lastEditedWoTabGridCell = 'workOrder';
                        args.value = args.value.toUpperCase();
                        this.validateSerializedGroupCreationRow('workOrder', args);
                    };
                }
                if (e.dataField === "stepOrder") {
                    e.editorOptions.onValueChanged =  (args) => {
                        this.domain.lastEditedWoTabGridCell = 'stepOrder';
                        this.validateSerializedGroupCreationRow('stepOrder', args);
                    };
                }
                if (e.dataField === "stepOrderSub") {
                    e.editorOptions.onValueChanged =  (args) => {
                        this.domain.lastEditedWoTabGridCell = 'stepOrderSub';
                        this.validateSerializedGroupCreationRow('stepOrderSub', args);
                    };
                }
                if (e.dataField == 'serialNum') {
                    e.editorElement.classList.add("uppercase");
                    e.editorOptions.onValueChanged = (args) => {
                        args.value = args.value.toUpperCase();
                        this.domain.lastEditedWoTabGridCell = 'serialNum';
                        this.takeActionOnSerialNumberValueGrpCreationGrid(e.row.data, args.value);
                    };
                }
            }
        };

        gridConfig.onKeyDown = (e) => {
            switch (e.event.key) {
                case "Enter":
                    if (this.domain.lastEditedWoTabGridCell == 'serialNum') {
                        e.handled = true;
                        this.domain.focusWoTabWoCell = true;
                    } else if (this.domain.lastEditedWoTabGridCell == 'workOrder') {
                        e.handled = true;
                        this.domain.focusWoTabWoCell = false;
                        this.domain.focusWoTabSerialCell = true;
                        GridHelper.focusGridCell(e.component, this.domain.groupManagementWoTabListingSelectedIdx, 'serialNum');
                        e.component.editCell(this.domain.groupManagementWoTabListingSelectedIdx, 'serialNum');
                    }
                    break;
                case "Tab":
                    if (this.domain.lastEditedWoTabGridCell == 'serialNum') {
                        e.handled = true;
                        this.domain.focusWoTabWoCell = true;
                    } else if (this.domain.lastEditedWoTabGridCell == 'workOrder') {
                        e.handled = true;
                        this.domain.focusWoTabWoCell = false;
                        this.domain.focusWoTabSerialCell = true;
                        GridHelper.focusGridCell(e.component, this.domain.groupManagementWoTabListingSelectedIdx, 'serialNum');
                        e.component.editCell(this.domain.groupManagementWoTabListingSelectedIdx, 'serialNum');
                    }
                    break;
            }
        };

        gridConfig.stateStoring = this.domain.sfeGroupManagementWoGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.domain.sfeGroupManagementWoGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                this.domain.selectedGroupManagementWoTabListingRow = e.selectedRowsData[0];
                this.domain.groupManagementWoTabListingSelectedIdx = this.domain.groupManagementWoGridData.indexOf(e.selectedRowsData[0]);
                if (!this.domain.selectedGroupManagementWoTabListingRow.isNew) {
                    //In case of group management, the selected row will serve as both operation object and work order object
                    this.validateUserSkillLevel(this.domain.selectedGroupManagementWoTabListingRow, this.domain.selectedGroupManagementWoTabListingRow);
                }
                if (!this.domain.groupInfoSet && e.currentDeselectedRowKeys.length > 0 && !this.domain.selectedGroupManagementWoTabListingRow.isNew) {
                    this.setGroupInfo();
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            e.component.selectRowsByIndexes([e.rowIndex]);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRowsByIndexes([e.rowIndex]);
            }
        };

        gridConfig.onEditingStart = (e: EditingStartEvent<OperationStepBatchDTO, OperationStepBatchDTO>) => {
            if (!e.data.isNew) {
                e.cancel = true;
            }
        };

        return gridConfig;
    }

    goToGroupManagementWorkOrderTab(keepPrevSelection?: boolean): void {
        if (this.domain.showGroupManagementFooter()) {
            return;
        }
        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "attachmentGrpList":   null,
            "viewingDoc":          false
        };
        this.groupNoteAttachSettings = {
            "isViewOnly":          this.domain.sfeViewOnly(),
            "moduleType":          "SN",
            "canInsertAttachment": !this.domain.sfeViewOnly(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "attachmentGrpList":   null,
            "viewingDoc":          false
        };
        this.domain.customElementDtoList = [];
        this.domain.instructionDataList = [];
        this.customDataCaptureView.set([]);
        this.domain.sfeGroupManagementWoGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.domain.sfeGroupManagementWoGridContainer, this.domain.sfeGroupManagementWoGridGenericName,
            this.sfeGroupManagementWoDataGrid().getGridInstance());
        this.domain.sfeGroupManagementWoGridConfig = this.getGroupManagementWoGridConfig();
        this.domain.showGroupManagementFooter.set(true);
        this.domain.groupManagementWoGridData = [];
        this.domain.currentSelectedBatch.set({});
        this.domain.groupInfoSet = false;
        this.domain.allowGroupManagementWoGridCellEdit = false;
        this.domain.newGroupRowCount = 0;
        this.domain.lastEditedWoTabGridCell = "";
        this.domain.customElementsAssociatedToTheGroupOp = {};
        if (!keepPrevSelection) {
            this.domain.selectedGroupManagementWoTabListingRow = {};
            this.domain.groupManagementWoTabListingSelectedIdx = 0;
        }

        this.domain.startLoginId = this.lang().START_LOGIN_ID + " ";
        this.domain.startDateTime = this.lang().START_DATE_TIME + " ";
        this.domain.stopLoginId =  this.lang().STOP_LOGIN_ID + " ";
        this.domain.stopDateTime = this.lang().STOP_DATE_TIME + " ";

        //preparing for adding additional row
        this.initializeOrResetSerializedGroupcreationValues();

        if (!objectIsEmpty(this.domain.currentlySelectedGroupManagementRow)) {
            let params = {
                "groupNumber":  this.domain.currentlySelectedGroupManagementRow.groupNumber,
                "businessUnit": this.domain.currentlySelectedGroupManagementRow.businessUnit
            };
            this.shopFloorExecutionService.getSfeGroupManagemenWoListing(params).subscribe(data => {
                if (data.message) {
                    let message = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
                } else if (data.groupListing && data.groupListing.length > 0) {
                    this.domain.groupManagementWoGridData = data.groupListing;
                    this.groupNoteText.set(this.domain.groupManagementWoGridData[0].groupNoteText);
                    this.groupNoteAttachSettings.businessUnit = this.domain.groupManagementWoGridData[0].businessUnit;
                    this.groupNoteAttachSettings.attachmentGrp = this.domain.groupManagementWoGridData[0].groupNoteAttachGrp;
                    this.domain.opCodeForGroup = this.domain.groupManagementWoGridData[0].operationCode;

                    if (this.domain.groupManagementWoGridData[0].serialNum) {
                        this.domain.serializedGroup.set(true);
                    } else {
                        this.domain.serializedGroup.set(false);
                    }

                    if (!keepPrevSelection || objectIsEmpty(this.domain.selectedGroupManagementWoTabListingRow)) {
                        this.domain.groupManagementWoTabListingSelectedIdx = 0;
                        this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[this.domain.groupManagementWoTabListingSelectedIdx];
                    } else {
                        this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[this.domain.groupManagementWoTabListingSelectedIdx];
                    }

                    this.domain.startLoginId += this.domain.selectedGroupManagementWoTabListingRow.startLoginId ? this.domain.selectedGroupManagementWoTabListingRow.startLoginId : "";
                    this.domain.stopLoginId += this.domain.selectedGroupManagementWoTabListingRow.stopLoginId ? this.domain.selectedGroupManagementWoTabListingRow.stopLoginId : "";
                    this.domain.startDateTime +=  this.domain.selectedGroupManagementWoTabListingRow.startDateTime ? dateToFrmtDateDetailed(this.domain.selectedGroupManagementWoTabListingRow.startDateTime) : "";
                    this.domain.stopDateTime +=  this.domain.selectedGroupManagementWoTabListingRow.stopDateTime ? dateToFrmtDateDetailed(this.domain.selectedGroupManagementWoTabListingRow.stopDateTime) : "";

                    const workOrderListInCurrentGrp = this.domain.groupManagementWoGridData.map(rowData => rowData.workOrder);
                    this.getStepsInfoForGroupOpCodeAndWoSpecific(lodash.uniq(workOrderListInCurrentGrp));
                    if (this.domain.customElementDtoList.length == 0) {
                        let requestDtoList: SFEInstructionDataRequestDTO[] = [];
                        let dbCallSkippeIdx: number[] = [];
                        let i = 0;
                        this.domain.groupManagementWoGridData.forEach(record => {
                            this.domain.customElementDtoList.push([]);
                            this.domain.instructionDataList.push({});
                            if (record  && (record.manufacturingPlanRequired != "T"  || (record.planNumber
                                && record.planRevision))) {
                                let params: SFEInstructionDataRequestDTO = {
                                    "operationCode":        record.operationCode,
                                    "partNumber":           record.partNumber,
                                    "partRevision":         record.partRevision,
                                    "workOrder":            record.workOrder,
                                    "stepOrder":            record.stepOrder,
                                    "subStepOrder":         record.stepOrderSub,
                                    "routeCode":            record.templateRouteCodeUsed,
                                    "routeNumber":          record.templateRouteNumberUsed,
                                    "businessUnit":         this.userData.businessUnit,
                                    'planNumber':           record.planNumber ? record.planNumber : null,
                                    'planRevision':         record.planRevision ? record.planRevision : null,
                                    'isFromSFEInstruction': true,
                                    "opcodeRevision":       record.opcodeRevision,
                                    "gOperationPk":         record.gOperationPk,
                                };
                                requestDtoList.push(params);
                            } else {
                                dbCallSkippeIdx.push(i);
                            }
                            i++;
                        });
                        let reqParam: SfeInstructionDataForGroupManagementRequestDTO = {
                            "requestDTOs":  requestDtoList,
                            "businessUnit": this.userData.businessUnit
                        };
                        this.shopFloorExecutionService.getSfeInstructionDataForGroupManagement(reqParam).subscribe(data => {
                            if (data.message) {
                                this.showWarningMessageOk(data.message);
                            } else {
                                if (data.customElementsAssociatedToTheGroupOp) {
                                    this.domain.customElementsAssociatedToTheGroupOp = data.customElementsAssociatedToTheGroupOp;
                                }
                                if (data.responseDTOList && data.responseDTOList.length > 0) {
                                    let idx = 0;
                                    data.responseDTOList.forEach(responseDto => {
                                        let response: SfeInstructionData = responseDto as SfeInstructionData;
                                        response.stepSn = this.domain.groupManagementWoGridData[idx].stepSn;
                                        if (!dbCallSkippeIdx.includes(idx)) {
                                            this.domain.instructionDataList[idx] = response;
                                            let instData: SfeCustomElementsInfo[] = [];
                                            this.domain.groupManagementWoGridData[idx].enableCustomDataCapture = false;
                                            if (response.instructionData && response.instructionData.length > 0) {
                                                response.instructionData.forEach(inst => {
                                                    let data: SfeCustomElementsInfo = {};
                                                    if (inst.customElementsData && inst.customElementsData.length > 0) {
                                                        data.elements = inst.customElementsData;
                                                    }
                                                    if (inst.customRecordDetail) {
                                                        data.customRecordDetail = inst.customRecordDetail;
                                                    }
                                                    instData.push(data);
                                                });
                                            }
                                            this.domain.customElementDtoList[idx] = instData;
                                        }
                                        idx++;
                                    });
                                    this.domain.groupInfoSet = true;
                                    this.setGroupInfo();
                                }
                            }
                        });
                    } else {
                        let dataGrid = this.sfeGroupManagementWoDataGrid().getGridInstance();
                        dataGrid.selectRows([this.domain.selectedGroupManagementWoTabListingRow], false);
                    }
                    // });
                }
            });
        }
    }

    groupManagementWorkOrderTabClicked(event?: Event): void {
        this.openTabFunction(event, 'batchManagemetnWorkOrder')
        this.domain.showGroupManagementFooter.set(false);
        this.goToGroupManagementWorkOrderTab(this.domain.preserveGroupManageWoTabRowSelection);
        this.domain.preserveGroupManageWoTabRowSelection = false;
        this.inGroupManagementWoTab.set(true);
    }

    setGroupInfo(): void {
        this.customCalcNeedToBeSaved = false;
        this.customDataCaptureInstView.set([]);
        this.domain.currentSelectedBatch.set({});
        this.recordIsViewOnly.set(this.isSfeViewOnlyConsideringGroupManagement(this.domain.selectedGroupManagementWoTabListingRow));
        this.timeLapseInfoGridConfig = this.getTimeLapseInfoGridConfig();
        //Load custom data capture elements
        let instructionData = this.domain.instructionDataList[this.domain.groupManagementWoTabListingSelectedIdx];
        if (instructionData && instructionData.instructionData && instructionData.instructionData.length > 1) {
            this.domain.showSpecInstIdx = -1;
        } else {
            this.domain.showSpecInstIdx = 0;
        }
        this.setSpecificInstructions(instructionData, this.domain.selectedGroupManagementWoTabListingRow, false);
        this.getSavedElementsInstData(null, this.domain.selectedGroupManagementWoTabListingRow);
    }

    goToGroupListingTab(event?: Event): void {
        this.openTabFunction(event, 'groupListing')
        //Syncing group listing tab to work order tab
        if (this.domain.groupManagementWoGridData) {
            this.domain.groupManagementWoGridData.forEach(woTabRow => {
                let correspondingGroupListingRow = this.domain.groupListingGridData.find(row => row.workOrder == woTabRow.workOrder
                    && row.operationCode == woTabRow.operationCode && row.stepOrder == woTabRow.stepOrder && row.stepOrderSub == woTabRow.stepOrderSub
                    && row.groupNumber == woTabRow.groupNumber);
                if (correspondingGroupListingRow) {
                    correspondingGroupListingRow.operationStatus = woTabRow.operationStatus;
                    correspondingGroupListingRow.groupQuantity = woTabRow.groupQuantity;
                }
            });
        }
        this.domain.showGroupManagementFooter.set(false);
        this.inGroupManagementWoTab.set(false);
    }

    setWorkingQuantity(): void {
        this.messageDialogBoxService.show(this.getVariMessage('WOULD_YOU_LIKE_TO_CREATE_A_WO_QTY_FOR_ALL_OPERATIONS_WITH_UNASSIGNED_OPEN_QTY'), MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                let requestDtos = [];
                this.prepareSetWorkingQuantityParams(requestDtos, 0).then(() => {
                    let setWorkingQuantityParam: SfeSetWorkingQuantityRequestDTO = {
                        "batchCreateInfoList": requestDtos,
                        "businessUnit":        this.userData.businessUnit,
                        "groupNumber":         this.domain.selectedGroupManagementWoTabListingRow.groupNumber
                    };
                    this.shopFloorExecutionService.groupManagementSetWorkingQuantity(setWorkingQuantityParam).subscribe(data => {
                        if (data.message) {
                            let msg = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                            this.messageDialogBoxService.show(msg, MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.recordIsViewOnly.set(this.isSfeViewOnlyConsideringGroupManagement(this.domain.selectedGroupManagementWoTabListingRow));
                            if (data.sfeWorkOrderGroupList && data.sfeWorkOrderGroupList.length > 0) {
                                let workOrderGroups = data.sfeWorkOrderGroupList;
                                if (this.domain.showGroupOperationList) {
                                    this.domain.infoWORoute.update(info => {
                                        workOrderGroups.forEach(workOrderGroup => {
                                            let groupManagementInfo = this.domain.groupManagementWoGridData.find(record => record.minStepSn == workOrderGroup.snsn);
                                            if (groupManagementInfo) {
                                                let affectedRow = info.gridData.find(record => record.workOrder == groupManagementInfo.workOrder && record.operationCode == groupManagementInfo.operationCode && record.stepOrder == groupManagementInfo.stepOrder && record.stepOrderSub == groupManagementInfo.stepOrderSub);
                                                if (affectedRow) {
                                                    affectedRow.availableQuantity -= workOrderGroup.groupQuantity;
                                                    affectedRow.associatedToGroup = true;
                                                }
                                            }
                                        });
                                        return info;
                                    });
                                }
                            }
                            let startOperationPromises = [];
                            if (data.sfeBatchRecordsList && data.sfeBatchRecordsList.length > 0) {
                                let batchRecordDtos = data.sfeBatchRecordsList;
                                for (let i = 0; i < batchRecordDtos.length; i++) {
                                    let batchDto = batchRecordDtos[i];
                                    let batch = batchRecordDtos[i].batchReocord;
                                    let groupMangementWoGridRow = this.domain.groupManagementWoGridData.find(record => record.minStepSn == batch.snsn
                                        && record.businessUnit == batch.businessUnit);
                                    groupMangementWoGridRow.sfeBatchRecordsPk = batch.sfeBatchRecordsPk;
                                    groupMangementWoGridRow.batchNumber = batch.batchNumber;
                                    groupMangementWoGridRow.batchRevision = batch.revision;
                                    groupMangementWoGridRow.quantity = batch.quantity;
                                    groupMangementWoGridRow.status = batch.status;
                                    groupMangementWoGridRow.availableQtyForStep = 0;
                                    groupMangementWoGridRow.serialNumbersAssociatedToBatch = batchDto.serialNumbersAssociatedToBatch;
                                    startOperationPromises.push(this.startOperationIfNotStarted(groupMangementWoGridRow));
                                    if (i == (batchRecordDtos.length - 1)) {
                                        this.setGroupManagementListingRows(groupMangementWoGridRow);
                                        this.domain.showGroupManagementFooter.set(false);
                                        Promise.all(startOperationPromises).then(() => {
                                            this.goToGroupManagementWorkOrderTab(true);
                                        });
                                    }
                                }
                            }
                        }
                    });
                });
            }
        });
    }

    prepareSetWorkingQuantityParams(requestDtos: SfeSetWorkingQuantityBatchCreateInfoDTO[], groupManagementGridIdx: number): Promise<SfeSetWorkingQuantityBatchCreateInfoDTO[]> {
        let resolveFunc: (requestDtos: SfeSetWorkingQuantityBatchCreateInfoDTO[]) => void;
        let promise = new Promise<SfeSetWorkingQuantityBatchCreateInfoDTO[]>((resolve) => resolveFunc = resolve);
        if (groupManagementGridIdx >= this.domain.groupManagementWoGridData.length) {
            resolveFunc(requestDtos);
        } else {
            let row = this.domain.groupManagementWoGridData[groupManagementGridIdx];
            if (!row.batchNumber && row.availableQtyForStep > 0) {
                let param: SfeSetWorkingQuantityBatchCreateInfoDTO = {
                    "minStepSn":         row.minStepSn,
                    "remainingQuantity": row.availableQtyForStep
                };
                let highestBatchNumber = row.lastCreatedBatchNumber ? parseInt(row.lastCreatedBatchNumber) + 1 : 1;
                if (highestBatchNumber >= 100) {
                    param.newBatchNumber = highestBatchNumber.toString();
                } else if (highestBatchNumber >= 10) {
                    param.newBatchNumber = "0" + highestBatchNumber;
                } else {
                    param.newBatchNumber = "00" + highestBatchNumber;
                }
                let serialAssignPkList = [];
                this.getWorkOrderSerialNumbers(row, true).then(() => {
                    if ( this.domain.workOrderSerializable()) {
                        if (this.domain.notCompletedSerials && this.domain.notCompletedSerials.length > 0) {
                            let consumedSerialPks = row.consumedSerialPks;
                            let serialAssignRecords = this.domain.workOrderSerialNumbers.filter(serialRecord => this.domain.notCompletedSerials.includes(serialRecord.serialnum));
                            if (consumedSerialPks && consumedSerialPks.length > 0) {
                                let availableSerials = serialAssignRecords.filter(serial => !consumedSerialPks.includes(serial.gserialAssignPk));
                                serialAssignPkList = availableSerials.map(serial => serial.gserialAssignPk);
                            } else {
                                serialAssignPkList = serialAssignRecords.map(serial => serial.gserialAssignPk);
                            }
                            param.serialAssignPkList = serialAssignPkList;
                        }
                    }
                    //Time lapse check
                    let elements = this.getAllElementsInAStepForGroupManagement(this.domain.customElementDtoList[groupManagementGridIdx]);
                    let timeLapseElem = elements.find(elem => elem.elementType === 'timeLapseEvent') as unknown as SfeTipQaUiElement;
                    if (timeLapseElem) {
                        this.domain.timeLapsePromptCheckDeferred = null;
                        this.addTimeLapseRelationForSetQuantity(row, timeLapseElem).then(paramPart => {
                            if (paramPart) {
                                param.operationTimeLapseDataPk = paramPart.operationTimeLapseDataPk;
                                param.opCollectionBatchNumber = paramPart.opCollectionBatchNumber;
                            }
                            requestDtos.push(param);
                            this.prepareSetWorkingQuantityParams(requestDtos, groupManagementGridIdx + 1).then(() => {
                                resolveFunc(requestDtos);
                            });
                        });
                    } else {
                        requestDtos.push(param);
                        this.prepareSetWorkingQuantityParams(requestDtos, groupManagementGridIdx + 1).then(() => {
                            resolveFunc(requestDtos);
                        });
                    }
                });
            } else {
                this.prepareSetWorkingQuantityParams(requestDtos, groupManagementGridIdx + 1).then(() => {
                    resolveFunc(requestDtos);
                });
            }
        }
        return promise;
    }

    startOrStopGroup(param: string): void {
        let requestDtos: CustomElementSaveRequestDto[] = [];
        let batchPks: number[] = [];
        let groupsToUpdate: SfeWorkOrderGroups[] = [];
        this.performStartStopGroup(param, requestDtos, groupsToUpdate, batchPks, 0).then(() => {
            let startBatchParams: CustomElementsSaveInBatchRequestDTO = {
                "requestDtos":    requestDtos,
                "businessUnit":   this.userData.businessUnit,
                "groupsToUpdate": groupsToUpdate
            };
            this.shopFloorExecutionService.saveCustomElementsInBatches(startBatchParams).subscribe(data => {
                if (data.message) {
                    let msg = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(msg, MESSAGE_DIALOG_BOX.OK);
                } else if (data.success) {
                    this.isCustomElementEdited.set(false);
                    if (data.updatedGroups && data.updatedGroups.length > 0) {
                        data.updatedGroups.forEach(group => {
                            let correspondingRow = this.domain.groupManagementWoGridData.find(row => row.sfeWorkOrderGroupsPk == group.sfeWorkOrderGroupsPk);
                            correspondingRow.revision = group.revision;
                            correspondingRow.groupQuantity = group.groupQuantity;
                            correspondingRow.startLoginId = group.startLoginId;
                            correspondingRow.startDateTime = group.startDateTime;
                            correspondingRow.stopLoginId = group.stopLoginId;
                            correspondingRow.stopDateTime = group.stopDateTime;
                        });
                        if (param == 'start') {
                            this.domain.startDateTime = this.lang().START_DATE_TIME + " " + data.updatedGroups[0].startDateTime;
                            this.domain.startLoginId = this.lang().START_LOGIN_ID + " " + data.updatedGroups[0].startLoginId;
                        } else {
                            this.domain.stopDateTime = this.lang().STOP_DATE_TIME + " " + data.updatedGroups[0].stopDateTime;
                            this.domain.stopLoginId = this.lang().STOP_LOGIN_ID + " " + data.updatedGroups[0].stopLoginId;
                        }
                    }
                    let params: GetSfeBatchesByPksRequestDTO = {
                        "batchRecordPks": batchPks,
                        "businessUnit":   this.userData.businessUnit
                    };
                    //Need to show updated batch information on the grid
                    this.shopFloorExecutionService.getBatchRecordsByPks(params).subscribe(data=> {
                        if (data.message) {
                            let msg = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                            this.messageDialogBoxService.show(msg, MESSAGE_DIALOG_BOX.OK);
                        } else if (data.batchRecords && data.batchRecords.length > 0) {
                            let batchRecords = data.batchRecords;
                            batchRecords.forEach(batch => {
                                let groupMangementWoGridRow = this.domain.groupManagementWoGridData.find(record => record.stepSn == batch.snsn
                                    && record.batchNumber == batch.batchNumber
                                    && record.businessUnit == batch.businessUnit);
                                if (groupMangementWoGridRow) {
                                    groupMangementWoGridRow.batchRevision = batch.revision;
                                }
                            });
                        }
                    });
                    this.setGroupManagementListingRows(this.domain.selectedGroupManagementWoTabListingRow);
                    this.domain.showGroupManagementFooter.set(false);
                    this.goToGroupManagementWorkOrderTab(true);
                }
            });
        });
    }

    prepareGroupRecordParam(groupManagementWoGridRow: OperationStepBatchDTO): SfeWorkOrderGroups {
        let groupRecord: SfeWorkOrderGroups = {
            "sfeWorkOrderGroupsPk": groupManagementWoGridRow.sfeWorkOrderGroupsPk,
            "groupNumber":          groupManagementWoGridRow.groupNumber,
            "batchNumber":          groupManagementWoGridRow.batchNumber,
            "groupStatus":          groupManagementWoGridRow.groupStatus,
            "businessUnit":         groupManagementWoGridRow.businessUnit,
            "revision":             groupManagementWoGridRow.revision,
            "snsn":                 groupManagementWoGridRow.minStepSn,
            "startLoginId":         groupManagementWoGridRow.startLoginId,
            "stopLoginId":          groupManagementWoGridRow.stopLoginId,
            "startDateTime":        groupManagementWoGridRow.startDateTime,
            "stopDateTime":         groupManagementWoGridRow.stopDateTime,
            "groupQuantity":        groupManagementWoGridRow.groupQuantity,
            "groupNoteMtsn":        groupManagementWoGridRow.groupNoteMtsn,
            "groupNoteAttachGrp":   groupManagementWoGridRow.groupNoteAttachGrp,
            "serialNum":            groupManagementWoGridRow.serialNum
        };
        return groupRecord;
    }

    performStartStopGroup(param: string, requestDtos: CustomElementSaveRequestDto[], groupsToUpdate: SfeWorkOrderGroups[],
                          batchPks: number[], index: number): Promise<void> {
        let elements: CustomElementDTO[] = this.getAllElementsInAStepForGroupManagement(this.domain.customElementDtoList[index]);
        let timeControlledElements: CustomElementDTO[] = elements.filter(elem => {
            return elem.elementType == "timeControlled";
        });
        if (timeControlledElements && timeControlledElements.length > 0) {
            batchPks.push(this.domain.groupManagementWoGridData[index].sfeBatchRecordsPk);
            let elements: SfeTipQaUiElement[] = [];
            for (let j = 0; j < timeControlledElements.length; j++) {
                let newTimeControlledElement: SfeTipQaUiElement = timeControlledElements[j] as unknown as SfeTipQaUiElement;
                newTimeControlledElement.dataSource = this.customElementData;
                newTimeControlledElement.bindValue = newTimeControlledElement.elementId;
                newTimeControlledElement.bindValue2 = newTimeControlledElement.elementId + 'ev2';
                newTimeControlledElement.bindValue3 = newTimeControlledElement.elementId + 'ev3';
                elements.push(newTimeControlledElement);
            }
            return this.startOrStopGroupAndPrepareSaveParam(param, elements, index).then(data => {
                if (!objectIsEmpty(data)) {
                    requestDtos.push(data);
                    let groupRecord = this.prepareGroupRecordParam(this.domain.groupManagementWoGridData[index]);
                    groupsToUpdate.push(groupRecord);
                }
                index += 1;
                if (index == this.domain.customElementDtoList.length) {
                    return Promise.resolve();
                } else {
                    return this.performStartStopGroup(param, requestDtos, groupsToUpdate, batchPks, index);
                }
            });
        } else {
            let groupManagementWoGridRow = this.domain.groupManagementWoGridData[index];
            index += 1;
            if (index == this.domain.groupManagementWoGridData.length) {
                return this.startOrStopGroupOperationWithoutCustomElem(groupManagementWoGridRow, param, groupsToUpdate);
            } else {
                return this.startOrStopGroupOperationWithoutCustomElem(groupManagementWoGridRow, param, groupsToUpdate).then(() => {
                    return this.performStartStopGroup(param, requestDtos, groupsToUpdate, batchPks, index);
                });
            }
        }
    }

    startOrStopGroupAndPrepareSaveParam(param: string, elements: SfeTipQaUiElement[], groupManagementWoGridIdx: number): Promise<CustomElementSaveRequestDto> {
        let groupManagementWoGridRow = this.domain.groupManagementWoGridData[groupManagementWoGridIdx];
        let ids = [];
        for (let i = 0; i < elements.length;  i++) {
            ids.push(elements[i].elementId);
        }

        if (this.domain.customElementDtoList && this.domain.customElementDtoList.length > groupManagementWoGridIdx) {
            this.setSpecificInstructions(this.domain.instructionDataList[groupManagementWoGridIdx], this.domain.groupManagementWoGridData[groupManagementWoGridIdx], true);
        }

        let getSaveElemsParam: CustomElementGetSaveDataRequestDTO = {
            "elementId":    ids,
            "moduleSn":     groupManagementWoGridRow.minStepSn,
            "businessUnit": this.userData.businessUnit,
            "screenName":   "specificInstructions"
        };
        return firstValueFrom(this.shopFloorExecutionService.getSavedCustomElementDataForSn(getSaveElemsParam)).then(data => {
            if (data.message) {
                let msg = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.messageDialogBoxService.show(msg, MESSAGE_DIALOG_BOX.OK);
                return null;
            } else {
                let newElements: SfeTipQaUiElement[] = this.customDataCaptureInstView().filter(elem => ids.includes(elem.elementId));
                for (let i = 0; i < newElements.length; i++) {
                    let element: SfeTipQaUiElement = newElements[i];
                    this.customElementData.set({});
                    let dataSource = element.dataSource;
                    if (dataSource) {
                        element.dataSource = dataSource;
                        if (element.defaultValue) {
                            element.dataSource[element.bindValue] = element.defaultValue;
                        }
                    }
                    if (data.customElementsData && data.customElementsData.length > 0) {
                        let batchSpecData = data.customElementsData.find(dataFromDb => dataFromDb.batchNumber == groupManagementWoGridRow.batchNumber && dataFromDb.elementId == element.elementId);
                        if (batchSpecData) {
                            let batchRecord = {
                                "batchNumber": groupManagementWoGridRow.batchNumber
                            };
                            let dataFromDb = [];
                            dataFromDb.push(batchSpecData);
                            this.updateInstView(dataFromDb, null, batchRecord, groupManagementWoGridRow);
                        }
                    }
                    if (param == 'start') {
                        this.startStampClickEvent(null, element, groupManagementWoGridRow);
                    } else {
                        this.stopStampClickEvent(null, element);
                    }
                }
                return firstValueFrom(this.shopFloorExecutionService.getCurrentDBTime()).then(result => {
                    if (param == 'start') {
                        groupManagementWoGridRow.startDateTime = result.currentDate.toString();
                        groupManagementWoGridRow.startLoginId = this.userData.loginId;
                    } else {
                        groupManagementWoGridRow.stopDateTime = result.currentDate.toString();
                        groupManagementWoGridRow.stopLoginId = this.userData.loginId;
                    }
                    this.saveInitCustomElementsData(groupManagementWoGridRow, ids);
                    return this.prepareCustomElemetSaveParam(this.dataToSave, groupManagementWoGridRow, false);
                });
            }
        });
    }

    prepareCustomElemetSaveParam(dataToSave: SfeSnCustomElementDataDTO[], groupManagementInfo?: OperationStepBatchDTO, saveBatchOnly?: boolean): CustomElementSaveRequestDto {
        //This params is for applying data segment changes to all same segments within the batch
        let params: CustomElementSaveRequestDto = {
            "customElementsData": dataToSave,
            "moduleSn":           groupManagementInfo.minStepSn,
            "loginId":            this.userData.loginId,
            "workOrder":          groupManagementInfo.workOrder,
            "operationCode":      groupManagementInfo.operationCode,
            "stepOrder":          groupManagementInfo.stepOrder,
            "businessUnit":       this.userData.businessUnit,
            "moduleFk":           groupManagementInfo.gOperationP,
            "moduleRev":          groupManagementInfo.opcodeRevision,
            "customDataEdited":   saveBatchOnly ? !saveBatchOnly : (this.isCustomElementEdited() || this.customCalcNeedToBeSaved),
            "screenName":         "specificInstructions"
        };
        let batchRecordDTO: SfeBatchRecordsDTO = {};
        batchRecordDTO.serialNumbersAssociatedToBatch = groupManagementInfo.serialNumbersAssociatedToBatch;
        batchRecordDTO.isNewBatch = false;
        batchRecordDTO.batchReocord = {
            "sfeBatchRecordsPk": groupManagementInfo.sfeBatchRecordsPk,
            "batchNumber":       groupManagementInfo.batchNumber,
            "revision":          groupManagementInfo.batchRevision,
            "quantity":          groupManagementInfo.quantity,
            "status":            groupManagementInfo.status,
            "businessUnit":      groupManagementInfo.businessUnit,
            "snsn":              groupManagementInfo.minStepSn
        };
        params.batchRecordDTO = batchRecordDTO;
        return params;
    }

    startOrStopGroupOperationWithoutCustomElem(groupManagementWoGridRow: OperationStepBatchDTO, param: string, groupsToUpdate: SfeWorkOrderGroups[]): Promise<void> {
        return this.startOperationIfNotStarted(groupManagementWoGridRow).then(() => {
            return firstValueFrom(this.shopFloorExecutionService.getCurrentDBTime()).then(result => {
                if (param == 'start') {
                    groupManagementWoGridRow.startDateTime = result.currentDate.toString();
                    groupManagementWoGridRow.startLoginId = this.userData.loginId;
                } else {
                    groupManagementWoGridRow.stopDateTime = result.currentDate.toString();
                    groupManagementWoGridRow.stopLoginId = this.userData.loginId;
                }
                groupsToUpdate.push(this.prepareGroupRecordParam(groupManagementWoGridRow));
                return;
            });
        });
    }

    disableStopAndCompleteGroup(): boolean {
        let startLoginId = lodash.get(this, "domain.selectedGroupManagementWoTabListingRow.startLoginId", null);
        let openGroups = this.domain.groupManagementWoGridData ? this.domain.groupManagementWoGridData.filter(record => record.groupStatus == "O") : null;
        let zeroOrWaitingOperations = this.domain.groupManagementWoGridData ? this.domain.groupManagementWoGridData.filter(record => record.operationStatus == "W" || record.groupQuantity == 0) : null;
        return (zeroOrWaitingOperations && zeroOrWaitingOperations.length > 0)
            || !openGroups || openGroups.length == 0 || this.domain.allowGroupManagementWoGridCellEdit || isNullOrEmptyString(startLoginId)
            || (this.isCustomElementEdited() || this.domain.isBatchRecordEdited());
    }

    disableStartGroup(): boolean {
        let startLoginId = lodash.get(this, "domain.selectedGroupManagementWoTabListingRow.startLoginId", null);
        let openGroups = this.domain.groupManagementWoGridData ? this.domain.groupManagementWoGridData.filter(record => record.groupStatus == "O") : null;
        let zeroQtyGroups = this.domain.groupManagementWoGridData ? this.domain.groupManagementWoGridData.filter(record => record.groupQuantity == 0) : null;
        return (zeroQtyGroups && zeroQtyGroups.length > 0) || !openGroups || openGroups.length == 0 || this.domain.allowGroupManagementWoGridCellEdit || !isNullOrEmptyString(startLoginId);
    }

    disableSetWorkingQuantity(): boolean {
        let zeroQtyGroups = this.domain.groupManagementWoGridData ? this.domain.groupManagementWoGridData.filter(record => record.groupQuantity == 0) : null;
        return !zeroQtyGroups || zeroQtyGroups.length == 0;
    }

    disableDeleteGroupWoRow(): boolean {
        return !(this.domain.groupManagementWoGridData && this.domain.groupManagementWoGridData.length > 0) || !this.domain.selectedGroupManagementWoTabListingRow || (this.domain.selectedGroupManagementWoTabListingRow.groupStatus == 'C');
    }

    disableNewGroupWoRow(): boolean {
        let disableNew = true;
        if (this.domain.groupManagementWoGridData && this.domain.groupManagementWoGridData.length > 0) {
            let completedGroup = this.domain.groupManagementWoGridData.filter(woGridRow => woGridRow.groupStatus != 'C');
            if (completedGroup && completedGroup.length > 0) {
                disableNew = false;
            }
        }
        return !this.domain.serializedGroup() || disableNew || this.disableStartGroup();
    }

    disableGroupNavFirst(param: string): boolean {
        if (param == 'groupListing') {
            return this.domain.currentlySelectedGroupManagementRowIndex != null ? this.domain.currentlySelectedGroupManagementRowIndex <= 0 : true;
        } else if (param == 'groupManagementWo') {
            return this.domain.groupManagementWoTabListingSelectedIdx != null ? this.domain.groupManagementWoTabListingSelectedIdx <= 0 : true;
        }
    }
    disableGroupNavLast(param: string): boolean {
        if (param == 'groupListing') {
            return  this.domain.groupListingGridData ? this.domain.currentlySelectedGroupManagementRowIndex >= this.domain.groupListingGridData.length - 1 : true;
        } else if (param == 'groupManagementWo') {
            return this.domain.groupManagementWoGridData ? this.domain.groupManagementWoTabListingSelectedIdx >= this.domain.groupManagementWoGridData.length - 1 : true;
        }
    }

    navThroughGroupListFirst(param: string): void {
        if (param == 'groupListing') {
            this.domain.currentlySelectedGroupManagementRowIndex = 0;
            this.domain.currentlySelectedGroupManagementRow = this.domain.groupListingGridData[this.domain.currentlySelectedGroupManagementRowIndex];
            let dataGrid = this.sfeGroupListingDataGrid().getGridInstance();
            dataGrid.selectRows([this.domain.currentlySelectedGroupManagementRow], false);
        } else if (param == "groupManagementWo") {
            this.domain.groupManagementWoTabListingSelectedIdx = 0;
            this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[this.domain.groupManagementWoTabListingSelectedIdx];
            let dataGrid = this.sfeGroupManagementWoDataGrid().getGridInstance();
            dataGrid.selectRows([this.domain.selectedGroupManagementWoTabListingRow], false);
            this.domain.groupInfoSet = true;
            this.setGroupInfo();
        }
    }

    navThroughGroupListPrev(param: string): void {
        if (param == 'groupListing') {
            this.domain.currentlySelectedGroupManagementRowIndex -= 1;
            this.domain.currentlySelectedGroupManagementRow = this.domain.groupListingGridData[this.domain.currentlySelectedGroupManagementRowIndex];
            let dataGrid = this.sfeGroupListingDataGrid().getGridInstance();
            dataGrid.selectRows([this.domain.currentlySelectedGroupManagementRow], false);
        } else if (param == "groupManagementWo") {
            this.domain.groupManagementWoTabListingSelectedIdx -= 1;
            this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[this.domain.groupManagementWoTabListingSelectedIdx];
            let dataGrid = this.sfeGroupManagementWoDataGrid().getGridInstance();
            dataGrid.selectRows([this.domain.selectedGroupManagementWoTabListingRow], false);
            this.domain.groupInfoSet = true;
            this.setGroupInfo();
        }
    }

    navThroughGroupListNext(param: string): void {
        if (param == 'groupListing') {
            this.domain.currentlySelectedGroupManagementRowIndex += 1;
            this.domain.currentlySelectedGroupManagementRow = this.domain.groupListingGridData[this.domain.currentlySelectedGroupManagementRowIndex];
            let dataGrid = this.sfeGroupListingDataGrid().getGridInstance();
            dataGrid.selectRows([this.domain.currentlySelectedGroupManagementRow], false);
        } else if (param == "groupManagementWo") {
            this.domain.groupManagementWoTabListingSelectedIdx += 1;
            this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[this.domain.groupManagementWoTabListingSelectedIdx];
            let dataGrid = this.sfeGroupManagementWoDataGrid().getGridInstance();
            dataGrid.selectRows([this.domain.selectedGroupManagementWoTabListingRow], false);
            this.domain.groupInfoSet = true;
            this.setGroupInfo();
        }
    }

    navThroughGroupListLast(param: string): void {
        if (param == 'groupListing') {
            this.domain.currentlySelectedGroupManagementRowIndex = this.domain.groupListingGridData.length - 1;
            this.domain.currentlySelectedGroupManagementRow = this.domain.groupListingGridData[this.domain.currentlySelectedGroupManagementRowIndex];
            let dataGrid = this.sfeGroupListingDataGrid().getGridInstance();
            dataGrid.selectRows([this.domain.currentlySelectedGroupManagementRow], false);
        } else if (param == "groupManagementWo") {
            this.domain.groupManagementWoTabListingSelectedIdx = this.domain.groupManagementWoGridData.length - 1;
            this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[this.domain.groupManagementWoTabListingSelectedIdx];
            let dataGrid = this.sfeGroupManagementWoDataGrid().getGridInstance();
            dataGrid.selectRows([this.domain.selectedGroupManagementWoTabListingRow], false);
            this.domain.groupInfoSet = true;
            this.setGroupInfo();
        }
    }

    deleteGroupManagementWoRow(): void {
        if (this.domain.selectedGroupManagementWoTabListingRow.isNew) {
            let index = this.domain.groupManagementWoGridData.indexOf(this.domain.selectedGroupManagementWoTabListingRow);
            if (index) {
                this.domain.groupManagementWoGridData.splice(index, 1);
                this.domain.newGroupRowCount -= 1;
                if (this.domain.newGroupRowCount == 0) {
                    this.domain.allowGroupManagementWoGridCellEdit = false;
                }
            }
            return;
        }
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                let params: SfeWorkOrderGroupDeleteRequestDTO = {
                    "groupNumber":  this.domain.selectedGroupManagementWoTabListingRow.groupNumber,
                    "snsn":         this.domain.selectedGroupManagementWoTabListingRow.minStepSn,
                    "businessUnit": this.domain.selectedGroupManagementWoTabListingRow.businessUnit,
                    "serialNum":    this.domain.selectedGroupManagementWoTabListingRow.serialNum
                };
                this.shopFloorExecutionService.deleteSfeWorkOrderGroupRow(params).subscribe(data => {
                    if (data.message) {
                        let msg = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.messageDialogBoxService.show(msg, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let removedRowIndex = this.domain.groupListingGridData.findIndex(record => record.groupNumber == this.domain.selectedGroupManagementWoTabListingRow.groupNumber
                            && record.workOrder == this.domain.selectedGroupManagementWoTabListingRow.workOrder
                            && record.operationCode == this.domain.selectedGroupManagementWoTabListingRow.operationCode);
                        if (removedRowIndex != -1) {
                            this.domain.groupListingGridData.splice(removedRowIndex, 1);
                        }
                        this.setGroupManagementListingRows(this.domain.selectedGroupManagementWoTabListingRow);
                        this.domain.showGroupManagementFooter.set(false);
                        this.goToGroupManagementWorkOrderTab();
                    }
                });
            }
        });
    }

    makeParamForSfeWorkOrderGroupCreation(groupCreateOption: string): void {
        let groupCreateDtoList: SfeGroupCreateDTO[] = [];
        if (groupCreateOption == 'serializedCreationPrompt') {
            this.domain.serializedGroup.set(true);
            if (this.domain.sfeSerialListingForGroupCreationGridData && this.domain.sfeSerialListingForGroupCreationGridData.length > 0) {
                if (this.validateSerializedGroupCreateRowEntries(this.domain.sfeSerialListingForGroupCreationGridData)) {
                    this.domain.sfeSerialListingForGroupCreationGridData.forEach(serialzedGroupCreateRow => {
                        let groupCreateDto: SfeGroupCreateDTO = {
                            "minStepSn":       serialzedGroupCreateRow.minStepSn,
                            "groupQuantity":   1,
                            "serialNumber":    serialzedGroupCreateRow.serialNumber,
                            "gSerialAssignPk": this.domain.serialNumToSerialPkForGroupCreation[serialzedGroupCreateRow.serialNumber]
                        };
                        groupCreateDtoList.push(groupCreateDto);
                    });
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_VALID_WORK_ORDER_SERIAL_NUMBER_COMBINATION_BEFORE_CONTINUING"), MESSAGE_DIALOG_BOX.OK);
                }
            }
        } else if (groupCreateOption == 'regularSelectedRecord') {
            hideModal('#createGroupModal');
            if (this.validateGroupOperationRows(this.domain.getAllSelectedListRows())) {
                this.domain.serializedGroup.set(false);
                let selectedSteps = this.domain.getAllSelectedListRows();
                if (selectedSteps != null && selectedSteps.length > 0) {
                    selectedSteps.forEach(step => {
                        let groupCreateDto: SfeGroupCreateDTO = {
                            "minStepSn":     step.minStepSn,
                            "groupQuantity": 0
                        };
                        groupCreateDtoList.push(groupCreateDto);
                    });
                }
            }
        } else if (groupCreateOption == 'addNewRowUnderGroup') {
            this.domain.serializedGroup.set(true);
            let newRowsToBeAdded: OperationStepBatchDTO[] = this.domain.groupManagementWoGridData.filter(groupRow => groupRow.isNew);
            if (newRowsToBeAdded != null && newRowsToBeAdded.length > 0) {
                if (this.validateSerializedGroupCreateRowEntries(newRowsToBeAdded)) {
                    newRowsToBeAdded.forEach(row => {
                        let groupCreateDto: SfeGroupCreateDTO = {
                            "minStepSn":       row.minStepSn,
                            "groupQuantity":   1,
                            "serialNumber":    row.serialNum,
                            "gSerialAssignPk": this.domain.serialNumToSerialPkForGroupCreation[row.serialNum]
                        };
                        groupCreateDtoList.push(groupCreateDto);
                    });
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_VALID_WORK_ORDER_SERIAL_NUMBER_COMBINATION_BEFORE_CONTINUING"), MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.domain.allowGroupManagementWoGridCellEdit = false;
            }
        }

        if (groupCreateDtoList.length > 0) {
            let createGroupParams: SfeWorkOrderGroupsCreateRequestDTO = {
                "groupCreateInfoList": groupCreateDtoList,
                "businessUnit":        this.userData.businessUnit,
                "groupNumber":         groupCreateOption == 'addNewRowUnderGroup' ? this.domain.groupManagementWoGridData[0].groupNumber : null
            };
            this.createSfeWorkOrderGroups(createGroupParams, groupCreateOption);
        }
    }

    validateGroupOperationRows(selectedRows: ShopFloorWorkOrderItem[]): boolean {
        if (lodash.size(selectedRows) > 0) {
            let canCreateGroup = true;
            let referenceRow = selectedRows[0];
            let preventionMessageForGroupCreation = null;
            let iter = 0;
            for (; iter < selectedRows.length; iter++) {
                let groupCandidate = selectedRows[iter];
                preventionMessageForGroupCreation = this.validateGroupCreationBySelectedRecordsForAsingleRow(groupCandidate, referenceRow);
                if (!isNullOrEmpty(preventionMessageForGroupCreation)) {
                    canCreateGroup = false;
                    break;
                }
            }
            if (!canCreateGroup) {
                this.messageDialogBoxService.show(preventionMessageForGroupCreation, MESSAGE_DIALOG_BOX.OK);
            }
            return canCreateGroup;
        } else {
            return false;
        }
    }

    validateGroupCreationBySelectedRecordsForAsingleRow(rowData: ShopFloorWorkOrderItem, referenceRow: ShopFloorWorkOrderItem): string {
        let validationFailMessage = null;
        if (rowData.operationStatus != 'W') {
            validationFailMessage =  this.getVariMessage("YOU_HAVE_SELECTED_A_RECORD_WHERE_THE_OPERATION_STATUS_IS_ALREADY_STARTED");
            return validationFailMessage;
        }

        if (rowData.availableQuantity <= 0) {
            validationFailMessage =  this.getVariMessage("YOU_HAVE_SELECTED_A_RECORD_WHERE_THERE_IS_NO_OPEN_AVAILABLE_QUANTITY");
            return validationFailMessage;
        }

        if (rowData.operationCode != referenceRow.operationCode || rowData.opcodeRevision != referenceRow.opcodeRevision) {
            validationFailMessage =  this.getVariMessage("MORE_THAN_ONE_OPERATION_CODE_IN_GROUP");
            return validationFailMessage;
        }

        return validationFailMessage;
    }

    createSfeWorkOrderGroups(params: SfeWorkOrderGroupsCreateRequestDTO, groupCreateOption: string): Promise<void> {
        return firstValueFrom(this.shopFloorExecutionService.createSfeWorkOrderGroups(params)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.sfeWorkOrderGroupList && data.sfeWorkOrderGroupList.length > 0) {
                    if (groupCreateOption == 'addNewRowUnderGroup') {
                        this.domain.allowGroupManagementWoGridCellEdit = false;
                        this.setUpAfterGroupCreated(data.sfeWorkOrderGroupList, groupCreateOption);
                    } else {
                        if (this.domain.serializedGroup()) {
                            hideModal('#createGroupBySelectSerialModal');
                        }
                        this.createdGroupNumber.set(data.sfeWorkOrderGroupList[0].groupNumber);
                        let preventionMsg = this.getVariMessage("GROUP_HAS_BEEN_CREATE_FOR_SELECTED_WORKORDER_STEPS");
                        preventionMsg = preventionMsg.replace('%1%', this.createdGroupNumber);
                        this.messageDialogBoxService.show(preventionMsg, MESSAGE_DIALOG_BOX.OK).then(response => {
                            this.readOnlyShopDataOperationNotes.set(true);
                            showModal('#sfeGroupManagement');
                            this.focusElementById("barCodeInputGroupManagement");
                            this.setUpAfterGroupCreated(data.sfeWorkOrderGroupList, groupCreateOption);
                        });
                    }
                }
            }
        });
    }

    setUpAfterGroupCreated(groupList: SfeWorkOrderGroups[], groupCreateOption: string): void {
        this.domain.currentGroupManagementModalState = groupCreateOption != 'regularSelectedRecord' ? "modal" : "fullScreen";
        this.toggleBetweenFullScreenAndModal();
        this.updateGroupListingTabData(groupList).then(() => {
            if (groupCreateOption == 'addNewRowUnderGroup') {
                this.domain.showGroupManagementFooter.set(false);
                this.goToGroupManagementWorkOrderTab();
            } else {
                setTimeout(() => {
                    this.domain.showGroupManagementFooter.set(false);
                    $('#bmWoTab')[0].click();
                    $('#groupManagementWorkOrderTab').addClass('active');
                });
            }
        });
    }

    updateGroupListingTabData(workOrderGroupList: SfeWorkOrderGroups[]): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            let params: GetGroupManagementWoListRequestDTO = {
                "groupNumber":  workOrderGroupList[0].groupNumber,
                "businessUnit": workOrderGroupList[0].businessUnit,
            };
            this.shopFloorExecutionService.getSfeGroupManagemenWoListing(params).subscribe(data => {
                if (data.message) {
                    let message = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    reject();
                } else if (data.groupListing && data.groupListing.length > 0) {
                    this.domain.completeGroupListingData = this.domain.completeGroupListingData ? this.domain.completeGroupListingData.concat(data.groupListing)
                        : data.groupListing;
                    this.domain.newlyCreatedGroup = data.groupListing[0];
                    let selectedGroupsToShow = [];
                    if (this.domain.getAllSelectedListRows()?.length > 0) {
                        selectedGroupsToShow = lodash.cloneDeep(this.domain.getAllSelectedListRows());
                    }
                    if (this.domain.serializedGroup() && this.domain.sfeSerialListingForGroupCreationGridData
                        && this.domain.sfeSerialListingForGroupCreationGridData.length > 0) {
                        selectedGroupsToShow = selectedGroupsToShow.concat(this.domain.sfeSerialListingForGroupCreationGridData);
                    }
                    if (selectedGroupsToShow.length > 1) {
                        this.populateGroupListing(selectedGroupsToShow, true);
                    } else {
                        this.populateGroupListing(this.domain.completeGroupListingData, true, false, true);
                    }
                    resolve();
                }
            });
        });
    }

    formCompletionFailMsg(message: string, rec: OperationStepBatchDTO, skipWorderSpecificInfo: boolean): string {
        let msg = this.getVariMessage("COMPLETE_GROUP_FAILURE_MESSAGE");
        if (skipWorderSpecificInfo) {
            return message;
        } else {
            msg = msg.replace("%1%", rec.workOrder);
            msg = msg.replace("%2%", rec.stepOrder.toString());
            msg = msg.replace("%3%", rec.stepOrderSub.toString());
        }
        msg = msg.replace("%4%", message);
        return msg;
    }

    confirmCompleteGroup(): void {
        this.messageDialogBoxService.show(this.getVariMessage("WOULD_YOU_LIKE_TO_PERFORM_COMPLETION_VALIDATAION_ON_ALL_OPERATION_STEPS"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.completeGroup();
            }
        });
    }

    completeGroup(): void {
        let saveDataGetReqDtos: CustomElementGetSaveDataRequestDTO[] = [];
        let completeGroupStartTime = new Date();
        for (let i = 0; i < this.domain.groupManagementWoGridData.length; i++) {
            let groupManagementWoGridRow = this.domain.groupManagementWoGridData[i];
            if (groupManagementWoGridRow.groupStatus == 'O') {
                let elemsInStep: CustomElementDTO[] = this.getAllElementsInAStepForGroupManagement(this.domain.customElementDtoList[i]);
                let elemIds: number[] = elemsInStep.map(elem => elem.elementId);
                let reqDto: CustomElementGetSaveDataRequestDTO = {
                    "elementId":    elemIds,
                    "moduleSn":     groupManagementWoGridRow.minStepSn,
                    "businessUnit": groupManagementWoGridRow.businessUnit,
                    "rStatus":      "A"
                };
                saveDataGetReqDtos.push(reqDto);
            }
        }
        let params: CustomElementGetSaveDataForMultipleStepsRequestDTO = {
            "requestDtos":  saveDataGetReqDtos,
            "businessUnit": this.userData.businessUnit
        };
        this.shopFloorExecutionService.getSavedElementDataForMultipleSn(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessageOk(data.message);
            } else {
                this.domain.saveElementDataForGroupManagment = null;
                this.domain.groupManagementCompleteBatchDeferred = null;
                this.domain.groupManagementCompletionStatusAndMsg = [];
                this.domain.groupManagementWoGridData.forEach(row => {
                    let statusObj = {
                        "stepSn": row.minStepSn,
                        "status": row.groupStatus == "O" && row.operationStatus != "C" ? this.enums.GRID_CONTAINERS_GENERIC_NAMES.GROUP_MANAGEMENT_VALIDATION_NOT_STARTED
                            : this.enums.GRID_CONTAINERS_GENERIC_NAMES.GROUP_MANGEMENT_VALIDATION_COMPLETED,
                        "warningMsg":           "",
                        "failureMsg":           "",
                        "sfeWorkOrderGroupsPk": row.sfeWorkOrderGroupsPk
                    };
                    this.domain.groupManagementCompletionStatusAndMsg.push(statusObj);
                });
                this.domain.preventCompletionInGroup = false;
                this.performCompleteGroups().then(groupManagementCompletionResolveObj => {
                    let completeGroupEndTime = new Date();
                    let timeTakenForCompleteGroup = (completeGroupEndTime.getTime() - completeGroupStartTime.getTime()) / 1000;
                    this.domain.fromGroupManagement = false;
                    this.domain.completeGroupRow = null;
                    let failedMsg = "";
                    this.domain.groupManagementCompletionStatusAndMsg.forEach(obj => {
                        if (this.doesValidationFailForGroupCompletion(obj.status)) {
                            let rec = this.domain.groupManagementWoGridData.find(record => record.sfeWorkOrderGroupsPk == obj.sfeWorkOrderGroupsPk);
                            if (this.domain.preventCompletionInGroup && !isNullOrEmpty(obj.failureMsg)) {
                                failedMsg += this.formCompletionFailMsg(obj.failureMsg, rec, groupManagementCompletionResolveObj.skipWorkOrderSpecificInfoFromFailMsg);
                            } else if (!this.domain.preventCompletionInGroup && !isNullOrEmpty(obj.warningMsg)) {
                                failedMsg += this.formCompletionFailMsg(obj.warningMsg, rec, groupManagementCompletionResolveObj.skipWorkOrderSpecificInfoFromFailMsg);
                            }
                        }
                    });
                    if (failedMsg != "") {
                        if (this.domain.preventCompletionInGroup) {
                            this.messageDialogBoxService.show(failedMsg, MESSAGE_DIALOG_BOX.OK);
                            this.actionAfterGroupCompletionProcessDone();
                        } else {
                            this.messageDialogBoxService.show(failedMsg, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == MESSAGE_DIALOG_BOX.YES) {
                                    this.completeGroup();
                                } else {
                                    this.actionAfterGroupCompletionProcessDone();
                                }
                            });
                        }
                    } else {
                        this.actionAfterGroupCompletionProcessDone();
                    }
                });
            }
        });
    }

    doesValidationFailForGroupCompletion(status: string): boolean {
        return status == GROUP_MANAGEMENT_VALIDATION.FAILED || status == GROUP_MANAGEMENT_VALIDATION.DATA_SEGMENT_VALIDATION_FAILED;
    }

    actionAfterGroupCompletionProcessDone(): void {
        this.domain.preventCompletionInGroup = false;
        this.setGroupManagementListingRows(this.domain.selectedGroupManagementWoTabListingRow);
        this.domain.showGroupManagementFooter.set(false);
        this.goToGroupManagementWorkOrderTab(true);
    }

    performCompleteGroups(): Promise<GroupManagementCompletionStatus> {
        let promise = new Promise<GroupManagementCompletionStatus>(resolve => this.domain.groupManagementCompleteBatchDeferred = resolve)
        for (let i = 0; i < this.domain.groupManagementWoGridData.length; i++) {
            let groupManagementWoGridRow = this.domain.groupManagementWoGridData[i];
            groupManagementWoGridRow.woGridIdx = i;
            if (groupManagementWoGridRow.groupStatus == "O" && groupManagementWoGridRow.operationStatus != "C") {
                this.completions(false, true, groupManagementWoGridRow);
                break;
            }
        }
        return promise;
    }

    addTimeLapseRelationForSetQuantity(groupManagementInfo?: OperationStepBatchDTO, element?: SfeTipQaUiElement): Promise<SetWorkingQuantityParam> {
        let promise = new Promise<SetWorkingQuantityParam>((resolve) => this.domain.timeLapsePromptCheckDeferred = resolve);
        this.getMinStepSn(groupManagementInfo).then(minStepSn => {
            let dataFetchParams: TimeLapseOperationDataRequestDTO = {
                "businessUnit":   this.userData.businessUnit,
                "gOperationPk":   groupManagementInfo.gOperationPk,
                "gUiElementPk":   element.guiElementsPk,
                "opCodeRevision": groupManagementInfo.opcodeRevision,
                "workOrder":      groupManagementInfo.workOrder,
                "snsn":           minStepSn
            };
            this.shopFloorExecutionService.getTimeLapseInfoGridData(dataFetchParams).subscribe(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    if (data.timeLapseOperationDataList && data.timeLapseOperationDataList.length > 0) {
                        this.currentSetWorkingQuantityParams = {};
                        this.currentSetWorkingQuantityParams.operationTimeLapseDataPk = data.timeLapseOperationDataList[0].dateTimeRow.operationTimeLapseDataPk;
                        this.domain.isTimeLapseElementInStep = true;
                        this.domain.timeLapseBatchSelectGridData = data.timeLapseBatchSelectList;
                        this.setStatusTimeLapseBatchSelectList(data.timeLapseOperationDataList, data.timeLapseBatchSelectList);
                        if (this.domain.timeLapseBatchSelectGridData.length == 1) {
                            this.currentSetWorkingQuantityParams.opCollectionBatchNumber = this.domain.timeLapseBatchSelectGridData[0].batchNumber;
                        } else {
                            let filteredList = this.domain.timeLapseBatchSelectGridData.filter(row =>
                                row.quantity === this.currentSetWorkingQuantityParams.remainingQuantity);
                            if (filteredList && filteredList.length === 1) {
                                this.currentSetWorkingQuantityParams.opCollectionBatchNumber = this.domain.timeLapseBatchSelectGridData[0].batchNumber;
                            } else {
                                let dataGrid = this.timeLapseNonSerializedBatchSelectDataGrid().getGridInstance();
                                dataGrid.deselectAll();
                                this.domain.currentSelectedTimeLapseBatchRecord = null;
                                this.isFromSetQuantity.set(true);
                                this.setWorkingQtyBatchRow = groupManagementInfo;

                                showModal('#timeLapseNonSerializedBatchSelectPrompt');
                            }
                        }
                    } else {
                        this.domain.timeLapsePromptCheckDeferred();
                    }
                }
            });
        });
        return promise;
    }

    setGroupManagementListingRows(groupManagementInfo?: OperationStepBatchDTO): void {
        if (this.domain.groupListingGridData && this.domain.groupListingGridData.length > 0) {
            let groupSpecificRows = this.domain.groupListingGridData.filter(record => record.groupNumber == groupManagementInfo.groupNumber);
            if (groupSpecificRows && groupSpecificRows.length > 0) {
                this.domain.currentlySelectedGroupManagementRow = groupSpecificRows[0];
                this.domain.currentlySelectedGroupManagementRowIndex = this.domain.groupListingGridData.indexOf(this.domain.currentlySelectedGroupManagementRow);
            }
        }
    }

    groupManagementOkClick(): void {
        if (!this.disableSaveDataCollection() || this.domain.allowGroupManagementWoGridCellEdit) {
            this.showSaveCancelChangesWarningMessage();
        } else {
            hideModal('#sfeGroupManagement');
            this.focusElementById("barCodeInput");
            this.clearGroupManagementInfo();
            this.navigate(['/app/shopfloorexecution/sfelist'], {});
            this.domain.dispatchEvent('GROUP_MANAGEMENT_MODAL_CLOSED');
        }
    }

    groupManagementCancelClicked(): void {
        this.focusElementById("barCodeInput");
        this.clearGroupManagementInfo();
        //Need to refresh data to reflect changes made in group management
        this.navigate(['/app/shopfloorexecution/sfelist'], {});
        this.domain.dispatchEvent('GROUP_MANAGEMENT_MODAL_CLOSED');
    }

    clearGroupManagementInfo(): void {
        this.domain.currentlySelectedGroupManagementRow = null;
        this.domain.currentlySelectedGroupManagementRowIndex = -1;
        this.domain.selectedGroupManagementWoTabListingRow = null;
        this.domain.groupManagementWoTabListingSelectedIdx = -1;
        this.domain.serializedGroup.set(false);
        this.readOnlyShopDataOperationNotes.set(false);
        this.clockOnFromGroupManagement = false;
    }

    disableCreateGroupByUsingSelectedRecords(): boolean {
        let disabled = true;
        if (this.domain.showGroupOperationList) {
            const selectedRows = this.domain.getAllSelectedListRows();
            let condSatisfiedOps = selectedRows.filter(row => row.allowGroupOpCompletion === "T" && row.operationStatus != "C");
            disabled = !(condSatisfiedOps && condSatisfiedOps.length > 0);
            if (selectedRows.length == 1) {
                disabled = disabled || selectedRows[0].availableQuantity <= 0;
            }
        }
        return disabled;
    }

    toggleBetweenFullScreenAndModal(): void {
        if (this.domain.currentGroupManagementModalState == 'modal') {
            this.domain.currentGroupManagementModalState = "fullScreen";
            document.getElementById('groupManagementModalDocument').style.setProperty("margin", "0px", "important");
            document.getElementById('groupManagementModalDocument').style.width = "100%";
            document.getElementById('groupManagementModalDocument').style.height = "100%";
            document.getElementById('groupManagementModalContent').style.height = "auto";
            document.getElementById('groupManagementModalContent').style.minHeight = "100%";
        } else if (this.domain.currentGroupManagementModalState == 'fullScreen') {
            this.domain.currentGroupManagementModalState = "modal";
            document.getElementById('groupManagementModalDocument').style.removeProperty("margin");
            document.getElementById('groupManagementModalDocument').style.setProperty("margin-top", "50px", "important");
            document.getElementById('groupManagementModalDocument').style.setProperty("margin-bottom", "5px", "important");
            document.getElementById('groupManagementModalDocument').style.width = "70%";
            document.getElementById('groupManagementModalDocument').style.height = "";
            document.getElementById('groupManagementModalContent').removeAttribute("style");
        }
    }

    getSavedElementsInstData(snTransHistSn: number, groupManagementInfo?: OperationStepBatchDTO): void {
        let promise1 = this.getWorkOrderSerialNumbers(groupManagementInfo);
        Promise.all([ promise1 ]).then(data => {
            if (!objectIsEmpty(groupManagementInfo)) {
                if ( this.domain.workOrderSerializable()) {
                    this.domain.timeLapseSerializedBatchSelectGridConfig = this.getTimeLapseSerializedBatchSelectGridConfig();
                } else {
                    this.domain.timeLapseNonSerializedBatchSelectGridConfig = this.getTimeLapseNonSerializedBatchSelectGridConfig();
                }
                this.invItemNumberGridConfig = this.getListInvItemNumberGridConfig();
                this.domain.groupInfoSet = false;
            }
            let elementIdList = [];
            if ( this.customDataCaptureInstView()) {
                for (let key in this.customDataCaptureInstView()) {
                    if (this.customDataCaptureInstView()[key] && this.customDataCaptureInstView()[key].elementId) {
                        elementIdList.push(this.customDataCaptureInstView()[key].elementId);
                    }
                }
            }

            this.getMinStepSn(groupManagementInfo).then(minStepSn => {
                if (minStepSn) {
                    this.getSavedElementsInstDataByMinStepSn(minStepSn, elementIdList, snTransHistSn, groupManagementInfo); // ModuleSn
                }
            });
        });
    }

    getSavedElementsInstDataByMinStepSn(minStepSn: number, elementIdList: number[], snTransHistSn: number,
                                        groupManagementInfo?: OperationStepBatchDTO): void {
        if (minStepSn) {
            let params: CustomElementGetSaveDataRequestDTO = {
                "elementId":     elementIdList,
                "moduleSn":      minStepSn,
                "snTransHistSn": snTransHistSn,
                "businessUnit":  this.userData.businessUnit,
                "screenName":    "specificInstructions"
            };
            firstValueFrom(this.shopFloorExecutionService.getSavedCustomElementDataForSn(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    if (data.customElementsData) {
                        //this.customDataCaptureInstView.set(data.customElementsData);
                        this.customInstElementsDataFromDb = data.customElementsData;
                        if (data.assetCustomData && data.assetCustomData.length > 0) {
                            this.domain.recordAssetSavedData = data.assetCustomData;
                        }
                        if (!objectIsEmpty(groupManagementInfo)) {
                            this.buildCustomDataElements(this.domain.instructionDataList[this.domain.groupManagementWoTabListingSelectedIdx], groupManagementInfo);
                            this.updateInstView(data.customElementsData, snTransHistSn, this.domain.currentSelectedBatch(), groupManagementInfo);
                        } else {
                            this.buildCustomDataElements();
                            this.updateInstView(data.customElementsData, snTransHistSn, this.domain.currentSelectedBatch());
                        }
                    }
                }
            });
        }
    }

    getAllElementsInAStepForGroupManagement(customElementObjList: SfeCustomElementsInfo[]): CustomElementDTO[] {
        let elements: CustomElementDTO[] = [];
        if (customElementObjList && customElementObjList.length > 0) {
            customElementObjList.forEach(customElement => {
                elements = elements.concat(customElement.elements && customElement.elements.length > 0 ? customElement.elements : []);
            });
        }
        return elements;
    }

    firstSpec(instructionData?: SFEInstructionDataResponseDTO): void {
        if (instructionData.instructionData.length > 1) {
            this.domain.showSpecInstIdx = -1;
        } else {
            this.domain.showSpecInstIdx = 0;
        }
        this.setSpecificInstructions(instructionData, this.domain.selectedGroupManagementWoTabListingRow, false);
        this.getSavedElementsInstData(null, this.domain.selectedGroupManagementWoTabListingRow);
    }

    prevSpec(instructionData?: SFEInstructionDataResponseDTO): void {
        if (instructionData.instructionData.length > 1) {
            if (this.domain.showSpecInstIdx > -1) {
                this.domain.showSpecInstIdx--;
            }
        } else {
            if (this.domain.showSpecInstIdx > 0) {
                this.domain.showSpecInstIdx--;
            }
        }
        this.setSpecificInstructions(instructionData, this.domain.selectedGroupManagementWoTabListingRow, false);
        this.getSavedElementsInstData(null, this.domain.selectedGroupManagementWoTabListingRow);
    }

    nextSpec(instructionData?: SFEInstructionDataResponseDTO): void {
        if (this.domain.showSpecInstIdx < instructionData.instructionData.length - 1) {
            this.domain.showSpecInstIdx++;
            this.setSpecificInstructions(instructionData, this.domain.selectedGroupManagementWoTabListingRow, false);
            this.getSavedElementsInstData(null, this.domain.selectedGroupManagementWoTabListingRow);
        }
    }

    lastSpec(instructionData?: SFEInstructionDataResponseDTO): void {
        this.domain.showSpecInstIdx = instructionData.instructionData.length - 1;
        this.setSpecificInstructions(instructionData, this.domain.selectedGroupManagementWoTabListingRow, false);
        this.getSavedElementsInstData(null, this.domain.selectedGroupManagementWoTabListingRow);
    }

    firstSpecDisable(instructionData?: SFEInstructionDataResponseDTO): boolean {
        let ok = false;
        if (instructionData && instructionData.instructionData.length > 1) {
            if (this.domain.showSpecInstIdx == -1) {
                ok = true;
            }
        } else {
            if (this.domain.showSpecInstIdx == 0) {
                ok = true;
            }
        }
        if (!instructionData) {
            ok = true;
        }
        return ok;
    }

    nextSpecDisable(instructionData?: SFEInstructionDataResponseDTO): boolean {
        let ok = false;
        if (instructionData && this.domain.showSpecInstIdx == instructionData.instructionData.length - 1) {
            ok = true;
        }
        if (!instructionData) {
            ok = true;
        }
        if (instructionData && instructionData.instructionData.length == 0) {
            ok = true;
        }
        return ok;
    }

    completePartialModalClickCancel(): void {
        if (this.domain.fromSfeInstruction) {
            this.domain.dispatchEvent('OPERATION_CHANGED');
        }
        if (!objectIsEmpty(this.domain.currentSelectedBatch())) {
            this.unlockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk);
        }
    }

    hideTraceableItemAndValue(): boolean {
        return (lodash.get(this, 'userData.businessUnitObj.materialTransaction', 'F') != 'T');
    }

    sortTraceableGrid(): void {
        this.domain.tcLowerLevelList.set(lodash.sortBy(this.domain.tcLowerLevelList(), [ "ulWorkOrder", "llUlsn", "llPartNumber", "snLowerLevelPk" ]));
    }

    inventoryItemNumberBarcodEvent(keyEvent: any): void {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            let barCodeString = this.selectedInventoryItemNumber();
            if (barCodeString && barCodeString.startsWith('PN:')) {
                let keyValuePair = this.parseValueFromBarcodeString(barCodeString);
                if (keyValuePair['INV']) {
                    this.selectedInventoryItemNumber.set(keyValuePair['INV']);
                }
            }
            keyEvent.preventDefault();
            this.inventoryCheckCalledInternally.set(true);
            this.prepareTempInventoryItemDataOnBlur();
        }
    }

    formateBeforeSaving(params: TCMInventorySaveOrUpdateRequestDTO): void {
        if (typeof params.inventory.dateOfInventory === 'object') {
            params.inventory.dateOfInventory = dateToFrmtDateDetailedWithoutAmPm(params.inventory.dateOfInventory);
        }

        if (typeof params.inventory.dateRevised === 'object') {
            params.inventory.dateRevised = dateToFrmtDateDetailedWithoutAmPm(params.inventory.dateRevised);
        }

        if (typeof params.inventory.shelfLifeExpirationDate === 'object') {
            params.inventory.shelfLifeExpirationDate = dateToFrmtDate(params.inventory.shelfLifeExpirationDate);
        }

        if (typeof params.inventory.dateReceiverCompleted === 'object') {
            params.inventory.dateReceiverCompleted = dateToFrmtDate(params.inventory.dateReceiverCompleted);
        }

        if (typeof params.inventory.manufactureDate === 'object') {
            params.inventory.manufactureDate = dateToFrmtDate(params.inventory.manufactureDate);
        }

        if (typeof params.inventory.shelfLifeWipExpirationDate === 'object') {
            params.inventory.shelfLifeWipExpirationDate = dateToFrmtDateDetailedWithoutAmPm(params.inventory.shelfLifeWipExpirationDate);
        }

        if (typeof params.inventory.dateContainerOpened === 'object') {
            params.inventory.dateContainerOpened = dateToFrmtDateDetailedWithoutAmPm(params.inventory.dateContainerOpened);
        }

        if (typeof params.inventory.lifeLimitExpDate === 'object') {
            params.inventory.lifeLimitExpDate = dateToFrmtDate(params.inventory.lifeLimitExpDate);
        }
    }

    openGroupNoteModal(): void {
        this.isGroupAttRevised.set(false);
        this.isGroupTextRevised.set(false);
        showModal("#groupNoteModal");
    }

    groupNoteModalOkClicked(): void {
        if (this.isGroupAttRevised() || this.isGroupTextRevised()) {
            let params: SaveSfeGroupNotesRequestDTO = {
                "groupList":     [],
                "groupNoteText": this.isGroupTextRevised() ? this.groupNoteText() : null,
                "businessUnit":  this.userData.businessUnit
            };
            this.domain.groupManagementWoGridData.forEach(row => {
                params.groupList.push(this.prepareGroupRecordParam(row));
            });

            this.shopFloorExecutionService.saveSfeGroupNotes(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else if (data.sfeWorkOrderGroupList && data.sfeWorkOrderGroupList.length > 0) {
                    this.domain.groupManagementWoGridData.forEach(row => {
                        let group = data.sfeWorkOrderGroupList.find(grp => row.sfeWorkOrderGroupsPk === grp.sfeWorkOrderGroupsPk);
                        row.groupNoteAttachGrp = group.groupNoteAttachGrp;
                        row.groupNoteMtsn = group.groupNoteMtsn;
                        row.revision = group.revision;
                        this.updateDmWhereUsedListFromGroupNotesModal(row);
                    });
                }
            });
        }
    }

    groupTextModified(): void {
        this.isGroupTextRevised.set(true);
    }

    saveGroupNoteAttachment(attachmentGrp: number): void {
        this.domain.groupManagementWoGridData.forEach(row => {
            row.groupNoteAttachGrp = attachmentGrp;
        });
        this.isGroupAttRevised.set(true);
    }

    getSerialListingForGroupCreationGridConfig(): TipGridConfig<OperationStepBatchDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.sfeSerialListingForGroupCreationGridContainer);
        gridConfig.columns = this.shopFloorExecutionService.getSerialListingForGroupCreationGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.domain.focusWorkOrderCell) {
                let cell = e.component.getCellElement(this.domain.currentSelectedSerailListingForGroupCreationIdx, 'workOrder');
                e.component.focus(cell);
                e.component.editCell(this.domain.currentSelectedSerailListingForGroupCreationIdx, 'workOrder');
                this.domain.newRowWoCellFocusCount += 1;
                if (this.domain.newRowWoCellFocusCount >= 2) {
                    this.domain.focusWorkOrderCell = false;
                }
            } else if (this.domain.focusSerialNumberCell) {
                let cell = e.component.getCellElement(this.domain.currentSelectedSerailListingForGroupCreationIdx, 'serialNumber');
                e.component.editCell(this.domain.currentSelectedSerailListingForGroupCreationIdx, 'serialNumber');
                e.component.focus(cell);
                this.domain.focusSerialNumberCell = false;
            }
        };

        gridConfig.stateStoring = this.domain.sfeSerialListingForGroupCreationGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.domain.sfeSerialListingForGroupCreationGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType === "dataRow") {
                this.groupManagementGridInfo = {
                    "selectedRow": this.domain.currentSelectedSerialListingForGroupCreationRow,
                    "selectedIdx": this.domain.currentSelectedSerailListingForGroupCreationIdx,
                    "container":   this.domain.sfeSerialListingForGroupCreationGridContainer,
                    "gridData":    this.domain.sfeSerialListingForGroupCreationGridData,
                    "component":    this.sfeSerialListingForGroupCreationDataGrid()
                };
                if (e.dataField === "workOrder") {
                    e.editorElement.classList.add("uppercase");
                    this.domain.lastEditedSerializedGridCell = 'workOrder';
                    e.editorOptions.onValueChanged =  (args) => {
                        args.value = args.value.toUpperCase();
                        this.validateSerializedGroupCreationRow('workOrder', args);
                    };
                }
                if (e.dataField === "stepOrder") {
                    this.domain.lastEditedSerializedGridCell = 'stepOrder';
                    e.editorOptions.onValueChanged =  (args) => {
                        args.value = args.value;
                        this.validateSerializedGroupCreationRow('stepOrder', args);
                    };
                }
                if (e.dataField === "stepOrderSub") {
                    this.domain.lastEditedSerializedGridCell = 'stepOrderSub';
                    e.editorOptions.onValueChanged =  (args) => {
                        args.value = args.value;
                        this.validateSerializedGroupCreationRow('stepOrderSub', args);
                    };
                }
                if (e.dataField == 'serialNumber') {
                    e.editorElement.classList.add("uppercase");
                    this.domain.lastEditedSerializedGridCell = 'serialNumber';
                    e.editorOptions.onValueChanged = (args) => {
                        args.value = args.value.toUpperCase();
                        this.takeActionOnSerialNumberValueGrpCreationGrid(e.row.data, args.value);
                    };
                }
            }
        };

        gridConfig.onKeyDown = (e) => {
            if (e.event) {
                switch (e.event.key) {
                    case "Enter":
                        if (this.domain.lastEditedSerializedGridCell == 'serialNumber') {
                            e.handled = true;
                        } else if (this.domain.lastEditedSerializedGridCell == 'workOrder') {
                            e.handled = true;
                            this.domain.focusWorkOrderCell = false;
                            GridHelper.focusGridCell(e.component, this.domain.currentSelectedSerailListingForGroupCreationIdx, 'serialNumber');
                            e.component.editCell(this.domain.currentSelectedSerailListingForGroupCreationIdx, 'serialNumber');
                        }
                        break;
                    case "Tab":
                        if (this.domain.lastEditedSerializedGridCell == 'serialNumber') {
                            e.handled = true;
                        } else if (this.domain.lastEditedSerializedGridCell == 'workOrder') {
                            e.handled = true;
                            this.domain.focusWorkOrderCell = false;
                            GridHelper.focusGridCell(e.component, this.domain.currentSelectedSerailListingForGroupCreationIdx, 'serialNumber');
                            e.component.editCell(this.domain.currentSelectedSerailListingForGroupCreationIdx, 'serialNumber');
                        }
                        break;
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            e.component.selectRowsByIndexes([e.rowIndex]);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRowsByIndexes([e.rowIndex]);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.domain.currentSelectedSerialListingForGroupCreationRow = e.selectedRowsData[0];
            this.domain.currentSelectedSerailListingForGroupCreationIdx = this.domain.sfeSerialListingForGroupCreationGridData.indexOf(e.selectedRowsData[0]);
        };

        return gridConfig;
    }

    //field name is the field currently being validated, row data is the current snapshot of selected row
    //args contains the previous and current value of selected field
    async validateSerializedGroupCreationRow(fieldName: string, args: any): Promise<void> {
        if (this.isStepInfoFetchRequired(fieldName, args.value)) {
            await this.getStepsInfoForGroupOpCodeAndWoSpecific([args.value]);
        }
        const failObj = await this.validateSerializedGroupCreationGridFieldsEntry(fieldName, args.value);
        if (!failObj || failObj.isActionRequired) {
            this.actionAfterValidatingGroupCreationGridFields(failObj, fieldName, args.value, args.previousValue);
        }
    }

    isStepInfoFetchRequired(fieldName: string, fieldValue: string): boolean {
        if (fieldName != 'workOrder') {
            return false;
        }
        const alreadyFetched = this.domain.groupCreationStepsCandidateDetailInfo.some(detailInfo =>
            detailInfo.workOrder?.workOrder == fieldValue);
        return !alreadyFetched;
    }

    actionAfterValidatingGroupCreationGridFields(failObj: ValidationFailObj, fieldVerified: string, fieldValue: any, previousFieldValue: any): void {
        if (failObj) {
            this.takeValidationFailMeasurementsForSerializedGroupRow(failObj, fieldVerified, previousFieldValue);
        } else {
            this.takeValidationPassMeasurementsForSerialziedGroupRow(fieldVerified, fieldValue);
        }
    }

    takeValidationPassMeasurementsForSerialziedGroupRow(fieldVerified: string, fieldValue: any): void {
        this.groupManagementGridInfo.selectedRow[fieldVerified] = fieldValue.toUpperCase();
        if (fieldVerified == 'workOrder') {
            if (this.groupManagementGridInfo.container == 'sfeSerialListingForGroupCreationGridContainer') {
                this.domain.focusWorkOrderCell = false;
                this.domain.focusSerialNumberCell = true;
            } else {
                this.domain.focusWoTabWoCell = false;
                this.domain.focusWoTabSerialCell = true;
            }
        } else if (fieldVerified == 'stepOrder' || fieldVerified == 'stepOrderSub') {
            this.validateSerialNumberOnStepSubStepPopulation();
        }
    }

    takeValidationFailMeasurementsForSerializedGroupRow(failObj: ValidationFailObj, fieldVerified: string, previousFieldValue: any): void {
        this.messageDialogBoxService.show(failObj.message, MESSAGE_DIALOG_BOX.OK).then(() => {
            if (failObj.failedField == 'dataSegments') {
                this.initiateDeleteSerializedGroupCreationGridRow(true);
            } else {
                this.groupManagementGridInfo.selectedRow[fieldVerified] = previousFieldValue;
            }
        });
    }

    validateSerialNumberOnStepSubStepPopulation(): void {
        if (isNullOrEmpty(this.groupManagementGridInfo.selectedRow.stepOrder) ||
            isNullOrEmpty(this.groupManagementGridInfo.selectedRow.stepOrderSub) ||
            isNullOrEmpty(this.groupManagementGridInfo.selectedRow.serialNumber)) {
            this.groupManagementGridInfo.component.getGridInstance().selectRows([this.groupManagementGridInfo.selectedRow], false);
        } else {
            this.takeActionOnSerialNumberValueGrpCreationGrid(this.groupManagementGridInfo.selectedRow, this.groupManagementGridInfo.selectedRow.serialNumber);
        }
    }

    //selectedRow is the snapshot of row data from grid that are currently being updated and not finalised
    validateSerializedGroupCreationGridFieldsEntry(fieldToBeVerified: string, fieldValue: any): Promise<ValidationFailObj> {
        //this is the last stable version of this row
        let currentSelectedRow = this.groupManagementGridInfo.selectedRow;
        let failureMessage = this.getVariMessage("THE_WORK_ORDER_ENTERED_DOES_NOT_EXIST_ON_THE_ROUTING_WITH_AN_OPEN_OPERATION_STATUS");
        let validationFailObj: ValidationFailObj = {
            "message":          failureMessage,
            "failedField":      fieldToBeVerified,
            "isActionRequired": true
        };
        if (isNullOrEmpty(this.domain.validStepsCandidateForGroupCreate) || this.domain.validStepsCandidateForGroupCreate.length == 0) {
            return Promise.resolve(validationFailObj);
        }
        let recordFound: GWorkOrderOperationSteps[] = null;
        if (fieldToBeVerified == 'workOrder') {
            recordFound = this.domain.validStepsCandidateForGroupCreate.filter(record =>
                record.workOrder == fieldValue);

            let lessSerialValidationFailureMessage = this.validateLessSerialNumberInWorkOrderForGroupManagement(fieldValue,
                this.domain.groupCreationStepsCandidateDetailInfo);
            if (!isNullOrEmpty(lessSerialValidationFailureMessage)) {
                validationFailObj.message = lessSerialValidationFailureMessage;
                return Promise.resolve(validationFailObj);
            }

            if (recordFound && recordFound.length == 1) {
                currentSelectedRow.stepOrder = recordFound[0].stepOrder;
                currentSelectedRow.stepOrderSub = recordFound[0].stepOrderSub;
                currentSelectedRow.operationCode = this.domain.selectedOperationRecordForGroupCreation.operationCode;
                currentSelectedRow.operationDesc = this.domain.selectedOperationRecordForGroupCreation.operationDesc;
            } else if (recordFound && recordFound.length > 1) {
                this.serialGroupStepSelectGridContainer = 'serialGroupStepSelectGridContainer';
                this.serialGroupStepSelectGridGenericName = 'serialGroupSelectGridGenericName';
                this.serialGroupStepSelectGridConfig = this.getSerialGroupStepSelectGridConfig();
                this.serialGroupStepSelectGridData = lodash.cloneDeep(recordFound);
                showModal('#serialGroupStepSelectModal');
                return Promise.resolve({
                    "message":          null,
                    "failedField":      null,
                    "isActionRequired": false
                });
            }
        } else if (fieldToBeVerified == 'stepOrder' || fieldToBeVerified == 'stepOrderSub') {
            if (isNullOrEmpty(currentSelectedRow.workOrder)) {
                return Promise.resolve(validationFailObj);
            }
            let stepOrder = fieldToBeVerified == 'stepOrder' ? fieldValue : currentSelectedRow.stepOrder;
            let stepOrderSub = fieldToBeVerified == 'stepOrderSub' ? fieldValue : currentSelectedRow.stepOrderSub;
            recordFound = this.domain.validStepsCandidateForGroupCreate.filter(record =>
                record.workOrder == currentSelectedRow.workOrder
                && record.operationCode == this.domain.selectedOperationRecordForGroupCreation.operationCode
                && record.stepOrder == stepOrder
                && record.stepOrderSub == stepOrderSub);
        }
        if (recordFound?.length > 0) {
            return this.prepareAndPerformDataSegmentListingValidation(this.domain.woOpStepToDataSegmentListMap, recordFound[0]).then(message => {
                if (!isNullOrEmpty(message)) {
                    return {
                        "message":          message,
                        "failedField":      'dataSegments',
                        "isActionRequired": true
                    };
                }
            });
        } else {
            return Promise.resolve(validationFailObj);
        }
    }

    getSerialGroupStepSelectGridConfig(): TipGridConfig<GWorkOrderOperationSteps> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.serialGroupStepSelectGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.shopFloorExecutionService.getSerialGroupStepSelectGridColumns(this.lang());
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    setTimeout(() => {
                        this.serialGroupStepSelectModalOkClicked();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    serialGroupStepSelectModalOkClicked(): void {
        hideModal('#serialGroupStepSelectModal');

        let stepSelectDataGrid = this.serialGroupSelectDataGrid().getGridInstance();
        let stepSelectkeys = stepSelectDataGrid.getSelectedRowKeys();

        if (stepSelectkeys && stepSelectkeys.length == 1) {
            let currentSelectedRow = this.groupManagementGridInfo.selectedRow;
            let newValue = lodash.cloneDeep(stepSelectkeys[0].workOrder);
            let previousValue = lodash.cloneDeep(currentSelectedRow.workOrder);

            currentSelectedRow.stepOrder = stepSelectkeys[0].stepOrder;
            currentSelectedRow.stepOrderSub = stepSelectkeys[0].stepOrderSub;
            currentSelectedRow.operationCode = this.domain.selectedOperationRecordForGroupCreation.operationCode;
            currentSelectedRow.operationDesc = this.domain.selectedOperationRecordForGroupCreation.operationDesc;

            this.prepareAndPerformDataSegmentListingValidation(this.domain.woOpStepToDataSegmentListMap, stepSelectkeys[0]).then(message => {
                let failObj = null;
                if (!isNullOrEmpty(message)) {
                    failObj = {
                        "message":     message,
                        "failedField": 'dataSegments'
                    };
                }
                this.actionAfterValidatingGroupCreationGridFields(failObj, 'workOrder', newValue, previousValue);
            });
        }
    }

    prepareAndPerformDataSegmentListingValidation(opStepToDataSegmentListingMap: Map<string, string>, stepCandidate: GWorkOrderOperationSteps): Promise<string> {
        let currentSerializedRowIndex = this.groupManagementGridInfo.selectedIdx;
        let gridData = this.groupManagementGridInfo.gridData;
        let workOrderData = this.findWorkOrderSpecificGroupStepCandidate(stepCandidate.workOrder).map(detailInfo => detailInfo.workOrder);
        let opStepObj: OpStepObj = {
            "operationStep": stepCandidate,
            "workOrder":     workOrderData[0],
            "operationCode": this.domain.selectedOperationRecordForGroupCreation
        };
        return this.validateDataSegmentListingForSerializedGroupCreation(opStepToDataSegmentListingMap, opStepObj,
            currentSerializedRowIndex > 0 ? gridData[currentSerializedRowIndex - 1].dataSegments : null).then(validationResult => {
            if (validationResult.success) {
                this.groupManagementGridInfo.selectedRow.dataSegments = validationResult.dataSegments;
                return null;
            } else {
                return validationResult.message;
            }
        });
    }

    validateDataSegmentListingForSerializedGroupCreation(opStepToDataSegmentListingMap: Map<string, string>, opStepObj: OpStepObj,
                                                         previousListing: string): Promise<DataSegmentListingValidationObj> {
        return this.findDataSegmentListingForOpStep(opStepToDataSegmentListingMap, opStepObj).then(currentDataSegmentListing => {
            if (previousListing && previousListing != currentDataSegmentListing) {
                let message = this.getVariMessage("THE_WORK_ORDER_SERIAL_NUMBER_HAS_DATA_SEGMENTS_THAT_DO_NOT_MATCH_THE_PREVIOUS_ENTRY_FOR_THE_GROUP");
                message = message.replace("%1%", currentDataSegmentListing);
                message = message.replace("%2%", previousListing);
                return {
                    "success": false,
                    "message": message
                };
            } else {
                return {
                    "success":      true,
                    "dataSegments": currentDataSegmentListing
                };
            }
        });
    }

    findDataSegmentListingForOpStep(opStepToDataSegmentListingMap: Map<string, string>, opStepObj: OpStepObj): Promise<string> {
        let keyForOpStep = this.formUniqueKeyForSpecificOpStep(opStepObj.operationStep);
        if (objectIsEmpty(opStepToDataSegmentListingMap) || isNullOrEmpty(opStepToDataSegmentListingMap[keyForOpStep])) {
            return this.fetchCustomDataSegmentsFromBothOpAndSpecInst(opStepObj).then(dataSegmentListing => {
                opStepToDataSegmentListingMap.set(keyForOpStep, dataSegmentListing);
                return dataSegmentListing;
            });
        } else {
            return Promise.resolve(opStepToDataSegmentListingMap.get(keyForOpStep));
        }
    }

    fetchCustomDataSegmentsFromBothOpAndSpecInst(opStepObj: OpStepObj): Promise<string> {
        let operationStepData = opStepObj.operationStep;
        let workOrderData = opStepObj.workOrder;
        let operationData = opStepObj.operationCode;
        let params: SFEInstructionDataRequestDTO = this.populateParamsForFechingCustomElementsFromOpAndSpecInst(operationStepData, workOrderData, operationData);
        return firstValueFrom(this.shopFloorExecutionService.getCustomElementsFromBothOpAndSpecInst(params)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK).then(response => {
                    return "";
                });
            } else if (data.customElementsFromOpAndSpecInst.length > 0) {
                return this.getDataSegmentListingString(data.customElementsFromOpAndSpecInst);
            } else {
                return "";
            }
        });
    }

    populateParamsForFechingCustomElementsFromOpAndSpecInst(operationStepData: GWorkOrderOperationSteps,
                                                            workOrderData: GWorkOrders, operationData: GOperation): SFEInstructionDataRequestDTO {
        return {
            "operationCode":        operationStepData.operationCode,
            "opcodeRevision":       operationStepData.opcodeRevision,
            "partNumber":           workOrderData.partNumber,
            "partRevision":         workOrderData.partRevision,
            "workOrder":            operationStepData.workOrder,
            "stepOrder":            operationStepData.stepOrder,
            "subStepOrder":         operationStepData.stepOrderSub,
            "routeCode":            workOrderData.templateRouteCodeUsed,
            "routeNumber":          workOrderData.templateRouteNumberUsed,
            "businessUnit":         this.userData.businessUnit,
            'planNumber':           operationStepData.planNumber,
            'planRevision':         operationStepData.planRevision,
            //this is for feching spec inst custom data
            'isFromSFEInstruction': true,
            'gOperationPk':         operationData.goperationPk,
        };
    }

    getDataSegmentListingString(customElementsList: CustomElementDTO[]): string {
        let segmentNames = customElementsList.map(customElement => customElement.label);
        segmentNames.sort();
        return segmentNames.toString();
    }

    addAdditionalInfoForValidSerializedGroupCreateRow(rowData) {
        let stepSpecificInfo = this.findSpecificStepFromAllCandidates(rowData);
        if (stepSpecificInfo) {
            rowData.minStepSn = stepSpecificInfo.minStepSn;
            //populate serial to serialPk map
            let gSerialRecord = stepSpecificInfo.gSerialAssignList.find(serialRecord => serialRecord.serialnum == rowData.serialNumber || serialRecord.serialnum == rowData.serialNum);
            let serialNum = "";
            if (rowData.serialNumber) {
                serialNum = rowData.serialNumber;
            } else {
                serialNum = rowData.serialNum;
            }
            this.domain.serialNumToSerialPkForGroupCreation[serialNum] = gSerialRecord.gserialAssignPk;
        }
    }

    takeActionOnSerialNumberValueGrpCreationGrid(rowData: OperationStepBatchDTO, changedSerialValue: string): void {
        this.validateSerialNumberForSerializedGroupCreation(rowData, changedSerialValue).then(errorObj => {
            if (errorObj) {
                if (errorObj.deleteRow) {
                    this.initiateDeleteSerializedGroupCreationGridRow(true);
                } else {
                    this.domain.currentSelectedSerialListingForGroupCreationRow.serialNumber = changedSerialValue;
                    this.sfeSerialListingForGroupCreationDataGrid().getGridInstance().selectRows([this.domain.currentSelectedSerialListingForGroupCreationRow], false);
                }
            } else {
                this.serializedGroupGridSerialNumberValidationPassAction(changedSerialValue);
            }
        });
    }

    serializedGroupGridSerialNumberValidationPassAction(changedSerialValue) {
        if (this.groupManagementGridInfo.container == 'sfeSerialListingForGroupCreationGridContainer') {
            this.groupManagementGridInfo.selectedRow.serialNumber = changedSerialValue;
            this.addAdditionalInfoForValidSerializedGroupCreateRow(this.groupManagementGridInfo.selectedRow);
            this.addNewSerializedGroupCreationRow();
        } else {
            this.groupManagementGridInfo.selectedRow.serialNum = changedSerialValue;
            this.addAdditionalInfoForValidSerializedGroupCreateRow(this.groupManagementGridInfo.selectedRow);
            this.addNewRowUnderAGroup();
        }
    }

    validateSerialNumberForSerializedGroupCreation(selectedRow: OperationStepBatchDTO, serialEntered: string): Promise<{'deleteRow': boolean}> {
        let errorObj = {
            "deleteRow": true
        };
        let failureMessage = this.getVariMessage("PLEASE_ENTER_A_WORK_ORDER_SERIAL_NUMBER_COMBINATION");

        //Validate whether this seial is a valid serial under the wo and not already completed
        let stepSpecificCandidate = this.findSpecificStepFromAllCandidates(selectedRow);
        if (objectIsEmpty(stepSpecificCandidate) || !stepSpecificCandidate.serializedWorkOrder
            || !stepSpecificCandidate.gSerialUnassigned || stepSpecificCandidate.gSerialUnassigned.length == 0) {
            this.showValidationMsgForSerialNumberField(failureMessage);
            return Promise.resolve(errorObj);
        }

        //Chcek if there are any open serials that are already not assigned to a group
        let availableSerials = lodash.cloneDeep(stepSpecificCandidate.gSerialUnassigned);
        if (stepSpecificCandidate.existingGroupsForSerials && stepSpecificCandidate.existingGroupsForSerials.length > 0) {
            let assignedSerialsInGroup = stepSpecificCandidate.existingGroupsForSerials.map(woGroup => woGroup.serialNum);
            availableSerials = stepSpecificCandidate.gSerialUnassigned.filter(serialNum => !assignedSerialsInGroup.includes(serialNum));
            if (!availableSerials || availableSerials.length == 0 || (stepSpecificCandidate.gSerialUnassigned.includes(serialEntered) && !availableSerials.includes(serialEntered))) {
                this.showValidationMsgForSerialNumberField(this.getVariMessage("SERIAL_ALREADY_ASSIGNED_TO_GROUP"));
                return Promise.resolve(errorObj);
            }
        }

        if (!availableSerials.includes(serialEntered)) {
            this.showValidationMsgForSerialNumberField(failureMessage);
            return Promise.resolve(errorObj);
        }

        if (isNullOrEmpty(selectedRow.stepOrder) || isNullOrEmpty(selectedRow.stepOrderSub) || isNullOrEmpty(selectedRow.workOrder)) {
            this.showValidationMsgForSerialNumberField(failureMessage);
            errorObj.deleteRow = false;
            return Promise.resolve(errorObj);
        }

        //check for duplicate rows
        if (this.groupManagementGridInfo.gridData?.length > 0) {
            let idx = 0;
            let alreadyHaveThisCombination = false;
            this.groupManagementGridInfo.gridData.forEach(serializedGroupRow => {
                let { workOrder, serialNumber, stepOrder, stepOrderSub, serialNum } = serializedGroupRow;
                if (idx != this.domain.currentSelectedSerailListingForGroupCreationIdx
                    && workOrder == this.groupManagementGridInfo.selectedRow.workOrder
                    && (serialNumber == serialEntered || serialNum == serialEntered)
                    && stepOrder == this.groupManagementGridInfo.selectedRow.stepOrder
                    && stepOrderSub == this.groupManagementGridInfo.selectedRow.stepOrderSub) {
                    alreadyHaveThisCombination = true;
                }
            });
            if (alreadyHaveThisCombination) {
                this.showValidationMsgForSerialNumberField(this.getVariMessage("DUPLICATE_WORK_ORDER_SERIAL_NUMBER_COMBINATION"));
                return Promise.resolve(errorObj);
            }
            idx += 1;
        }

        //Serial completion validation, requiremnt no WR-TWJ-2038-JMW-0002.15
        let groupMangementInfo: OperationStepBatchDTO = {
            "workOrder":                stepSpecificCandidate.workOrderOperationStep.workOrder,
            "operationCode":            stepSpecificCandidate.workOrderOperationStep.operationCode,
            "stepOrder":                stepSpecificCandidate.workOrderOperationStep.stepOrder,
            "stepOrderSub":             stepSpecificCandidate.workOrderOperationStep.stepOrderSub,
            "gworkOrderOperStepsPk":    stepSpecificCandidate.workOrderOperationStep.gworkOrderOperStepsPk,
            "allOpStepsForWo":          stepSpecificCandidate.allStepsInWo,
            "preventIfPriorIncomplete": this.domain.selectedOperationRecordForGroupCreation.preventIfPriorIncomplete
        };
        let serialList = [
            {
                "serialnum": serialEntered
            }
        ];
        return this.prevalidate(serialList, false, groupMangementInfo).then(() => {
            if (!objectIsEmpty(this.domain.failedOpSerialNumbers)) {
                this.showValidationMsgForSerialNumberField(this.getVariMessage("WARN_PREVENT_PRIOR_SERIALIZED_SIMPLE"));
                errorObj.deleteRow = true;
                return errorObj;
            } else if (!objectIsEmpty(this.domain.openNcSerialNumbers)) {
                if (this.domain.selectedOperationRecordForGroupCreation.warnOfOpenNc == 'T') {
                    let message = this.getVariMessage("WARN_MSG_WHEN_OPEN_NC").replace("%1%", this.domain.openNcSerialNumbers.toString());
                    this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                return null;
                            } else {
                                return errorObj;
                            }
                        });
                } else if (this.domain.selectedOperationRecordForGroupCreation.allowProWOpennc == 'F') {
                    let message = this.getVariMessage("ALLOW_PROCESS_WHEN_OPEN_NC_MSG").replace("%1%", this.domain.openNcSerialNumbers.toString());
                    this.showValidationMsgForSerialNumberField(message);
                    return errorObj;
                }
            } else {
                return null;
            }
        });
    }

    showValidationMsgForSerialNumberField(message: string): void {
        this.focusId = "";
        this.domain.warningMessage.set(message);
        showModal('#sfeWarningMsgWithDomainMessage');
    }

    findSpecificStepFromAllCandidates(selectedRow: OperationStepBatchDTO): OpCodeSpecificSerializedGroupCreateInfoDTO {
        let stepSpecificCandidate = this.domain.groupCreationStepsCandidateDetailInfo.find(record =>
            record.workOrderOperationStep.workOrder == selectedRow.workOrder
            && record.workOrderOperationStep.operationCode == this.domain.selectedOperationRecordForGroupCreation.operationCode
            && record.workOrderOperationStep.stepOrder == selectedRow.stepOrder
            && record.workOrderOperationStep.stepOrderSub == selectedRow.stepOrderSub);
        return stepSpecificCandidate;
    }

    createSfeWorkOrderGroupsBySelectingSerialNum(): void {
        hideModal('#createGroupModal');
        this.initializeOrResetSerializedGroupcreationValues();
        this.domain.sfeSerialListingForGroupCreationGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.domain.sfeSerialListingForGroupCreationGridContainer,
            this.domain.sfeSerialListingForGroupCreationGenericName, this.sfeSerialListingForGroupCreationDataGrid().getGridInstance());
        this.domain.sfeSerialListingForGroupCreationGridConfig = this.getSerialListingForGroupCreationGridConfig();
        this.domain.rowIdentifierForGroupCreationRow = 0;
        showModal('#createGroupBySelectSerialModal');
        this.verifyAndPrePopulateOpCodeOnSerialGroupCreatePrompt();
    }

    verifyAndPrePopulateOpCodeOnSerialGroupCreatePrompt(): void {
        let operationCode = lodash.get(this, "domain.currentOperationInfo.woOperationStepRecord.operationCode", null);
        if (!isNullOrEmpty(operationCode)) {
            this.domain.opCodeForGroup = operationCode;
            this.validateOpCodeForGroupManagementCreation(operationCode, true);
        }
    }

    initializeOrResetSerializedGroupcreationValues(): void {
        this.domain.sfeSerialListingForGroupCreationGridData = [];
        this.domain.currentSelectedSerialListingForGroupCreationRow = {};
        this.domain.currentSelectedSerailListingForGroupCreationIdx = -1;
        this.domain.validStepsCandidateForGroupCreate = [];
        this.domain.groupCreationStepsCandidateDetailInfo = [];
        this.domain.selectedOperationRecordForGroupCreation =  {};
        this.domain.serialNumToSerialPkForGroupCreation = new Map();
        this.domain.opCodeForGroup = "";
        this.domain.lastEditedSerializedGridCell = "";
        this.domain.woOpStepToDataSegmentListMap = new Map();
    }

    cancelSerializedGroupCreation(): void {
        this.messageDialogBoxService.show(this.getVariMessage('ALL_DATA_IN_THE_GRID_WILL_BE_REMOVED_AND_THE_GROUP_CREATION_WILL_BE_CANCELLED_DO_YOU_WISH_TO_CONTINUE'),
            MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                hideModal('#createGroupBySelectSerialModal');
                this.initializeOrResetSerializedGroupcreationValues();
            }
        });
    }

    addNewSerializedGroupCreationRow(): void {
        let emptyRow: OperationStepBatchDTO = {
            "workOrder":    "",
            "serialNumber": "",
            "stepOrder":    0,
            "stepOrderSub": 0,
            "identifier":   this.domain.rowIdentifierForGroupCreationRow
        };
        this.domain.sfeSerialListingForGroupCreationGridData.push(emptyRow);
        this.domain.rowIdentifierForGroupCreationRow += 1;
        this.domain.currentSelectedSerailListingForGroupCreationIdx = this.domain.sfeSerialListingForGroupCreationGridData.length - 1;
        this.domain.currentSelectedSerialListingForGroupCreationRow = this.domain.sfeSerialListingForGroupCreationGridData[this.domain.currentSelectedSerailListingForGroupCreationIdx];
        this.domain.focusWorkOrderCell = true;
        this.domain.newRowWoCellFocusCount = 0;
        let dataGrid = this.sfeSerialListingForGroupCreationDataGrid().getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedSerialListingForGroupCreationRow], false);
        dataGrid.refresh();
    }

    deleteSerializedGroupCreationRow(datagrid: dxDataGrid, rowKeys: OperationStepBatchDTO): void {
        let index = this.groupManagementGridInfo.gridData.indexOf(rowKeys[0]);
        this.groupManagementGridInfo.gridData.splice(index, 1);
        if (index > 0) {
            index -= 1;
            datagrid.selectRowsByIndexes([ index ]);
            if (this.groupManagementGridInfo.container == 'sfeGroupManagementWoGridContainer') {
                this.domain.newGroupRowCount -= 1;
                if (this.domain.newGroupRowCount == 0) {
                    this.domain.allowGroupManagementWoGridCellEdit = false;
                }
            }
        }
    }

    initiateDeleteSerializedGroupCreationGridRow(deleteDueToValidationFail: boolean = false): void {
        let dataGrid = this.groupManagementGridInfo.component.getGridInstance();
        let rowKeys = dataGrid.getSelectedRowKeys();
        if (rowKeys?.length > 0) {
            if (deleteDueToValidationFail) {
                this.deleteSerializedGroupCreationRow(dataGrid, rowKeys);
            } else {
                let warningMsg = this.lang().DELETE_RECORD_CONFIRM;
                this.messageDialogBoxService.show(warningMsg, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        this.deleteSerializedGroupCreationRow(dataGrid, rowKeys);
                    }
                });
            }
        }
    }

    disableDeleteSerializedGroupCreateRow(): boolean {
        return !this.domain.sfeSerialListingForGroupCreationGridData
        || this.domain.sfeSerialListingForGroupCreationGridData.length == 0
        || objectIsEmpty(this.domain.currentSelectedSerialListingForGroupCreationRow);
    }

    openGroupCreationOptionPrompt(): void {
        hideModal('#groupManagementModal');
        showModal('#createGroupModal');
    }

    serializedGroupCreateOpCodeBarCodeEvent(keyEvent: any): void {
        if (keyEvent.keyCode == 13) {
            this.validateOpCodeForGroupManagementCreation(this.domain.opCodeForGroup);

        }
    }

    addNewRowUnderAGroup(): void {
        this.domain.allowGroupManagementWoGridCellEdit = true;
        let newGroupRow: OperationStepBatchDTO = {
            "groupNumber":   this.domain.selectedGroupManagementWoTabListingRow.groupNumber,
            "groupQuantity": 1,
            "isNew":         true
        };
        this.domain.groupManagementWoGridData.push(newGroupRow);
        this.domain.focusWoTabWoCell = true;
        this.domain.woTabWoCellFocusCount = 0;
        this.domain.newGroupRowCount += 1;
        this.domain.groupManagementWoTabListingSelectedIdx = this.domain.groupManagementWoGridData.length - 1;
        this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[this.domain.groupManagementWoTabListingSelectedIdx];
        let dataGrid = this.sfeGroupManagementWoDataGrid().getGridInstance();
        dataGrid.refresh();
        dataGrid.selectRowsByIndexes([this.domain.groupManagementWoTabListingSelectedIdx]);
    }

    cancelGroupMangementWoGridChanges(): void {
        this.domain.allowGroupManagementWoGridCellEdit = false;
        this.domain.groupManagementWoGridData = this.domain.groupManagementWoGridData.filter(woGridRow => !woGridRow.isNew);
        this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[0];
        this.domain.groupManagementWoTabListingSelectedIdx = 0;
        this.domain.newGroupRowCount = 0;
        let dataGrid = this.sfeGroupManagementWoDataGrid().getGridInstance();
        dataGrid.selectRows([this.domain.selectedGroupManagementWoTabListingRow], false);
    }

    disableNavBackInSerializedGroupCreate() {
        return !this.domain.sfeSerialListingForGroupCreationGridData || this.domain.sfeSerialListingForGroupCreationGridData.length == 0
            || this.domain.currentSelectedSerailListingForGroupCreationIdx == 0;
    }

    disableNavForwardInSerializedGroupCreate(): boolean {
        return !this.domain.sfeSerialListingForGroupCreationGridData || this.domain.sfeSerialListingForGroupCreationGridData.length == 0
            || this.domain.currentSelectedSerailListingForGroupCreationIdx == this.domain.sfeSerialListingForGroupCreationGridData.length - 1;
    }

    navForwardInSerializedGroupCreate(): void {
        this.domain.currentSelectedSerailListingForGroupCreationIdx = this.domain.currentSelectedSerailListingForGroupCreationIdx + 1;
        this.domain.currentSelectedSerialListingForGroupCreationRow = this.domain.sfeSerialListingForGroupCreationGridData[this.domain.currentSelectedSerailListingForGroupCreationIdx];
        let dataGrid = this.sfeSerialListingForGroupCreationDataGrid().getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedSerialListingForGroupCreationRow], false);
    }

    navBackInSerializedGroupCreate(): void {
        this.domain.currentSelectedSerailListingForGroupCreationIdx = this.domain.currentSelectedSerailListingForGroupCreationIdx - 1;
        this.domain.currentSelectedSerialListingForGroupCreationRow = this.domain.sfeSerialListingForGroupCreationGridData[this.domain.currentSelectedSerailListingForGroupCreationIdx];
        let dataGrid = this.sfeSerialListingForGroupCreationDataGrid().getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedSerialListingForGroupCreationRow], false);
    }

    navToFirstInSerializedGroupCreate(): void {
        this.domain.currentSelectedSerailListingForGroupCreationIdx = 0;
        this.domain.currentSelectedSerialListingForGroupCreationRow = this.domain.sfeSerialListingForGroupCreationGridData[this.domain.currentSelectedSerailListingForGroupCreationIdx];
        let dataGrid = this.sfeSerialListingForGroupCreationDataGrid().getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedSerialListingForGroupCreationRow], false);
    }

    navToLastInSerializedGroupCreate(): void {
        this.domain.currentSelectedSerailListingForGroupCreationIdx = this.domain.sfeSerialListingForGroupCreationGridData.length - 1;
        this.domain.currentSelectedSerialListingForGroupCreationRow = this.domain.sfeSerialListingForGroupCreationGridData[this.domain.currentSelectedSerailListingForGroupCreationIdx];
        let dataGrid = this.sfeSerialListingForGroupCreationDataGrid().getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedSerialListingForGroupCreationRow], false);
    }

    validateSerializedGroupCreateRowEntries(enteredRows: OperationStepBatchDTO[]): boolean {
        let allValueInsertedProperly = true;
        enteredRows.forEach(serializedGroupRow => {
            if (this.checkForEmptySerializedGroupRow(serializedGroupRow)) {
                let idx = enteredRows.indexOf(serializedGroupRow);
                enteredRows.splice(idx, 1);
            } else if (isNullOrEmpty(serializedGroupRow.workOrder)
                || (isNullOrEmpty(serializedGroupRow.serialNumber) && isNullOrEmpty(serializedGroupRow.serialNum))
                || isNullOrEmpty(serializedGroupRow.stepOrder) || isNullOrEmpty(serializedGroupRow.stepOrderSub)) {
                allValueInsertedProperly = false;
            }
        });
        return allValueInsertedProperly;
    }

    checkForEmptySerializedGroupRow(dataRow: OperationStepBatchDTO): boolean {
        return isNullOrEmpty(dataRow.workOrder) && isNullOrEmpty(dataRow.serialNmber)
            && isNullOrEmpty(dataRow.stepOrder) && isNullOrEmpty(dataRow.stepOrderSub)
            && isNullOrEmpty(dataRow.serialNum);
    }

    disableSerializedGroupCreateOk(): boolean {
        return !(this.domain.sfeSerialListingForGroupCreationGridData && this.domain.sfeSerialListingForGroupCreationGridData.length > 0);
    }

    unconfirmLowerLevel(lowerLevel: TcLowerLevel): void {
        lowerLevel.qaConfirmed = 'F';
        lowerLevel.whoQaConfirmed = null;
        lowerLevel.dateQaConfirmed = null;
    }

    witnessModalTabChange(event: Event, tabId: string): void {
        if (tabId == 'witnessHistory') {
            this.getWitnessTransQuantityWithLoginIdDetails();
        } else if (tabId == 'witnessAuthenticate') {
            $("#witnessLoginId").trigger("focus");
        }
        openTabFunction(event, tabId);
    }

    witnessHistClickOk(event: Event): void {
        hideModal("#witnessModal");
        openTabFunction(event, 'witnessAuthenticate');
    }

    openTabFunction(evt, idName, specificTab?, specificTabLinks?) {
        openTabFunction(evt, idName, specificTab, specificTabLinks);
    }

    getWitnessHistConfig(): TipGridConfig<SfeWitnessTrans> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.witnessHistContainer); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getWitnessHistListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.witnessHistDataGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if ((keys.length == 0 || this.forceSelectFirstRow()) && this.witnessHistGridData && this.witnessHistGridData.length > 0) {
                e.component.selectRowsByIndexes([0]);
                this.forceSelectFirstRow.set(false);
                let rowdata = e.component.getSelectedRowsData()[0];
                if (rowdata) {
                    this.loadMemoText(rowdata);
                    this.witnessHistCommentAttachSettings.attachmentGrp = rowdata.attachmentGrp || 0;
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadMemoText(e.data);
                this.witnessHistCommentAttachSettings.attachmentGrp = e.data.attachmentGrp || 0;
            }
        };
        return gridConfig;
    }

    isOperationNotesReadOnly(): boolean {
        let groupManagementInfo = this.domain.shopDataOpenedFromGroupManagement() ? this.domain.selectedGroupManagementWoTabListingRow : null;
        let isOperationNotesReadOnly = this.domain.currentOperationInfo.isOperationNotesReadOnly || this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo)
            || this.domain.readonlyOpSteps() || this.domain.readonlyGroupOpStep() || !this.doesUserHaveSkill() || this.readOnlyShopDataOperationNotes();
        // only allocate / propagate when the value actually changed
        if (this.domain.operationAttachSettings.isViewOnly !== isOperationNotesReadOnly) {
            this.domain.operationAttachSettings = {
                ...this.domain.operationAttachSettings,
                isViewOnly: isOperationNotesReadOnly
            };
        }
        return isOperationNotesReadOnly;
    }
    openWoBomModal(): void {
        this.domain.woBOMGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_TRACEABILITY_BOM_GRID_CONTAINER;
        this.domain.woBOMGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_TRACEABILITY_BOM_GRID_GENERIC_NAME;
        this.domain.woBOMGridConfig = this.listBomGridConfig();
        this.domain.woBOMGridData = [];
        this.getWoBOM();
        showModal('#sfeWoBOMGrid');
    }

    getWoBOM() {
        if (lodash.get(this.domain.selectedWorkOrderData, "workOrder", null)) {
            let request: WoBOMRequestDTO = {
                "workOrder":    this.domain.selectedWorkOrderData.workOrder,
                "businessUnit": this.userData.businessUnit,
                "partNumber":   lodash.get(this.domain.selectedWorkOrderData, "partNumber", null)
            };

            this.shopFloorExecutionService.getWoBOM(request)
                .subscribe(data => {
                    if (data.message) {
                        this.showWarningMessageOk(data.message);
                        hideModal('#sfeWoBOMGrid');
                    } else {
                        this.domain.woBOMGridData = data.snBomLower;
                    }
                });
        }
    }

    listBomGridConfig(): TipGridConfig<SnBomLower> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.woBOMGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getBomGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;

        return gridConfig;
    }

    completeAllClicked(): void {
        if (this.domain.isMultipleOperationStepSelected()) {
            this.domain.completingMultipleSteps = true;
            this.completeMultipleSteps().then(() => {
                this.selectNextOperationStepOnCompleteAll();
            });
        } else {
            this.completions(true);
        }
    }

    selectNextOperationStepOnCompleteAll() {
        let indexNext = this.domain.originalOperationGridData().indexOf(this.multiSelectedStepsForOperations[this.multiSelectedStepsForOperations.length - 1]) + 1;
        let dataGrid = this.domain.sfeOperationsDataGrid.getGridInstance();
        dataGrid.deselectAll();
        if(indexNext >= 0 && indexNext < this.domain.originalOperationGridData().length - 1) {
            dataGrid.selectRowsByIndexes([indexNext]);
        }
        this.multiSelectedStepsForOperations = [];
    }

    async completeMultipleSteps(): Promise<void> {
        this.prepareSelectedStepsForCompletion();
        let completedSteps = 0;
        this.completedSteps = [];
        for (let step of this.multiSelectedStepsForOperations) {
            let hasSkill = await this.setCurrentOperation(step);
            if (!hasSkill) {
                this.stepFailed(step, completedSteps > 0);
                break;
            }

            let stepCompleted = await this.completeSingleStep();
            if (!stepCompleted) {
                this.stepFailed(step, completedSteps > 0);
                break;
            } else {
                completedSteps++;
                this.completedSteps.push(step);
            }
        }
        this.domain.completingMultipleSteps = false;
        this.loadWoOperationsList(this.domain.selectedWorkOrderData, false, false, true).then(() => this.advanceOperation());
        this.completedSteps = [];
    }

    prepareSelectedStepsForCompletion(): void {
        let dataGrid = this.domain.sfeOperationsDataGrid.getGridInstance();
        if (dataGrid) {
            this.multiSelectedStepsForOperations = dataGrid.getSelectedRowsData();
            this.multiSelectedStepsForOperations.sort((step1, step2) => {
                return this.compareStepOrders(step1, step2);
            });
        } else {
            this.multiSelectedStepsForOperations = [];
        }
    }

    stepFailed(step: ShopFloorWorkOrderStep, priorCompleted: boolean) {
        let warningMessage = this.getVariMessage("STEP_COMPLETION_FAILED");
        warningMessage = warningMessage.replace("%1%", step.stepOrder.toString());
        warningMessage = warningMessage.replace("%2%", step.stepOrderSub.toString());
        if (priorCompleted) {
            warningMessage = warningMessage + " " + this.getVariMessage("PRIOR_STEPS_COMPLETED");
        }
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
    }

    async completeSingleStep(): Promise<boolean> {
        this.completions(true);
        return new Promise<boolean>(resolve => this.domain.singleStepCompletionPromise = resolve);
    }

    limitKeyPress(event: any): void {
        if (event.charCode < 48 || event.charCode > 57) {
            event.preventDefault();
        }
    }

    isPartialCompleteDisallowed(): boolean {
        return isNullOrEmpty(this.updatePctCmplt()) && isNullOrEmpty(this.completionQty());
    }

    setEditorConfigForActionItemText(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 120;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.actionItemEdited('actionItemUpdated');
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = !this.canEditActionItem();

        setHtmlConfigToComponent(this.actionItemTextEditorComponent(), editorConfig);
    }

    setEditorConfigForResolutionText(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 120;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.actionItemEdited('resolutionUpdated');
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = !this.canEditActionItem();

        setHtmlConfigToComponent(this.resolutionTextEditorComponent(), editorConfig);
    }

    setEditorConfigForActionItemHistText(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 83;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = true;

        setHtmlConfigToComponent(this.actionItemHistTextEditorComponent(), editorConfig);
    }

    setEditorConfigForResolutionHistText(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 83;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = true;

        setHtmlConfigToComponent(this.resolutionHistTextEditorComponent(), editorConfig);
    }

    setEditorConfigSfeComments(): void  {
        setHtmlConfigToComponent(this.woChangeCommentsContainerComponet(), this.getEditorConfigSfeComments());
        setHtmlConfigToComponent(this.mfgChangeCommentsContainerComponet(), this.getEditorConfigSfeComments());
        setHtmlConfigToComponent(this.mfgPlanCommentsContainerComponet(), this.getEditorConfigSfeComments());
    }

    getEditorConfigSfeComments()  {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 95;
        editorConfig.toolbar = null;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            if (quillInstane) {
                removeFontOnPasteFromHtml(quillInstane);
            }
        };
        editorConfig.readOnly = true;
        return editorConfig;
    }

    customElementInit(elementId: number): void {
        this.customDataLoadStatus.set('shopData_' + elementId as string, false);
    }

    reverseOperationStatus(warrningMessage: string): void {
        this.messageDialogBoxService.show(warrningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.shopFloorExecutionService.reverseOperationStatus(this.getWorkOrderStep()).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.disableReverseFunction = true;
                        this.domain.currentOperationInfo.woOperationStepRecord.operationStatus = data.reversedOperationStatus;
                        if (data.reversedOperationStatus == "S") {
                            this.domain.currentOperationInfo.woOperationStepRecord.isStepReversedFromComplete = "T";
                        }
                        if (data.reversedOperationStatus == "W") {
                            this.domain.currentOperationInfo.woOperationStepRecord.mfgPercentageCmplt = 0;
                        }
                        let dataGrid = this.sfeOperationQuickDataGrid().getGridInstance();
                        dataGrid.selectRows([this.domain.currentOperationInfo.woOperationStepRecord.stepSn], false);
                        this.domain.opQuickGridDoNotSelectRow = true;
                        //To refresh batch records and operation record
                        let selectedOperationRow = this.domain.currentOperationInfo.woOperationStepRecord;
                        this.setCurrentOperation(selectedOperationRow);
                        this.changeSelectedOpRow(selectedOperationRow);
                    }
                });
            }
        });
    }

    disableReverseFunction(): boolean {
        return this.domain.sfeViewOnly() || objectIsEmpty(this.domain.currentOperationInfo) || objectIsEmpty(this.domain.currentOperationInfo.woOperationStepRecord) ||
            objectIsEmpty(this.domain.selectedWorkOrderData) || this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData) ||
            this.domain.disableReverseFunction || this.checkingForStatertedOperation() || this.checkingForCompletedOperation() || !this.doesUserHaveSkill();
    }

    checkingForStatertedOperation(): boolean {
        if (this.domain.currentOperationInfo.woOperationStepRecord.operationStatus !== 'S') {
            return false;
        }
        return !(this.domain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' &&
            this.domain.sfePwAdmin.allowReverseStartedOpStep === 'T'
            && this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg == 0);
    }

    checkingForCompletedOperation(): boolean {
        if (this.domain.currentOperationInfo.woOperationStepRecord.operationStatus !== 'C') {
            return false;
        }
        return !(this.domain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' &&
            this.domain.sfePwAdmin.allowReverseCompletedOpStep === 'T');
    }

    traceabilityMultipleWorkOrderClicked(): void {
        const currentWorkOrder = lodash.get(this, "domain.selectedWorkOrderData.workOrder", null);
        const workOrderFindFormParams = {
            "partNumber":                lodash.get(this, "domain.selectedWorkOrderData.partNumber", null),
            "disablePartNumber":         true,
            "partRevision":              lodash.get(this, "domain.selectedWorkOrderData.partRevision", null),
            "disablePartRevision":       true,
            "alternate":                 lodash.get(this, "domain.selectedWorkOrderData.alternate", null),
            "disableAlternate":          true,
            "checkAlternate":            true,
            "excludingWorkOrders":       currentWorkOrder ? [ currentWorkOrder ] : [],
            "excludeClsWorkOrders":      true,
            "projectId":                 lodash.get(this, "domain.selectedWorkOrderData.projectId", null),
            "taskId":                    lodash.get(this, "domain.selectedWorkOrderData.taskId", null),
            "planningGroup":             lodash.get(this, "domain.selectedWorkOrderData.planningGroup", null),
            "warehouse":                 lodash.get(this, "domain.selectedWorkOrderData.warehouse", null),
            "hostOrganization":          lodash.get(this, "domain.selectedWorkOrderData.hostOrganization", null),
            "parametersNeedToBeChecked": [ "projectId", "taskId", "planningGroup", "warehouse", "hostOrganization" ],
        };
            this.domain.workOrderFindFormContext = WORK_ORDER_FIND_FORM_CONTEXT.TRACEABILITY_MULTIPLE_WORK_ORDER;
            this.domain.workOrderFindFormComponent.loadComponent().then(element =>
                element.showFindForm(true, null, WORK_ORDER_FIND_FORM_CONTEXT.TRACEABILITY_MULTIPLE_WORK_ORDER, null, null, null, workOrderFindFormParams));

    }

    selectInput(id) {
        setTimeout(() => {
            $('#' + id).select();
        }, 50);
    }

    async handleTraceabilityMultipleWorkOrders(workOrders: WorkOrderFindFormListEvent) {
        if (!workOrders) {
            workOrders = [];
        }
        let newWorkOrders = workOrders.filter(woObj => !this.tcWorkOrderMap.has(woObj.workOrder));
        newWorkOrders.forEach(workOrder => {
            this.tcWorkOrderMap.set(workOrder.workOrder, workOrder);
            this.tcMultipleWorkOrders.push(workOrder);
        });
        this.loadOpenTraceableConfigurationsForWorkOrders(newWorkOrders).then( data => {
            let oneOrMoreWorkOrderHasOpenTc = newWorkOrders.length == 0 || data;
            if (!oneOrMoreWorkOrderHasOpenTc) {
                this.messageDialogBoxService.show(this.getVariMessage("NO_MATCHING_OPEN_TRACEABLE_CONFIGURATION_RECORD_FOUND"), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.handleUpdatedTcLowerLevelList();
            }

        });
    }

    /**
     *
     * @param workOrders array of work order object (must have the following properties: workOrder, orderQty)
     * @returns false if none of the work orders has any active open traceable configurations
     * Otherwise will return true
     */
     async loadOpenTraceableConfigurationsForWorkOrders(workOrders: SfeWorkOrderDTO[]): Promise<boolean> {
        let oneOrMoreWorkOrderHasOpenTc = false;
        for (let workOrder of workOrders) {
            let params: TcFilterRequestDTO = {
                "workOrder":                      workOrder.workOrder,
                "businessUnit":                   this.userData.businessUnit,
                "excludeCompletedConfigurations": true
            };
            const data = await firstValueFrom(this.tcDetailService.filterTraceableConfiguration(params));
            if (!data.message && data.itemList) {
                const hasTc = data.itemList.filter(item => item && item.lowerConfigurationList && item.lowerConfigurationList.length).length;
                if (hasTc) {
                    this.tcDetailService.updateTcDetailData(data.itemList, this, workOrder, true);
                    this.addCustomElementDataToLowerLevelRecords();
                    this.addCustomElementColumnsToLowerLevelGrid();
                    oneOrMoreWorkOrderHasOpenTc = true;
                }
            }
        }
        return oneOrMoreWorkOrderHasOpenTc;
    }

    //Moving time lapse batch select grid columns to controller
    //so that these can be accessible from instruction tab

    serializeDateBeforeUpdatingLowerLevel(lowerLevels: LowerConfigurationDTO[]): void {
        if (lowerLevels && lowerLevels.length > 0) {
            lowerLevels.forEach(lower => {
                lower.shelfLifeExpiration = dateToFrmtDateDetailedWithoutAmPm(lower.shelfLifeExpiration);
                lower.shelfLifeWipExpiration = dateToFrmtDateDetailedWithoutAmPm(lower.shelfLifeWipExpiration);
            });
        }
    }

    clearScreen(): void {
        this.setHeaderInfo(null);
        this.subMenuDisableAll();
        this.setSfeOperationQuickGridData();
        this.domain.clearNcData();
        this.domain.clearDomainForClearScreen();
        this.angularDataService.setOriginalOperationGridData(this.domain.originalOperationGridData());
        this.angularDataService.setSelectedWorkOrderData(null);
        this.angularDataService.setCurrentOperationInfo(null);
        let goToState = '/app/shopfloorexecution/sfelist';
        if (this.currentStateName() == goToState) {
            this.navigateWithReload(goToState, {});
        } else {
            this.navigate([goToState], {});
        }
    }

    productIdentReportDisabled(): boolean {
        if (!this.domain.selectedWorkOrderData || !this.domain.selectedWorkOrderData.workOrder) {
            return true;
        }
        return false;
    }

    triggerProductIdentReport(): void {
        let dataGrid = this.serialNumbersDataGrid().getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();

        this.productIdentReport.barcodeLabelOption = "C";
        this.productIdentReport.pdfType = "M";
        if (selectedRows.length > 0) {
            this.productIdentReport.labelOption = "S";
            this.productIdentReport.optionDisabled = false;
        } else {
            this.productIdentReport.labelOption = "Q";
            this.productIdentReport.optionDisabled = true;
        }
        showModal('#productIdentReportModal');
    }

    prepProductIdentReportFunction(): void {
        this.tipDownloadFileComponent().downloadFileFromServer({method: "POST", name: 'sfeProductIdentReport', fields: this.prepParamsForProductIdentReport()});
    }

    prepParamsForProductIdentReport(): any {
        let params: any = {};
        params.workOrder = this.domain.selectedWorkOrderData.workOrder ? this.domain.selectedWorkOrderData.workOrder : "";
        params.businessUnit = this.domain.selectedWorkOrderData.businessUnit;
        params.partNumber = this.domain.selectedWorkOrderData.partNumber ? this.domain.selectedWorkOrderData.partNumber : "";
        params.barcodeLabelOption = this.productIdentReport.barcodeLabelOption;
        params.labelOption = this.productIdentReport.labelOption;
        params.pdfType = this.productIdentReport.pdfType;
        let dataGrid = this.serialNumbersDataGrid().getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        let serialList = [];
        for (let  i = 0; i < selectedRows.length; i++) {
            serialList.push(selectedRows[i].serialNum);
        }
        params.serialNumbers = serialList;
        return params;
    }

    checkAuthenticationModalEvent(event: any, currentlyFocusedId: string, modalId: string): void {
        if (event.keyCode == 13) {
            this.carriageReturnPressed(currentlyFocusedId, modalId);
        } else if (event.keyCode == 9) {
            this.tabPressed(currentlyFocusedId, modalId);
        }
    }

    carriageReturnPressed(id: string, modalId: string): void {
        let isValidate = false;
        let idsOnCurrentModal = [];
        let currentModalAction = function() {};
        if (modalId === 'supervisorOverride') {
            isValidate = true;
            idsOnCurrentModal = [ "loginIdInput", "passwordInput", "authenticateSupervisor" ];
            currentModalAction = this.validateSupervisor.bind(this);
        } else if (modalId === 'witnessAuthenticate') {
            idsOnCurrentModal = [ "witnessLoginId", "witnessPassword", "witnessAuthenticate" ];
            currentModalAction = this.authWitnessLogin.bind(this);
        }

        switch (id) {
            case idsOnCurrentModal[0]:
                $("#" + idsOnCurrentModal[1]).trigger("focus");
                break;
            case idsOnCurrentModal[1]:
            case idsOnCurrentModal[2]:
                currentModalAction();
                break;
            default:
                $("#" + idsOnCurrentModal[0]).trigger("focus");
                break;
        }
    }

    tabPressed(id: string, modalId: string): void {
        let isValidate = false;
        let idsOnCurrentModal = [];
        let currentModalAction = function() {};
        if (modalId === 'supervisorOverride') {
            isValidate = true;
            idsOnCurrentModal = [ "loginIdInput", "passwordInput", "authenticateSupervisor" ];
            currentModalAction = this.validateSupervisor.bind(this);
        } else if (modalId === 'witnessAuthenticate') {
            idsOnCurrentModal = [ "witnessLoginId", "witnessPassword", "witnessAuthenticate" ];
            currentModalAction = this.authWitnessLogin.bind(this);
        }

        switch (id) {
            case idsOnCurrentModal[1]:
                break;
            case idsOnCurrentModal[2]:
                currentModalAction();
                break;
            default:
                break;
        }
    }

    getDuplicateInventoryWarningGridConfig(): TipGridConfig<DuplicateInventoryForSingleUseItemNumberResultDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.duplicateInventoryForTcLowerGridContainer);  //Load default config from Grid Component
        this.duplicateInventoryTcLowerGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.duplicateInventoryForTcLowerGridContainer,
            this.duplicateInventoryForTcLowerGridGenericName, this.duplicateInventoryTcLowerDataGrid().getGridInstance());
        gridConfig.columns = this.shopFloorExecutionService.getDuplicateInventoryWarningGridConfigColumns(this.lang());

        gridConfig.height = 300;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };

        gridConfig.stateStoring = this.duplicateInventoryTcLowerGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.duplicateInventoryTcLowerGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    duplicateInventoryModalClickOk() {
        hideModal("#duplicateInventoryWarningModalForTCLower");
        this.continueSelectInventoryItemNumber(this.pendingInventoryListAfterDuplicateWarning);
        this.pendingInventoryListAfterDuplicateWarning = [];
    }

    handleLlSerialNumberChange (row: TcLowerLevel, newValue: string): void {
        if (row.traceBySerialNumber == 'T') {
            if (row.llSerialNumber != newValue && this.userData.businessUnitObj.materialTransaction != 'T') {
                setTimeout(() => {
                    this.clearTraceability(row);
                }, 0);
            } else if (!newValue) {
                setTimeout(() => {
                    this.clearTraceability(row);
                }, 0);
            }
        }
    }

    handleLotCodeChange (row: TcLowerLevel, newValue: string): void {
        if (row.traceByLotCode == 'T' && row.lotCode != newValue && (this.userData.businessUnitObj.usePickListCreateConfig == 'T' || this.userData.businessUnitObj.materialTransaction == 'T')) {
           this.clearTraceability(row);
         }
    }

    clearTraceability (row: TcLowerLevel, forReceiverNumber = false): void {
        row.receiverNumber = null;
        row.dateCode = null;
        row.heatCode = null;
        row.traceCode = null;
        if (row.traceByInventoryItemNumber != 'T' || this.userData.businessUnitObj.materialTransaction != 'T') {
            row.inventoryItemNumber = null;
            row.container = null;
            row.shelfLifeExpiration = null;
            row.shelfLifeWipExpiration = null;
        }
        if (this.userData.businessUnitObj.usePickListCreateConfig == 'T') {
            if (row.traceBySerialNumber == 'T' && row.traceByLotCode == 'F') {
                row.lotCode = null;
            } else if (row.traceBySerialNumber == 'F' && row.traceByLotCode == 'T') {
                row.llSerialNumber = null;
            }
        } else if (this.userData.businessUnitObj.materialTransaction == 'T') {
            if (row.traceBySerialNumber == 'F') {
                row.llSerialNumber = null;
            }
        } else if (forReceiverNumber) {
            row.lotCode = null;
            row.llSerialNumber = null;
        }
        row.isModified = true;
        this.isTcLowerUpdated.set(true);
    }

    isTraceabilityReadOnly(data: TcLowerLevel): boolean {
        return ((data.traceBySerialNumber == 'T' && data.llSerialNumber) ||
                (data.traceByLotCode == 'T' && data.lotCode) ||
                (data.traceByInventoryItemNumber == 'T' && data.inventoryItemNumber)) && data.receiverNumber != null;
    }

    performSnUpperLevelRevValidation(): void {
        let params: any = {
            "ulsn":         this.currentLowerRecord().llUlsn,
            "businessUnit": this.currentLowerRecord().businessUnit
        };
        if (!this.snUpperLevelMap.has(this.currentLowerRecord().llUlsn)) {
            this.tcDetailService.getTraceableConfig(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.snUpperLevelMap.set(data.snUpperLevel.ulsn, data.snUpperLevel.ulRev);
                    if (this.currentLowerRecord().ulRev != data.snUpperLevel.ulRev) {
                        this.messageDialogBoxService.show(this.getVariMessage("CONFIG_HAS_BEEN_UPDATED_WARN"), MESSAGE_DIALOG_BOX.OK);
                    }
                }
            });
        }
    }

    performReverse(): void {
        let message = "";
        if (this.domain.currentOperationInfo.woOperationStepRecord.operationStatus === "S") {
            if (this.domain.eligibleForPerformingReverse) {
                message = this.getVariMessage("REVERSING_THIS_OPERATION_WILL_DELETE_ANY_RECORDED_DATA_SEGMENT_INFORMATION");
                this.reverseOperationStatus(message);
            } else {
                message = this.getVariMessage("OPERATION_CANNOT_BE_REVERSED_AS_COMPLETIONS_RECORDED");
                this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
            }
        } else if (this.domain.currentOperationInfo.woOperationStepRecord.operationStatus === "C") {
            message = this.getVariMessage("REVERSING_THIS_OPERATION_WILL_ONLY_ENABLE_EDITING_OF_PREVIOUSLY_COMPLETED_DATA_SEGMENT");
            this.reverseOperationStatus(message);
        }
    }

    getCachedCurrentStepOrderOnlySelectedValue(): boolean {
        let dataKey = 'viewTimeIsCurrentStepOrderOnly_' + this.userData.loginId;
        if (localStorage.getItem(dataKey) === null) {
            localStorage[dataKey] = "true";
        }

        return JSON.parse(localStorage[dataKey]) === true ? true : false;
    }

    setCachedCurrentStepOrderOnlySelectedValue(value: boolean): void {
        let dataKey = 'viewTimeIsCurrentStepOrderOnly_' + this.userData.loginId;
        localStorage[dataKey] = JSON.stringify(value);
    }

    toggleShowCurrentStepOrderOnly(): void {
        this.domain.showCurrentStepOrderOnlySelected = !this.domain.showCurrentStepOrderOnlySelected;
        this.setCachedCurrentStepOrderOnlySelectedValue(this.domain.showCurrentStepOrderOnlySelected);
        this.filterTimeGridData();
    }

    filterTimeGridData() {
        if (this.domain.showCurrentStepOrderOnlySelected && this.originalViewTimeGridData.length > 0) {
            this.viewTimeGridData = this.originalViewTimeGridData.filter(record =>
                (record.workOrder == this.domain.currentOperationInfo.woOperationStepRecord.workOrder) &&
                (record.operationCode == this.domain.currentOperationInfo.woOperationStepRecord.operationCode) &&
                (record.stepOrder == this.domain.currentOperationInfo.woOperationStepRecord.stepOrder) &&
                (record.stepOrderSub == this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub));
        } else {
            this.viewTimeGridData = lodash.cloneDeep(this.originalViewTimeGridData);
        }

        let dataGrid = this.viewTimeDataGrid().getGridInstance();
        dataGrid.refresh();
    }

    multiOpClockModalClickYes(clockedOffRecords: any): void {
        this.domain.tipSfeMultiOpClockComponent.unloadComponent();
        if (this.isShopDataFlow()) {
            this.handleShopDataAfterMultiOpModal();
        } else {
            this.sfeClockMultiOpCheckOverMethod(true, clockedOffRecords);
        }
    }

    multiOpClockModalClickNo(): void {
        this.domain.tipSfeMultiOpClockComponent.unloadComponent();

        if (this.isShopDataFlow()) {
            this.handleShopDataAfterMultiOpModal();
        } else {
            if (isNullOrEmpty(this.domain.clockMode) || this.userData.businessUnitObj.allowClockMultipleOp == 'T') {
                this.sfeClockMultiOpCheckOverMethod(true);
            }
        }
    }

    getUILayoutForLowerLevel(): Promise<void> {
        let params: LoadLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   "tcDetail",
            "typeCode":     "SN",
            "typeRev":      this.snSetupObj.snsetupSn,
            "businessUnit": this.userData.businessUnit
        };
        return super.loadUILayout(params).then(result => {
            if (result && result.message) {
                this.messageDialogBoxService.show(this.getVariMessage(result.message), MESSAGE_DIALOG_BOX.OK);
            } else if (result && lodash.isString(result.layoutObject)) {
                let uiLayoutObj = JSON.parse(result.layoutObject);
                if (uiLayoutObj) {
                    this.lowerLevelView = uiLayoutObj.lowerLevelView;
                    return this.getCustomElementsForLowerLevel();
                }
            }
        });
    }

    getCustomElementsForLowerLevel(): Promise<void> {
        this.lowerLevelCustomElementIds = this.lowerLevelView.map(item => item.id);
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     1,
            "moduleRev":    this.snSetupObj.snsetupSn,
            "moduleSn":     this.snSetupObj.snsetupSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "SN",
            "screenName":   "tcDetail"
        };
        // TODO Migration Need to update after Tc Detail Service is migrated
        return firstValueFrom(this.tcDetailService.getAllCustomElements(params)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.lowerLevelIdToElementMap.clear();
                data.elements.forEach(item => {
                    if (this.lowerLevelCustomElementIds.includes(item.elementId)) {
                        item.isRequired = (item && item.isRequired === "T") ? true : false;
                        if (item.attributes) {
                            let lData = JSON.parse(item.attributes);
                            for (let key in lData) {
                                item[key] = lData[key];
                            }
                        }
                        this.lowerLevelIdToElementMap.set(Number(item.elementId), item);
                    }
                });
            }
        });
    }

    addCustomElementDataToLowerLevelRecords(): void {
        for (let i = 0; i < this.domain.tcLowerLevelList().length; i++) {
            this.lowerLevelCustomElementIds.forEach(key => {
                key = Number(key);
                switch (this.lowerLevelIdToElementMap.get(key).elementType) {
                    case 'input':
                    case 'checkbox':
                    case 'dropdown':
                        this.domain.tcLowerLevelList()[i][key] = this.domain.tcLowerLevelList()[i].customElementDataMap.get(key).textValue;
                        break;
                    case 'number':
                        this.domain.tcLowerLevelList()[i][key] = this.domain.tcLowerLevelList()[i].customElementDataMap.get(key).numberValue;
                        break;
                    case 'date':
                        this.domain.tcLowerLevelList()[i][key] = this.domain.tcLowerLevelList()[i].customElementDataMap.get(key).dateValue;
                        break;
                    default:
                        break;
                }
            });
        }
    }

    addCustomElementColumnsToLowerLevelGrid() {
        let dataGrid = this.tcLowerLevelGrid().getGridInstance();
        let columns: TipGridColumn[] = this.shopFloorExecutionService.getLowerLevelGridColumns(this, !this.recordIsViewOnly(), this.isSerialized(), this.sendWoMaterialTransactToOracle());
        dataGrid.beginUpdate();
        let state = dataGrid.state();

        if (this.lowerLevelCustomElementIds) {
            this.lowerLevelCustomElementIds.forEach(key => {
                let columnObj: TipGridColumn = null;
                key = Number(key);
                switch (this.lowerLevelIdToElementMap.get(key).elementType) {
                    case 'input':
                        columnObj = {
                            "alignment":    'center',
                            "dataField":    this.lowerLevelIdToElementMap.get(key).elementId.toString(),
                            "caption":      this.lowerLevelIdToElementMap.get(key).label,
                            "allowEditing": !this.recordIsViewOnly(),
                            "visible":      true
                        };
                        break;
                    case 'number':
                        columnObj = {
                            "alignment":    'center',
                            "dataType":     'number',
                            "dataField":    this.lowerLevelIdToElementMap.get(key).elementId.toString(),
                            "caption":      this.lowerLevelIdToElementMap.get(key).label,
                            "allowEditing": !this.recordIsViewOnly(),
                            "visible":      true
                        };
                        break;
                    case 'date':
                        columnObj = {
                            "alignment":    'center',
                            "dataType":     'date',
                            "dataField":    this.lowerLevelIdToElementMap.get(key).elementId.toString(),
                            "caption":      this.lowerLevelIdToElementMap.get(key).label,
                            "allowEditing": !this.recordIsViewOnly(),
                            "visible":      true
                        };
                        break;
                    case 'dropdown':
                        columnObj = {
                            "alignment":    'center',
                            "dataField":    this.lowerLevelIdToElementMap.get(key).elementId.toString(),
                            "caption":      this.lowerLevelIdToElementMap.get(key).label,
                            "allowEditing": !this.recordIsViewOnly(),
                            "visible":      true,
                            "lookup":       {
                                "dataSource": this.lowerLevelIdToElementMap.get(key).dropdownselection
                            }
                        };
                        break;
                    case 'checkbox':
                        columnObj = {
                            "alignment":          'center',
                            "dataType":           'boolean',
                            "dataField":          this.lowerLevelIdToElementMap.get(key).elementId.toString(),
                            "caption":            this.lowerLevelIdToElementMap.get(key).label,
                            "allowEditing":       !this.recordIsViewOnly(),
                            "visible":            true,
                            "calculateCellValue": (data) => {
                                let cellvalue = (data[key] == 'T' || data[key] == true) ? true : false;
                                return cellvalue;
                            },
                            "setCellValue": function (rowData, value, currentRowData) {
                                let newValue = (value == true ? 'T' : 'F');
                                this.defaultSetCellValue(rowData, newValue, currentRowData);
                            }
                        };
                        break;
                    default:
                        break;
                }
                let editorOptions: any = {};
                if (!isNullOrUndefined(this.lowerLevelIdToElementMap.get(key).maxlength)) {
                    editorOptions.maxLength = this.lowerLevelIdToElementMap.get(key).maxlength;
                }
                if (!isNullOrUndefined(this.lowerLevelIdToElementMap.get(key).numMinValue)) {
                    editorOptions.min = Number(this.lowerLevelIdToElementMap.get(key).numMinValue);
                }
                if (!isNullOrUndefined(this.lowerLevelIdToElementMap.get(key).numMaxValue)) {
                    editorOptions.max = Number(this.lowerLevelIdToElementMap.get(key).numMaxValue);
                }
                if (columnObj) {
                    if (!objectIsEmpty(editorOptions)) {
                        columnObj["editorOptions"] = editorOptions;
                    }
                    columns.push(columnObj);
                }
            });
        }

        dataGrid.option("columns", columns as Column[]);
        dataGrid.state(state);
        dataGrid.endUpdate();
        dataGrid.refresh();
    }

    validateCustomElementRequiredFields(): boolean {
        this.requiredCustomElementWarningMessage.set("");
        for (let id in this.domain.tcLowerLevelList()) {
            for (let key in this.domain.tcLowerLevelList()[id]) {
                this.setRequiredCustomElementFieldLabelForWarning(this.domain.tcLowerLevelList()[id][key], Number(key));
            }
        }
        if (isNullOrEmptyString(this.requiredCustomElementWarningMessage())) {
            return false;
        } else {
            this.messageDialogBoxService.show(this.requiredCustomElementWarningMessage(), MESSAGE_DIALOG_BOX.OK);
            return true;
        }
    }

    setRequiredCustomElementFieldLabelForWarning(value: any, key: number): void {
        if (this.lowerLevelIdToElementMap.get(key) && this.lowerLevelIdToElementMap.get(key).isRequired && isNullOrEmptyZeroAsNotNull(value)) {
            let str = this.getVariMessage("ENTER_VALUE_FOR_REQUIRED_CUSTOM_DATA_FIELD").replace("%1%", this.lowerLevelIdToElementMap.get(key).label);
            if (!this.requiredCustomElementWarningMessage().includes(str)) {
                this.requiredCustomElementWarningMessage.set(this.requiredCustomElementWarningMessage() + str + '\n');
            }
        }
    }

    getUpdatedCustomElementData(lowerLevel: TcLowerLevel): Map<number, TraceableCustomData> {
        if (!lowerLevel.customElementDataMap) {
            lowerLevel.customElementDataMap = new Map<number, TraceableCustomData>();
        }
        this.lowerLevelCustomElementIds.forEach(key => {
            key = Number(key);
            if (!lowerLevel.customElementDataMap.has(key)) {
                lowerLevel.customElementDataMap.set(key, {});
            }
            switch (this.lowerLevelIdToElementMap.get(key).elementType) {
                case 'input':
                case 'checkbox':
                case 'dropdown':
                    lowerLevel.customElementDataMap.get(Number(key)).textValue = lowerLevel[key];
                    break;
                case 'number':
                    lowerLevel.customElementDataMap.get(Number(key)).numberValue = lowerLevel[key];
                    break;
                case 'date':
                    lowerLevel.customElementDataMap.get(Number(key)).dateValue = dateToFrmtDateDetailedWithoutAmPm(lowerLevel[key], true);
                    break;
                default:
                    break;
            }
            lowerLevel.customElementDataMap.get(key).screenName = this.name;
            lowerLevel.customElementDataMap.get(key).elementId = this.lowerLevelIdToElementMap.get(key).elementId;
            lowerLevel.customElementDataMap.get(key).guiElementsFk = this.lowerLevelIdToElementMap.get(key).guiElementsPk;
        });
        return lowerLevel.customElementDataMap;
    }

    getEditorConfigSfHeaderText(): void  {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 83;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            if (quillInstane) {
                $(quillInstane.scrollingContainer).css("overflow", "hidden");
                removeFontOnPasteFromHtml(quillInstane);
            }
            if (e.element) {
                $(e.element).css('border-style', 'solid');
            }
        };
        editorConfig.readOnly = true;
        setHtmlConfigToComponent(this.sfeHeaderTextContainerComponet(), editorConfig);
    }

    disableShopDataFromGroupManagement(): boolean {
        let startLoginId = lodash.get(this, "domain.selectedGroupManagementWoTabListingRow.startLoginId", null);
        let customElementsInOp: any = lodash.get(this, "domain.customElementsAssociatedToTheGroupOp.elements", []);

        //shop data will be disabled until the group is started or if there is no custom elements associated to the group operation
        return customElementsInOp.length == 0 || !this.domain.allowGroupManagementOperation()
            || isNullOrEmpty(startLoginId);
    }

    clickGroupManagementWorkOrderTab(): void {
        setTimeout(()=>{
            this.domain.preserveGroupManageWoTabRowSelection = true;
            $('#bmWoTab')[0].click();
            $('#groupManagementWorkOrderTab').addClass('active');
        });
    }

    //////////////////////////// ACTION ITEM CODE

    activateActionItemsTab(): void {
        this.actionItemsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ACTION_ITEMS_GRID_CONTAINER;
        this.actionItemsListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ACTION_ITEMS_GRID_GENERIC_NAME;
        this.actionItemsGridConfig = this.getActionItemsGridConfig();
        let val = window.localStorage.getItem('showCurrentOperationActionItemsToggle');
        this.showCurrentOperationActionItemsToggle.set(isNullOrUndefined(val) ? true : (val === "T"));
        this.actionItemRecordsList = [];
        this.stepAndSubStep.set('');
        this.recordEditedActionItem.set(false);
        this.setActionItemRecord(null);
        this.getCategoryCodeList();
        this.initActionItemAttachmentBars();
        this.updateActionItemLockStatus(0, false);
        this.setEditorConfigForActionItemText();
        this.setEditorConfigForResolutionText();
        this.allowResolveActionItem.set(!this.shouldPreventCurrentOperationToComplete(true));
    }

    clickActionItemListViewTab(event?: Event, idName?: any, specificTab?: any, specificTabLinks?: any): void {
        this.openTabFunction(event, idName, specificTab, specificTabLinks)
        if (this.recordEditedActionItem()) {
            document.getElementById('actionItemFormViewTab').click();
            this.messageDialogBoxService.show(this.getVariMessage("WARN_ON_NAVIGATION"), MESSAGE_DIALOG_BOX.OK);
        } else if (this.fromReassignFindFormExit()) {
            this.fromReassignFindFormExit.set(false);
            document.getElementById(this.actionItemCurrentTab()).click();
        } else {
            this.actionItemCurrentTab.set("actionItemListViewTab");
            document.getElementById(this.actionItemCurrentTab()).click();
            this.filterActionItemRecords();
        }
    }

    clickActionItemFormViewTab(event?: Event, idName?: any, specificTab?: any, specificTabLinks?: any): void {
        this.openTabFunction(event, idName, specificTab, specificTabLinks);
        this.actionItemCurrentTab.set("actionItemFormViewTab");
    }

    getActionItemsGridConfig(): TipGridConfig<ActionItem> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.actionItemsGridContainer);
        gridConfig.columns = this.shopFloorExecutionService.getActionItemsGridColumns(this.lang());
        gridConfig.paging = {
            "pageSize": 8
        };
        gridConfig.height = 550;
        gridConfig.scrolling = {
            "mode": "standard"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.actionItemRecordsList.length > 0) {
                let filter = e.component.getCombinedFilter();
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                let lastSelectedRow = this.selectedActionItem;
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    let rowData = e.component.getSelectedRowsData()[0];
                    if (rowData) {
                        this.setActionItemRecord(rowData);
                    }
                } else if (lastSelectedRow) {
                    this.changeActionItemSelectedRow();
                }
                this.actionItemMapSource.filter(filter ? filter : null);
                this.actionItemMapSource.sort(sortOptions ? sortOptions : null);
                this.actionItemResultList = (this.actionItemMapSource.store() as any)._array.slice();
                if (filter || sortOptions) {
                    this.actionItemMapSource.load().then((items) => {
                        this.actionItemResultList = items;
                        let newCurrentRecordIndex = items.indexOf(this.selectedActionItem);
                        if (newCurrentRecordIndex === -1) {
                            this.currentActionItemIndex.set(0);
                            this.setActionItemRecord(this.actionItemResultList[this.currentActionItemIndex()]);
                            this.changeActionItemSelectedRow();
                        }
                    });
                }
            } else {
                this.setActionItemRecord(null);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                this.setActionItemRecord(e.selectedRowsData[0]);
                this.currentActionItemIndex.set(this.actionItemResultList.indexOf(e.selectedRowsData[0]));
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    document.getElementById('actionItemFormViewTab').click();
                }
            }
        };
        this.actionItemGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.actionItemsGridContainer,
            this.actionItemsListGridGenericName, this.actionItemDataGrid().getGridInstance());

        gridConfig.stateStoring = this.actionItemGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.actionItemGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    createActionItemMapSource(): void {
        this.actionItemMapSource = new DataSource({
            "store":    this.actionItemRecordsList.slice(),
            "paginate": false
        });

        this.actionItemResultList = (this.actionItemMapSource.store() as any)._array.slice();
    }

    toggleShowCurrentOperationActionItems(): void {
        this.showCurrentOperationActionItemsToggle.set(!this.showCurrentOperationActionItemsToggle());
        window.localStorage.setItem('showCurrentOperationActionItemsToggle', this.showCurrentOperationActionItemsToggle() ? "T" : "F");
        this.filterActionItemRecords();
    }

    filterActionItemRecords(): void {
        this.actionItemRecordsList = lodash.cloneDeep(this.domain.workOrderActionItemList);
        if (this.showCurrentOperationActionItemsToggle()) {
            this.actionItemRecordsList = lodash.filter(this.actionItemRecordsList, (record) => {
                return record.operationCode === this.domain.currentOperationInfo.woOperationStepRecord.operationCode &&
                       record.stepOrderSub === this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub &&
                       record.stepOrder === this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
            });
        }
        this.createActionItemMapSource();
        let dataGrid = this.actionItemDataGrid().getGridInstance();
        if (dataGrid) {
            dataGrid.refresh();
            dataGrid.repaint();
        }
    }

    changeActionItemSelectedRow(): void {
        let dataGrid = this.actionItemDataGrid().getGridInstance();
        dataGrid.selectRows([this.selectedActionItem], false).then(() => {
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.currentActionItemIndex());
        });
    }

    allowPrevActionItem(): boolean {
        return lodash.size(this.actionItemResultList) > 1 && this.currentActionItemIndex() > 0 && !this.recordEditedActionItem();
    }

    allowNextActionitem(): boolean {
        return lodash.size(this.actionItemResultList) > 1 && this.currentActionItemIndex() < this.actionItemResultList.length - 1 && !this.recordEditedActionItem();
    }

    firstActionItem(): void  {
        if (lodash.size(this.actionItemResultList) > 0) {
            this.currentActionItemIndex.set(0);
            this.setActionItemRecord(this.actionItemResultList[this.currentActionItemIndex()]);
            this.changeActionItemSelectedRow();
        }
    }

    lastActionItem(): void {
        if (lodash.size(this.actionItemResultList) > 0) {
            this.currentActionItemIndex.set(this.actionItemResultList.length - 1);
            this.setActionItemRecord(this.actionItemResultList[this.currentActionItemIndex()]);
            this.changeActionItemSelectedRow();
        }
    }

    prevActionItem(): void  {
        if (lodash.size(this.actionItemResultList) > 1 && this.currentActionItemIndex() > 0) {
            this.currentActionItemIndex.update(v => v - 1);
            this.setActionItemRecord(this.actionItemResultList[this.currentActionItemIndex()]);
            this.changeActionItemSelectedRow();
        }
    }

    nextActionItem(): void {
        let size = lodash.size(this.actionItemResultList);
        if (size > 1 && this.currentActionItemIndex() < size - 1) {
            this.currentActionItemIndex.update(v => v + 1);
            this.setActionItemRecord(this.actionItemResultList[this.currentActionItemIndex()]);
            this.changeActionItemSelectedRow();
        }
    }

    setActionItemRecord(record: ActionItem): void {
        this.selectedActionItem = record ? lodash.cloneDeep(record) : {};
        this.originalActionItem = record ? lodash.cloneDeep(record) : {};
        if (this.selectedActionItem) {
            this.stepAndSubStep.set(this.selectedActionItem.stepOrder + " / " + this.selectedActionItem.stepOrderSub);
        } else {
            this.stepAndSubStep.set('');
        }
        if (this.selectedActionItem) {
            this.checkActionItemLockStatus(this.selectedActionItem.actionItemNumber).then(() => {
                this.initActionItemAttachmentBars();
                this.loadTextFromMtsn();
            });
        }
    }

    initActionItemAttachmentBars(): void {
        this.actionItemAttachSettings = this.getActionItemAttachSettings("actionItemAttachmentGrp", "SN", this.selectedActionItem, false);
        this.resolutionAttachSettings = this.getActionItemAttachSettings("resolutionAttachmentGrp", "SN", this.selectedActionItem, false);
        this.setupAttachBars(this.actionItemAttachSettings);
        this.setupAttachBars(this.resolutionAttachSettings);
    }

    getActionItemAttachSettings(param: string, module: string, record: ActionItem, isAuditTrail: boolean): TipAttachmentSettings {
        return {
            "isViewOnly":          isAuditTrail || !this.canEditActionItem(),
            "moduleType":          module,
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        lodash.get(record, 'businessUnit'),
            "attachmentGrp":       lodash.get(record, param),
            "viewingDoc":          false
        };
    }

    actionItemAttachmentSaveEvent(attachmentGrp: number, grpName: string): void {
        this.actionItemEdited();
        this.selectedActionItem[grpName] = attachmentGrp;
    }

    canCreateActionItem(): boolean {
        let isRecordViewOnly = this.domain.currentOperationInfo?.isActionItemsReadOnly ||
        this.domain.currentOperationInfo?.woOperationStepRecord?.operationStatus === "C"
        this.domain.readonlyOpSteps() || this.domain.readonlyGroupOpStep() || !this.isNcWorkFlowResolved;
        return !isNullOrUndefined(this.domain.selectedWorkOrderData) && !this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData)
            && !this.domain.sfeViewOnly() && !this.recordEditedActionItem() && !isRecordViewOnly;
    }

    canEditActionItem(): boolean {
        let isRecordViewOnly =  this.domain.currentOperationInfo?.isActionItemsReadOnly ||this.domain.readonlyOpSteps() ||
        this.domain.readonlyGroupOpStep() || !this.isNcWorkFlowResolved;
        return !isNullOrUndefined(this.selectedActionItem) && !this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData) && !this.domain.sfeViewOnly() &&
                (this.selectedActionItem.actionItemNumber !== this.actionItemLockedNum() || !this.actionItemlockedByOther())
                && !isRecordViewOnly && this.selectedActionItem?.status !== 'CLS';
    }

    actionItemEdited(textUpdated?: string): void {
        this.recordEditedActionItem.set(true);
        if (textUpdated === 'actionItemUpdated') {
            this.actionItemUpdated.set(true);
        } else if (textUpdated === 'resolutionUpdated') {
            this.resolutionUpdated.set(true);
        }
        this.lockActionItem(this.selectedActionItem.actionItemNumber);
    }

    getCategoryCodeList() {
        if (lodash.size(this.categoryCodeList) == 0) {
            let params: MDCategoryCodeQueryRequestDTO = {
                "appliesToSfe": "T",
                "businessUnit": this.userData.businessUnit
            };
            this.shopFloorExecutionService.getGCategoryList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.categoryCodeList = lodash.map(data.gCategoryList, (item) => ({
                        "id":   item.category,
                        "name": item.category + (item.categoryDesc ? (' - ' + item.categoryDesc) : '')
                    })).sort((x, y) => x.name < y.name ? 1 : (x.name == y.name ? 0 : -1));
                }
            });
        }
    }

    createActionItem(): void {
        this.selectedActionItem = {
            "revision":         0,
            "rstatus":          "A",
            "status":           "WR",
            "actionItemNumber": 0,
            "author":           this.userData.loginId,
            "assignedTo":       this.userData.loginId,
            "businessUnit":     this.userData.businessUnit,
            "project":          this.domain.selectedWorkOrderData.project,
            "contract":         this.domain.selectedWorkOrderData.contract,
            "workOrder":        this.domain.selectedWorkOrderData.workOrder,
            "stepOrder":        this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "stepOrderSub":     this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "operationCode":    this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "resolvedBy":       "",
            "dateResolved":     "",
            "dateCreated":      "",
            "revisedBy":        "",
            "dateRevised":      ""
        };
        this.actionItemText.set(null);
        this.resolutionText.set(null);
        this.stepAndSubStep.set(this.selectedActionItem.stepOrder.toString() + " / " + this.selectedActionItem.stepOrderSub.toString());
        this.actionItemEdited();
        this.initActionItemAttachmentBars();
        this.updateActionItemLockStatus(0, false);
        document.getElementById('actionItemFormViewTab').click();
    }

    cancelActionItemChanges(): void {
        this.setActionItemRecord(this.originalActionItem);
        this.actionItemUpdated.set(false);
        this.resolutionUpdated.set(false);
        this.recordEditedActionItem.set(false);
        this.unlockActionItem(this.selectedActionItem.actionItemNumber);
    }

    loadTextFromMtsn(): void {
        this.getMemoTextByMtsnAndModuleType(lodash.get(this.selectedActionItem, 'actionItemMtsn'), 'SN').then(data => {
            this.actionItemText.set(data.memoHtml || "");
        });
        this.getMemoTextByMtsnAndModuleType(lodash.get(this.selectedActionItem, 'resolutionMtsn'), 'SN').then(data => {
            this.resolutionText.set(data.memoHtml || "");
        });
    }

    saveActionItem(): void {
        if (isNullOrEmptyString(this.actionItemText())) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_ACTION_ITEM"), MESSAGE_DIALOG_BOX.OK);
        } else if (isNullOrEmptyString(this.selectedActionItem.category)) {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_CATEGORY_CODE"), MESSAGE_DIALOG_BOX.OK);
        } else {
            TipAttachmentBarComponent.saveAttachmentBars([
                this.actionItemAttachmentComponent(),
                this.resolutionAttachmentComponent()
            ]).then(() => {
                // Bug 2505224 Issue #3: Explicitly preserve attachment group IDs
                let params: ActionItemSaveUpdateRequestDTO = {
                    "actionItem": {
                        ...this.selectedActionItem,
                        "actionItemText": this.actionItemText(),
                        "resolutionText": this.resolutionText(),
                        // Ensure attachment group IDs are explicitly included
                        "actionItemAttachmentGrp": this.selectedActionItem.actionItemAttachmentGrp || 0,
                        "resolutionAttachmentGrp": this.selectedActionItem.resolutionAttachmentGrp || 0
                    },
                    "actionItemUpdated": this.actionItemUpdated(),
                    "resolutionUpdated": this.resolutionUpdated(),
                    "businessUnit":      this.userData.businessUnit
                };
                this.shopFloorExecutionService.saveOrUpdateActionItem(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else if (this.selectedActionItem.actionItemNumber == 0) {
                        this.setActionItemRecord(data.actionItem);
                        this.actionItemResultList.push(data.actionItem);
                        this.actionItemRecordsList.push(data.actionItem);
                        this.domain.workOrderActionItemList.push(data.actionItem);
                        this.currentActionItemIndex.set(this.actionItemResultList.length - 1);
                        this.addRedBorderToShopDataButton();
                        this.updateDmWhereUsedListFromActionItemsTab();
                    } else {
                        this.updateDmWhereUsedListFromActionItemsTab();
                        this.updateActionItemLists(data.actionItem);
                    }
                    this.unlockActionItem(this.selectedActionItem.actionItemNumber);
                    this.actionItemUpdated.set(false);
                    this.resolutionUpdated.set(false);
                    this.recordEditedActionItem.set(false);
                });
            });
        }
    }

    markActionItemResolved(): void {
        if (isNullOrEmptyString(this.resolutionText())) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_RESOLUTION"), MESSAGE_DIALOG_BOX.OK);
        } else {
            // Bug 2505224 Issue #3: Explicitly preserve attachment group IDs
            let params: ActionItemSaveUpdateRequestDTO = {
                "actionItem": {
                    ...this.selectedActionItem,
                    "status": 'CLS',
                    // Ensure attachment group IDs are explicitly included
                    "actionItemAttachmentGrp": this.selectedActionItem.actionItemAttachmentGrp || 0,
                    "resolutionAttachmentGrp": this.selectedActionItem.resolutionAttachmentGrp || 0
                },
                "businessUnit": this.userData.businessUnit
            };
            this.shopFloorExecutionService.saveOrUpdateActionItem(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateActionItemLists(data.actionItem);
                }
            });
        }
    }

    updateActionItemLists(data: ActionItem): void {
        let index = this.actionItemResultList.findIndex(item => item.actionItemNumber == data.actionItemNumber);
        if (index != -1) {
            this.actionItemResultList[index] = data;
        }
        index = this.actionItemRecordsList.findIndex(item => item.actionItemNumber == data.actionItemNumber);
        if (index != -1) {
            this.actionItemRecordsList[index] = data;
        }
        index = this.domain.workOrderActionItemList.findIndex(item => item.actionItemNumber == data.actionItemNumber);
        if (index != -1) {
            this.domain.workOrderActionItemList[index] = data;
        }
        this.setActionItemRecord(data);
        this.addRedBorderToShopDataButton();
    }

    deleteActionItem(): void {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_REC_YES_NO"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                let params: ActionItemSaveUpdateRequestDTO = {
                    "actionItem": {
                        ...this.selectedActionItem,
                        "rstatus": 'I'
                    },
                    "businessUnit": this.userData.businessUnit
                };
                this.shopFloorExecutionService.saveOrUpdateActionItem(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.workOrderActionItemList = lodash.remove(this.domain.workOrderActionItemList, record => {
                            return record.actionItemNumber !== this.selectedActionItem.actionItemNumber;
                        });
                        this.actionItemRecordsList = lodash.remove(this.actionItemRecordsList, record => {
                            return record.actionItemNumber !== this.selectedActionItem.actionItemNumber;
                        });
                        this.actionItemResultList = lodash.remove(this.actionItemResultList, record => {
                            return record.actionItemNumber !== this.selectedActionItem.actionItemNumber;
                        });
                        if (this.actionItemResultList.length > 0) {
                            if (this.currentActionItemIndex() > 0) {
                                this.currentActionItemIndex.update(v => v - 1);
                            }
                            this.setActionItemRecord(this.actionItemResultList[this.currentActionItemIndex()]);
                            this.changeActionItemSelectedRow();
                        } else {
                            this.setActionItemRecord(null);
                        }
                        this.addRedBorderToShopDataButton();
                    }
                });
            }
        });
    }

    showActionItemAuditTrail(): void {
        if (lodash.get(this.selectedActionItem, 'actionItemNumber')) {
            let params: ActionItemHistoryRequestDTO = {
                "actionItemNumber": this.selectedActionItem.actionItemNumber,
                "businessUnit":     this.selectedActionItem.businessUnit
            };
            this.shopFloorExecutionService.getActionItemHistory(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.actionItemHistoryList = data.actionItemHistory || [];
                    this.actionItemHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ACTION_ITEMS_HISTORY_GRID_CONTAINER;
                    this.actionItemHistoryListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ACTION_ITEMS_HISTORY_GRID_GENERIC_NAME;
                    this.actionItemHistoryListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.actionItemHistoryListGridContainer,
                        this.actionItemHistoryListGridGenericName, this.actionItemHistoryDataGrid().getGridInstance());
                    this.actionItemHistoryListGridConfig = this.getActionItemHistoryGridConfig();
                    showModal("#actionItemAuditTrailModal");
                }
            });
        }
    }

    getActionItemHistoryGridConfig(): TipGridConfig<ActionItem> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.actionItemHistoryListGridContainer);
        gridConfig.columns = this.shopFloorExecutionService.getActionItemsGridColumns(this.lang());
        gridConfig.height = 300;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (lodash.size(this.actionItemHistoryList) > 0 && (keys.length == 0 || keys[0].actionItemNumber !== this.selectedActionItem.actionItemNumber)) {
                e.component.selectRowsByIndexes([0]);
                let rowData = e.component.getSelectedRowsData()[0];
                if (rowData) {
                    this.loadHistoryTextAndAttachments(rowData);
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadHistoryTextAndAttachments(e.data);
            }
        };
        gridConfig.stateStoring = this.actionItemHistoryListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.actionItemHistoryListGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    loadHistoryTextAndAttachments(record) {
        this.getMemoTextByMtsnAndModuleType(lodash.get(record, 'actionItemMtsn'), 'SN').then(data => {
            this.actionItemHistText.set(data.memoHtml || "");
        });
        this.getMemoTextByMtsnAndModuleType(lodash.get(record, 'resolutionMtsn'), 'SN').then(data => {
            this.resolutionHistText.set(data.memoHtml || "");
        });
        this.actionItemHistAttachSettings = this.getActionItemAttachSettings("actionItemAttachmentGrp", "SN", record, true);
        this.resolutionHistAttachSettings = this.getActionItemAttachSettings("resolutionAttachmentGrp", "SN", record, true);
        this.setupAttachBars(this.actionItemHistAttachSettings);
        this.setupAttachBars(this.resolutionHistAttachSettings);
    }

    openPersonApprovalGroupModal(): void {
        this.domain.reassignFindFormSettings = {
            fromModule: "SINGLE_LOGIN_OR_APPROVAL_GROUP",
            approvalOnly: false,
            selectionModeMultiple: false,
            thisContext: this
        }
        this.domain.reassignFindFormComponent.loadComponent().then(element => {
            element.showPersonApprovalFindForm(false);
        });
    }

    approvalGroupFindFormGridClickOK(approvalOrLoginId: string): void {
        this.fromReassignFindFormExit.set(true);
        document.getElementById('actionItemsTab').click();
        this.reassignActionItem(approvalOrLoginId);
    }

    approvalGroupFindFormGridClickCancel(): void {
        this.fromReassignFindFormExit.set(true);
        document.getElementById('actionItemsTab').click();
    }

    reassignActionItem(approvalOrLoginId: string): void {
        if (!isNullOrEmptyString(approvalOrLoginId)) {
            let params: ActionItemSaveUpdateRequestDTO = {
                "actionItem": {
                    ...this.selectedActionItem,
                    "assignedTo": approvalOrLoginId
                },
                "actionItemReassigned": true,
                "businessUnit":         this.userData.businessUnit
            };
            this.shopFloorExecutionService.saveOrUpdateActionItem(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateActionItemLists(data.actionItem);
                }
            });
        }
    }

    checkActionItemLockStatus(actionItemNumber: number): Promise<void> {
        this.actionItemLockedNum.set(0);
        this.actionItemlockedByOther.set(false);
        this.actionItemLockStatusMessage.set("");
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       actionItemNumber,
            "moduleCode":   "SNA"
        };
        return firstValueFrom(this.shopFloorExecutionService.recordLockStatus(params)).then(data => {
            if (data.isLocked) {
                let recordLockInfo: RecordLockInfo = data as RecordLockInfo;
                recordLockInfo.recordLockMessage = "ACTION_ITEM_LOCK_INFO_MESSAGE";
                if (data.lockedBy != this.userData.loginId) {
                    this.actionItemLockStatusMessage.set(generateRecordLockInfoMessage(this.lang(), recordLockInfo));
                    this.updateActionItemLockStatus(actionItemNumber, true);
                } else {
                    this.actionItemLockStatusMessage.set(generateRecordLockInfoMessage(this.lang(), recordLockInfo));
                    if (data.lockedInOtherSession === 'T') {
                        return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("SNA", actionItemNumber, {
                                    "messageDialogBoxService": this.messageDialogBoxService,
                                    "updateMethod":            (result) => {
                                        this.updateActionItemLockStatus(result.recordLock.lockSn, false);
                                    }
                                });
                            } else {
                                this.updateActionItemLockStatus(actionItemNumber, true);
                            }
                        });
                    } else {
                        this.updateActionItemLockStatus(actionItemNumber, false);
                    }
                }
            } else {
                this.updateActionItemLockStatus(0, false);
            }
        });
    }

    updateActionItemLockStatus(lockSn: number, lockByOther: boolean): void {
        this.actionItemLockedNum.set(lockSn);
        this.actionItemlockedByOther.set(lockByOther);
    }

    lockActionItem(actionItemNumber: number): void {
        if (actionItemNumber && actionItemNumber !== this.actionItemLockedNum()) {
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       actionItemNumber,
                "moduleCode":   "SNA"
            };
            this.shopFloorExecutionService.lockRecord(params).subscribe(data => {
                if (data.lockStatus) {
                    let recordLockInfo: RecordLockInfo = data as RecordLockInfo;
                    recordLockInfo.recordLockMessage = "ACTION_ITEM_LOCK_INFO_MESSAGE";
                    this.actionItemLockStatusMessage.set(generateRecordLockInfoMessage(this.lang(), data.lockStatus));
                    if (data.lockStatus.lockedBy == this.userData.loginId) {
                        if (data.lockStatus.lockedInOtherSession === 'T') {
                            this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == MESSAGE_DIALOG_BOX.YES) {
                                    this.updateRecordLockWithNewSession("SNA", actionItemNumber, {
                                        "messageDialogBoxService": this.messageDialogBoxService,
                                        "updateMethod":            (result) => {
                                            this.updateActionItemLockStatus(result.recordLock.lockSn, false);
                                        }
                                    });
                                } else {
                                    this.updateActionItemLockStatus(actionItemNumber, true);
                                }
                            });
                        } else {
                            this.updateActionItemLockStatus(actionItemNumber, false);
                        }
                    } else {
                        this.updateActionItemLockStatus(0, true);
                    }
                }
            });
        }
    }

    unlockActionItem(actionItemNumber: number): void {
        if (!isNullOrEmpty(actionItemNumber)) {
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       actionItemNumber,
                "moduleCode":   "SNA"
            };
            this.shopFloorExecutionService.unLockRecord(params).subscribe(data => {
                if (data.message != "Lock has been removed") {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateActionItemLockStatus(0, false);
                }
            });
        } else {
            this.updateActionItemLockStatus(0, false);
        }
    }

    groupBatchCreateDisable(): boolean {
        let groupManagementInfo = this.domain.selectedGroupManagementWoTabListingRow;
        let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);
        return sfeViewOnly || this.domain.isBatchRecordEdited() || lodash.get(groupManagementInfo, "workOrderQty", null) === this.domain.totalBatchQty
        || (this.domain.selectedGroupManagementWoTabListingRow && this.domain.selectedGroupManagementWoTabListingRow.batchNumber != null)
        || (!objectIsEmpty(groupManagementInfo) && isNullOrEmpty(groupManagementInfo.startLoginId));
    }

    disableAddSerializedGroupCreateRow(): boolean {
        return isNullOrEmptyString(this.domain.opCodeForGroup);
    }

    disableOpCodeSerializedGroupCreateRow(): boolean {
        return this.domain.sfeSerialListingForGroupCreationGridData && this.domain.sfeSerialListingForGroupCreationGridData.length > 0;
    }

    validateLessSerialNumberInWorkOrderForGroupManagement(workOrderInput: string,
            groupManagementCandidateDetailInfo: OpCodeSpecificSerializedGroupCreateInfoDTO[]): string {
        let specificWorkOrderCandidates = groupManagementCandidateDetailInfo.filter(candidateDetail => candidateDetail.workOrder.workOrder == workOrderInput);
        if (lodash.size(specificWorkOrderCandidates) > 0) {
            let workOrderSpecificInfo = specificWorkOrderCandidates[0];
            let workOrderQty = workOrderSpecificInfo.workOrder.orderQty;
            let assignedSerialNumbes = lodash.size(workOrderSpecificInfo.gSerialAssignList);
            if (assignedSerialNumbes < workOrderQty) {
                return this.domain.getPreventionMessageForLessSerialOnAWorkOrder(assignedSerialNumbes, workOrderQty);
            }
        }
        return null;
    }

    shopDataBatchCreateDisabled(): boolean {
        let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(null);
        return this.domain.currentOperationInfo?.woOperationStepRecord?.stepQty <= 1 || this.isCustomElementEdited() || this.domain.isBatchRecordEdited()
        || this.domain.sfeViewOnly() || this.domain.readonlyOpSteps() || this.domain.readonlyGroupOpStep() || this.domain.totalBatchQty === this.orderQty()
        || this.domain.shopDataOpenedFromGroupManagement() || isStepAlreadyReversedFromComplete || !this.doesUserHaveSkill();
    }

    validateOpCodeForGroupManagementCreation(operationCode: string, skipSwowingInvalidMessage: boolean = false): void {
        if (!isNullOrEmpty(operationCode)) {
            let params: OperationCodeRequestDTO = {
                "operation":    operationCode,
                "businessUnit": this.userData.businessUnit
            };
            this.shopFloorExecutionService.validateOperationCodeForGroupCreation(params).subscribe(data => {
                if (data.message) {
                    this.manageValidationFailureForGroupManagementCreationOpCode(data.message, skipSwowingInvalidMessage);
                } else if (data.success) {
                    this.addNewSerializedGroupCreationRow();
                }
            });
        }
    }

    manageValidationFailureForGroupManagementCreationOpCode(warningMessage: string, skipShowingInvalidMessage: boolean): void {
        if (warningMessage == "PLEASE_ENTER_A_VALID_OPERATION_CODE_THAT_ALLOWS_GROUP_OPERATION_COMPLETION") {
            if (skipShowingInvalidMessage) {
                //If the flag is on, we are not gonna show the message but take necessary action
                this.takeActionForInvalidGroupManagementCreationOpCode();
            } else {
                this.messageDialogBoxService.show(this.getVariMessage(warningMessage), MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.takeActionForInvalidGroupManagementCreationOpCode();
                });
            }
        } else {
            //For any other failure or exception
            this.messageDialogBoxService.show(this.getVariMessage(warningMessage), MESSAGE_DIALOG_BOX.OK);
        }
    }

    takeActionForInvalidGroupManagementCreationOpCode(): void {
        this.domain.opCodeForGroup = "";
        super.doFocus('#createGroupBySerialOpCode');
    }

    getStepsInfoForGroupOpCodeAndWoSpecific(workOrderList: string[]): Promise<void> {
        let params: GetOpStepsInfoListForGroupCreationRequestDTO = {
            "operationCode": this.domain.opCodeForGroup,
            "workOrderList": workOrderList,
            "businessUnit":  this.userData.businessUnit
        };
        return firstValueFrom(this.shopFloorExecutionService.getOpAndWoSpecificStepsListForGroupCreation(params)).then(data => {
            if (data.message && data.message != 'PLEASE_ENTER_A_VALID_OPERATION_CODE_THAT_ALLOWS_GROUP_OPERATION_COMPLETION') {
                this.showWarningMessageOk(data.message);
            } else {
                this.setValuesForGroupManagementCreation(data);
            }
        });
    }

    setValuesForGroupManagementCreation(data: GetOpStepsInfoListForGroupCreationResponseDTO) {
        if (!isNullOrUndefined(data)) {
            this.domain.selectedOperationRecordForGroupCreation = data.operationRecord;
            const fetchedStepInfoList = data.stepsInfoList ?? [];
            const currentStepInfoList = this.domain.groupCreationStepsCandidateDetailInfo;
            this.domain.groupCreationStepsCandidateDetailInfo = lodash.concat(currentStepInfoList, fetchedStepInfoList);
            this.domain.validStepsCandidateForGroupCreate = this.domain.groupCreationStepsCandidateDetailInfo.map(record => record.workOrderOperationStep);
        }
    }

    getTcmSetup(): void {
        if (objectIsEmpty(this.domain.tcmSetup)) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.shopFloorExecutionService.getTcmImSetup(params).subscribe(data => {
                this.domain.tcmSetup = data.imSetup || {};
            });
        }
    }

    nonSerializedWorkingQuantityModalClickOK(): void {
        this.domain.currentSelectedBatch.update(b => ({ ...b, quantity: this.domain.nonSerializedWorkingQty }));
        this.domain.workingQtyModalDeffer(true);
    }

    nonSerializedWorkingQuantityModalClickCancel(): void {
        this.domain.workingQtyModalDeffer(false);
    }

    serialNumberCompletionModalClickCancel(): void {
        if (this.domain.isAllocateSerialModalOpenFromAddButton) {
            this.domain.isAllocateSerialModalOpenFromAddButton = false;
            if (this.domain.isFromSfeInstruction) {
                this.domain.isFromSfeInstruction = false;
                this.domain.dispatchEvent('BATCH_RECORD_CANCELED');
            } else {
                this.cancelCustomElementsData(this.domain.selectedGroupManagementWoTabListingRow, this.domain.customElementsAssociatedToTheGroupOp);
            }
        } else {
            this.domain.serialNumbers = this.domain.tempSerialNumbers;
            this.domain.assignedSerialNumbers = this.domain.tempAssignedSerialNumbers;
        }
    }

    viewInfoDrilldown(value: string, caption: string, drilldownType: string): void {
        let params: InfoDrilldownRequestDTO = {
            drilldownType: INFO_DRILLDOWN_TYPE[drilldownType],
            drilldownValue: value,
            businessUnit: this.userData.businessUnit
        }
        this.tipInfoDrilldownComponent().showInfoDrilldown(caption, params);
    }

    getDateToFrmtDate(date: Date): string {
        return dateToFrmtDate(date);
    }

    getDateToFrmtDateDetailed(date: Date): string {
        return dateToFrmtDateDetailed(date);
    }

    getOrderedLowerLevelTransactionTypeList(): TCMAllocationStatusDTO[] {
        return this.lowerLevelTransactionTypeList ?
            this.lowerLevelTransactionTypeList.sort((a, b) => a["allocStatus"] > b["allocStatus"] ? 1 : a["allocStatus"] === b["allocStatus"] ? 0 : -1) : [];
    }

    isObjectNullOrEmpty(obj: any): boolean {
        return isObjectNullOrEmpty(obj);
    }

    isPrintLabelDisabled(): boolean {
        return this.printLabelFlag != 'T' || this.isCustomElementEdited() || this.domain.isBatchRecordEdited();
    }

    groupBatchPrintDisable(): boolean {
        let groupManagementInfo: OperationStepBatchDTO = this.domain.selectedGroupManagementWoTabListingRow;
        let sfeViewOnly: boolean = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);
        return sfeViewOnly || objectIsEmpty(groupManagementInfo) || isNullOrEmpty(groupManagementInfo.startLoginId) || objectIsEmpty(this.domain.currentSelectedBatch()) || this.domain.isBatchRecordEdited();
    }

    clickOnPrintLabel(forSpecificInstruction: boolean, groupManagementInfo?: OperationStepBatchDTO): void {
        if (this.areAllPrintingDataSegmentsPopulated()) {
            this.printLabelForBatchData(forSpecificInstruction, groupManagementInfo);
        } else {
            let warningMessage = this.getVariMessage("DATA_SEGMENT_EMPTY_WARNING");
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.printLabelForBatchData(forSpecificInstruction, groupManagementInfo);
                }
            });
        }
    }

    areAllPrintingDataSegmentsPopulated(): boolean {
        for (let dataSegment of this.customDataCaptureView()) {
            if (dataSegment.canPrint && isNullOrEmpty(dataSegment.dataSource[dataSegment.bindValue])) {
                return false;
            }
        }
        return true;
    }

    printLabelForBatchData(forSpecificInstruction: boolean, groupManagementInfo: OperationStepBatchDTO): void {
        let params: SfeBatchDataLabelRequestDTO = {
            "businessUnit":           this.userData.businessUnit,
            "labelHeader":            isNullOrUndefined(this.labelHeader) ? "" : this.labelHeader,
            "workOrder":              !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrder : this.domain.selectedWorkOrderData.workOrder,
            "groupNumber":            !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.groupNumber : this.domain.shopDataInfo.groupNumber,
            "stepOrder":              !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrder : this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "stepOrderSub":           !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrderSub : this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "operationCode":          !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationCode : this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "batchNumber":            this.domain.currentSelectedBatch()?.batchNumber,
            "gworkOrderOperStepsPk":  !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.gworkOrderOperStepsPk : this.domain.currentOperationInfo.woOperationStepRecord.gworkOrderOperStepsPk,
            "moduleFk":               !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.gOperationPk : this.domain.currentOperationInfo.operation.goperationPk,
            "moduleRev":              !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.opcodeRevision : this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
            "forSpecificInstruction": forSpecificInstruction
        };
        this.tipDownloadFileComponent().downloadFileFromServer({method: 'PUT', name: 'printLabelForBatchData', fields: params});
    }

    checkStepQtyDifferent() {
        return this.domain.selectedWorkOrderData && this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord &&
                this.domain.currentOperationInfo.woOperationStepRecord.stepQty != this.domain.selectedWorkOrderData.orderQty;
    }

    getSerialNumberAssigendLabel( ) {
        if(this.checkStepQtyDifferent() && this.serialNumbersGridData.length > 0) return this.lang().STEP_OPERATION_ASSIGNED_TRACEABILITY;
        return this.lang().WORK_ORDER_ASSIGNED_TRACEABILITY;

    }

    isRedShadeWorkOrderHeader(): boolean {
        return !isNullOrEmptyZeroAsNotNull(this.woNumber()) &&
               this.domain.selectedWorkOrderData &&
               this.domain.selectedWorkOrderData.planApprovalStatus != null &&
               this.domain.selectedWorkOrderData.planApprovalStatus != 'APPROVED';
    }

    isRecordTracibilityTransactMaterialButtonDisabled(): boolean {
        return !this.lowerLevelRowsSelected() || !this.doesUserHaveSkill() || (this.isBuHostTransactionProject() && (!this.getSelectedRow() || !this.getSelectedRow().llCustCode));
    }

    shouldPaintCellBackgroundInBlue(traceBy: string, componentType: string): boolean {
        let filteredComponentTypes = ['S', 'B'];
        return traceBy === 'T' && (isNullOrEmptyString(componentType) || isValueInList(componentType, filteredComponentTypes) || !this.doesBuHaveCostpointInterfaceProfile());
    }

    updateDmWhereUsedListFromOperationNotesTab(): void {
        const operationNoteComponent = this.operationNoteAttachmentComponent();
        if (operationNoteComponent) {
            const operationNoteSettings = operationNoteComponent.settings();
            this.operationNoteAttachSettings = {
                ...operationNoteSettings,
                prevAttachGrp: operationNoteSettings.attachmentGrp,
                attachmentGrp: this.domain.currentOperationInfo.woOperationStepRecord.stepOrderAttachmentGrp,
                planNumber: this.domain.currentOperationInfo.woOperationStepRecord.planNumber?.toString(),
                planRevision: this.domain.currentOperationInfo.woOperationStepRecord.planRevision?.toString(),
                operationCode: this.getOpStepKey(this.domain.currentOperationInfo.woOperationStepRecord),
                whereUsedModule: "WO",
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.selectedWorkOrderData.partNumber,
                    null, "Operation Notes", this.domain.selectedWorkOrderData.workOrder)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.operationNoteAttachSettings],
                operationNoteComponent.attachmentService,
                operationNoteComponent.lang()
            );
        }
    }

    updateDmWhereUsedListFromActionItemsTab(): void {
        const actionItemComponent = this.actionItemAttachmentComponent();
        const resolutionComponent = this.resolutionAttachmentComponent();

        if (actionItemComponent && resolutionComponent) {
            const actionItemSettings = actionItemComponent.settings();
            this.actionItemAttachSettings = {
                ...actionItemSettings,
                prevAttachGrp: actionItemSettings.attachmentGrp,
                attachmentGrp: this.selectedActionItem.actionItemAttachmentGrp,
                planNumber: this.domain.currentOperationInfo.woOperationStepRecord.planNumber?.toString(),
                planRevision: this.domain.currentOperationInfo.woOperationStepRecord.planRevision?.toString(),
                operationCode: this.getOpStepKey(this.selectedActionItem),
                whereUsedModule: "WO",
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.selectedWorkOrderData.partNumber,
                    this.selectedActionItem.actionItemNumber, "Action Item", this.domain.selectedWorkOrderData.workOrder)
            };

            const resolutionSettings = resolutionComponent.settings();
            this.resolutionAttachSettings = {
                ...resolutionSettings,
                prevAttachGrp: resolutionSettings.attachmentGrp,
                attachmentGrp: this.selectedActionItem.resolutionAttachmentGrp,
                planNumber: this.domain.currentOperationInfo.woOperationStepRecord.planNumber?.toString(),
                planRevision: this.domain.currentOperationInfo.woOperationStepRecord.planRevision?.toString(),
                operationCode: this.getOpStepKey(this.selectedActionItem),
                whereUsedModule: "WO",
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.selectedWorkOrderData.partNumber,
                    this.selectedActionItem.actionItemNumber, "Resolution", this.domain.selectedWorkOrderData.workOrder)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.actionItemAttachSettings, this.resolutionAttachSettings],
                actionItemComponent.attachmentService,
                actionItemComponent.lang()
            );
        }
    }

    updateDmWhereUsedListFromGroupNotesModal(row: OperationStepBatchDTO): void {
        const groupNoteComponent = this.groupNoteAttachmentComponent();
        if (groupNoteComponent) {
            const groupNoteSettings = groupNoteComponent.settings();
            this.groupNoteAttachSettings = {
                ...groupNoteSettings,
                prevAttachGrp: groupNoteSettings.attachmentGrp,
                attachmentGrp: row.groupNoteAttachGrp,
                planNumber: row.planNumber?.toString(),
                planRevision: row.planRevision?.toString(),
                operationCode: row.operationCode
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.groupNoteAttachSettings],
                groupNoteComponent.attachmentService,
                groupNoteComponent.lang()
            );
        }
    }

    updateDmWhereUsedListFromTraceabiltyModal(uppelevel?: TraceableConfigurationUpdateLowerLevelRequestDTO): void {
        const lowerLevelComponent = this.lowerLevelAttachmentComponent();
        if (lowerLevelComponent) {
            const lowerLevelSettings = lowerLevelComponent.settings();
            this.lowerLevelAttachSettings = {
                ...lowerLevelSettings,
                prevAttachGrp: lowerLevelSettings.attachmentGrp,
                dmWhereUsedDTOList: []
            };
            for (let savedLowerLevel of uppelevel.lowerConfigurationList) {
                let prevLowerLevel = this.domain.tcLowerLevelListCopy?.find(row => row.llsn == savedLowerLevel.llsn);
                if (!prevLowerLevel || savedLowerLevel.attachmentGrp != prevLowerLevel.attachmentGrp) {
                    this.lowerLevelAttachSettings.dmWhereUsedDTOList.push({
                        prevAttachGrp: prevLowerLevel ? prevLowerLevel.attachmentGrp : 0,
                        attachmentGrp: savedLowerLevel.attachmentGrp,
                        moduleType:    this.lowerLevelAttachSettings.moduleType,
                        businessUnit:  this.lowerLevelAttachSettings.businessUnit,
                        partAssetNum:  savedLowerLevel.llPartNumber,
                        attachBarName: "Lower Level Comments",
                    });
                }
            }

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.lowerLevelAttachSettings],
                lowerLevelComponent.attachmentService,
                lowerLevelComponent.lang()
            );
        }
    }

    updateTransactMaterialModalTransactionQuantity(updatedValue: number): void {
        let truncatedVal = getToFixedOrIntegerValue(updatedValue, 4);
        if (truncatedVal != null && truncatedVal < 0) {
            truncatedVal = null;
        }
        setTimeout(()=>{
            this.transactMaterialModalTransactionQuantity = truncatedVal;
        }, 0);
    }

    canIgnoreLowerLevel(componentType: string): boolean {
        let filteredComponentTypes = ['S', 'B'];
        return isValueInList(componentType, filteredComponentTypes) && this.doesBuHaveCostpointInterfaceProfile();
    }

    doesBuHaveCostpointInterfaceProfile(): boolean {
        return this.userData.interfaceProfileListForCurrentBU.find(item => item.mrpType === 'DELTEK') != null;
    }

    removeTrailingZeros(number: number) {
        return removeTrailingZeros(number, this.fractionDigits());
    }

    isValidInventoryStatusForPositiveTransactionType() {
        let isValid = true;
        if (this.currentLowerLevelTransactionType.transactionType === 'P') {
            if (this.tempInventoryItemData.inventoryStatusInactive == 'T') {
                this.messageDialogBoxService.show(this.getVariMessage("INVENTORY_ITEM_STATUS_IS_SET_TO_INACTIVE"), MESSAGE_DIALOG_BOX.OK);
                isValid = false;
            } else if ((this.tempInventoryGridData as TCMInventoryListFindFormRecordDTO).status != 'OUT') {
                this.messageDialogBoxService.show(this.getVariMessage("INVENTORY_NOT_OUT_STATUS_CANNOT_ALLOCATE_TO_WORK_ORDER"), MESSAGE_DIALOG_BOX.OK);
                isValid = false;
            }
        }
        return isValid;
    }

    getOpStepKey(opStep: ShopFloorWorkOrderStep): string {
        return opStep.operationCode + " " + opStep.stepOrder + " " + opStep.stepOrderSub;
    }

    /**
     * Checks if a step is in the stepsToColorGroups (original NC steps).
     * Used to determine if newly added steps with transferred NCs should get light red background.
     */
    isInStepsToColorGroups(stepOrder: number, stepOrderSub: number): boolean {
        if (isNullOrEmpty(this.domain.stepsToColorGroups)) {
            return false;
        }
        return this.domain.stepsToColorGroups.findIndex(row =>
            row.stepOrder === stepOrder && row.stepOrderSub === stepOrderSub
        ) > -1;
    }

    isOrderCloseVerificationButtonHidden(): boolean {
        return !this.domain.selectedWorkOrderData || !this.domain.selectedWorkOrderData.workOrder || !this.domain.selectedWorkOrderData.businessUnit;
    }

    sfeWarningMessWithGridModalOkClick(): void {
        if(this.showShopDataModal()) {
            this.showShopDataModal.set(false);
            this.initiateShopData();
        }
        this.domain.sfeIncompleteOpGridData = [];
    }

    isReportDownloadButtonDisabled(): boolean {
        return (this.domain.selectedWorkOrderData?.workOrderStatus === "CLS" ? true : false) || this.isCurrentSelectedWorkOrderInProcessOfChangeEvent();
    }

    disableAssetUsageButton(): boolean {
        return this.domain.disableWOButtons() || this.domain.readonlyOpSteps() || this.domain.readonlyGroupOpStep() || this.domain.shopDataDisabled
        || this.domain.currentOperationInfo?.operation?.launchExternalType !== 'N' || this.domain.isMultipleOperationStepSelected()
        || this.getIsStepAlreadyReversedFromComplete(null) || this.domain.currentOperationInfo?.woOperationStepRecord?.operationStatus == 'C';
    }

    openMultiOpClockModalForShopData(): void {
        this.fetchMultipleOperationClockOnWarningData().then(() => {
            if (!isObjectNullOrEmpty(this.domain.multipleOperationClockOnWarningGridData)) {
                this.domain.tipSfeMultiOpClockComponent.loadComponent().then(element => {
                    element.openMultiOpClockWarningModal(this.domain.multipleOperationClockOnWarningGridData);
                });
            } else {
                this.handleShopDataAfterMultiOpModal();
            }
        });
    }

    handleShopDataAfterMultiOpModal(): void {
        const groupManagementInfo = this.pendingShopDataGroupInfo;
        this.pendingShopDataGroupInfo = null;
        this.isShopDataFlow.set(false);

        this.tipSfeClockComponent().runClockOn(this.userData.loginId, this.domain, this.userData, !objectIsEmpty(groupManagementInfo)).then(result => {
            if (result.lessSerialValidationFailed) {
                return;
            }
            if (result.clockedOn) {
                this.getClockState();
            }
            this.initiateShopData(groupManagementInfo);
        });
    }

}
