import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, viewChild, viewChildren, input, effect, signal, WritableSignal, computed, Injector} from "@angular/core";
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import NonconformanceDomain from "../nonconformance.domain";
import { ExtendedNonconform, NonconformanceCommonController } from "../nonconformanceCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import NonconformanceService from "../nonconformance.service";
import { NcIdentificationService } from "./ncIdentification.service";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { TipQaUiSignalComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { AlternatePartFindFormComponent, AlternatePartFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/alternatePartFindForm/alternatePartFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProductSubGroupFindFormComponent, ProductSubGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { ProgramFindFormComponent, ProgramFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { FactoryFindFormComponent, FactoryFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component";
import { LocationFindFormComponent, LocationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import { OperationFindFormComponent, OperationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
import { ProcessFindFormComponent, ProcessFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component";
import { ModelNumberFindFormComponent, ModelNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/modelNumberFindForm/modelNumberFindForm.component";
import { BinLocationFindFormComponent, BinLocationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/binLocationFindForm/binLocationFindForm.component";
import { CommodityFindFormComponent, CommodityFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component";
import { ReceiverFindFormComponent, ReceiverFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.component";
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component";
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { Ncline } from "src/sm_client/app/common/dataservice/domain/ncline.model";
import { GSerialAssign } from "src/sm_client/app/common/dataservice/domain/gSerialAssign.model";
import { SaveMultipleReceiverForNcRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveMultipleReceiverForNcRequestDTO.model";
import { NcTypeSetupDomain } from "../ncAdministration/ncTypeSetup/ncTypeSetup.domain";
import { NcAssocWorkOrder } from "src/sm_client/app/common/dataservice/dto/ncAssocWorkOrder.model";
import { ValidatePartRequestDTO } from "src/sm_client/app/common/dataservice/dto/validatePartRequestDTO.model";
import { PartNumberValidationResponseDTO } from "src/sm_client/app/common/dataservice/dto/partNumberValidationResponseDTO.model";
import lodash from "lodash";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { NcCreateAndUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCreateAndUpdateRequestDTO.model";
import { TraceableElementDTO } from "src/sm_client/app/common/dataservice/dto/traceableElementDTO.model";
import { Nonconform } from "src/sm_client/app/common/dataservice/domain/nonconform.model";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { dateToFrmtDate, dateToFrmtDateDetailed, frmtDateToDate, dateToFrmtDateDetailsWithMilliSeconds } from "src/sm_client/app/utils/dateUtils";
import { NonconformanceDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceDTO.model";
import { NcTypeExtDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model";
import { NcHoldRel } from "src/sm_client/app/common/dataservice/domain/ncHoldRel.model";
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import { TipUiSortableEvent, TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { GWorkOrders } from "src/sm_client/app/common/dataservice/domain/gWorkOrders.model";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { FeatureFlagService } from "src/sm_client/app/common/featureFlag/featureFlag.service";
import { FeatureFlagKeys } from "src/sm_client/app/common/featureFlag/feature-flag-keys";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { GetGWorkOrderOperationStepsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGWorkOrderOperationStepsListRequestDTO.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { NcSerialCreateDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialCreateDTO.model";
import { NcSerialMaster } from "src/sm_client/app/common/dataservice/domain/ncSerialMaster.model";
import { TipTwoPaneFormComponent, TipTwoPaneFormParamType } from "../../common/tipTwoPaneForm/tipTwoPaneForm.component";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrEmptyZeroAsNotNull, isNullOrUndefined, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { getSerialsFromFile } from "src/sm_client/app/utils/fileReadUtils";
import { SerialNumberRangeRequestDTO } from "src/sm_client/app/common/dataservice/dto/serialNumberRangeRequestDTO.model";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { GtMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtMasterRequestDTO.model";
import { ItemMasterDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterDTO.model";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { PartNumberResponseDTO } from "src/sm_client/app/common/dataservice/dto/partNumberResponseDTO.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { NcCustomData } from "src/sm_client/app/common/dataservice/domain/ncCustomData.model";
import { OperationCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/operationCodeRequestDTO.model";
import { GProject } from "src/sm_client/app/common/dataservice/domain/gProject.model";
import { FindFormProjectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model";
import { StepOrderFindFormEventType } from "src/sm_client/app/components/common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component";
import { NcMutipleReceiversResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncMutipleReceiversResponseDTO.model";
import { RiRecord } from "src/sm_client/app/common/dataservice/domain/riRecord.model";
import { GetReceiverTracebilityRequestDTO } from "src/sm_client/app/common/dataservice/dto/getReceiverTracebilityRequestDTO.model";
import { NcMultipleReceivers } from "src/sm_client/app/common/dataservice/domain/ncMultipleReceivers.model";
import { InfoDrilldownRequestDTO, InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { RIInspectSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/rIInspectSaveRequestDTO.model";
import { NclineListDTO } from "src/sm_client/app/common/dataservice/dto/nclineListDTO.model";
import { FindFormSerialAssignRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormSerialAssignRequestDTO.model";
import { SaveReceiverTracebilityForNcRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveReceiverTracebilityForNcRequestDTO.model";
import { GetNcMultipleReceiverResponseDTO } from "src/sm_client/app/common/dataservice/dto/getNcMultipleReceiverResponseDTO.model";
import { SfeWorkOrderDTO } from "src/sm_client/app/common/dataservice/dto/sfeWorkOrderDTO.model";
import { NcAssocWorkOrdersListRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncAssocWorkOrdersListRequestDTO.model";
import { NcHoldOrReleaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncHoldOrReleaseRequestDTO.model";
import { WorkCenterListRequestDTO } from "src/sm_client/app/common/dataservice/dto/workCenterListRequestDTO.model";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { NcSerialList } from "src/sm_client/app/common/dataservice/domain/ncSerialList.model";
import { NcSerialListRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialListRequestDTO.model";
import { RICriteriaRecordDTO } from "src/sm_client/app/common/dataservice/dto/rICriteriaRecordDTO.model";
import { map } from "rxjs/operators";
import { NonconformanceLinkedCreateRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceLinkedCreateRequestDTO.model";
import {
    AssetNumberFindFormComponent, AssetNumberFindFormResponseType
} from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import {FindFormAssetNumberRequestDTO} from "src/sm_client/app/common/dataservice/dto/findFormAssetNumberRequestDTO.model";
import { isNumericString } from "src/sm_client/app/utils/stringUtils";
import { LocationCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model";
import { LocationFactoryRelDTO } from "src/sm_client/app/common/dataservice/dto/locationFactoryRelDTO.model";
import { LocationWorkCenterRelDTO } from "src/sm_client/app/common/dataservice/dto/locationWorkCenterRelDTO.model";
import { LinkedNcCreationLetterTypeForCh, LinkedNcCreationLineLetterType } from "../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.component";
import { ChSerialEvaluationListResponseDTO } from "src/sm_client/app/common/dataservice/dto/chSerialEvaluationListResponseDTO.model";
import { ChEvaluationListDTO } from "src/sm_client/app/common/dataservice/dto/chEvaluationListDTO.model";
import { prepareSingularMessage } from "src/sm_client/app/utils/tipUtils";
import { populateCustomerName } from "src/sm_client/app/utils/customerUtils";
import { ProcedureCodeFindFormComponent, ProcedureCodeFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.component";
import { StandardDispositionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/standardDispositionListRequestDTO.model";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { GStandardDisp } from "src/sm_client/app/common/dataservice/domain/gStandardDisp.model";
import { NcTypeListParams } from "src/sm_client/app/components/common/ncTypeListModal/ncTypeListModal.component";
import { NcTypeRecResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeRecResponseDTO.model";
import { PopupAdditionalParamsType } from "../../tipBasicComponents/tip-popup/tip-popup.component";

type SerialNumberObjectType = {
    serialNumber: string;
    isScrapped?: boolean;
}

type physAccountabilityDataType = {
    ncLocation?: string;
    checkedOutBy?: string;
    dateCheckedOut?: string;
    checkedInBy?: string;
    dateCheckedIn?: string;
    checkedStatus?: string;
    releasedBy?: string;
    dateReleased?: string;
    paComments?: string;

}
@Component({
    selector: 'nc-identification',
    templateUrl: './ncIdentification.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiSignalComponent,
        WorkOrderFindFormComponent,
        TipUiSortableComponent,
        PartNumberFindFormComponent,
        GridComponent,
        TipZoomMemoFormComponent,
        ModelNumberFindFormComponent,
        BinLocationFindFormComponent,
        PoNumberFindFormComponent,
        AlternatePartFindFormComponent,
        PartNumberFindFormComponent,
        ProductGroupFindFormComponent,
        ProductSubGroupFindFormComponent,
        ContractFindFormComponent,
        ProjectFindFormComponent,
        ProgramFindFormComponent,
        CustomerFindFormComponent,
        LoginIdFindFormComponent,
        SupplierFindFormComponent,
        DataSegmentFindFormComponent,
        TipAdminUiDrawerComponent,
        FactoryFindFormComponent,
        LocationFindFormComponent,
        OperationFindFormComponent,
        ProcessFindFormComponent,
        CommodityFindFormComponent,
        ReceiverFindFormComponent,
        WorkOrderFindFormComponent,
        ManufacturerFindFormComponent,
        WorkCenterFindFormComponent,
        TipTwoPaneFormComponent,
        AssetNumberFindFormComponent,
        ProcedureCodeFindFormComponent
    ]})
export class NcIdentificationComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    // Angular 20 Route Parameter Input Binding - automatically injected from route
    ncNumber = input<string>();

    zoomMemoForm = viewChild.required<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    elementComponentList = viewChildren<TipQaUiSignalComponent>(TipQaUiSignalComponent);
    poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    stepQty: number;
    loadedRecNum: string;
    poNumberFindFormRef = viewChild(PoNumberFindFormComponent);

    alternateFindForm = new LazyLoadedChildHelper<AlternatePartFindFormComponent>();
    alternateFindFormRef = viewChild(AlternatePartFindFormComponent);

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormRef = viewChild<PartNumberFindFormComponent>("partNumberFindFormIdent");

    productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    productGroupFindFormRef = viewChild(ProductGroupFindFormComponent);

    productSubGroupFindForm = new LazyLoadedChildHelper<ProductSubGroupFindFormComponent>();
    productSubGroupFindFormRef = viewChild(ProductSubGroupFindFormComponent);

    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    contractFindFormRef = viewChild(ContractFindFormComponent);

    projectFindFormComponent = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    projectFindFormRef = viewChild(ProjectFindFormComponent);

    programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    programFindFormRef = viewChild(ProgramFindFormComponent);

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    customerFindFormRef = viewChild(CustomerFindFormComponent);

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    loginIdFindFormRef = viewChild(LoginIdFindFormComponent);

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    supplierFindFormRef = viewChild(SupplierFindFormComponent);

    dataSegmentFindFormRef = viewChild(DataSegmentFindFormComponent);

    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    factoryFindFormRef = viewChild(FactoryFindFormComponent);

    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    locationFindFormRef = viewChild(LocationFindFormComponent);

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    operationFindFormRef = viewChild(OperationFindFormComponent);

    processFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    processFindFormRef = viewChild(ProcessFindFormComponent);

    binLocationFindForm = new LazyLoadedChildHelper<BinLocationFindFormComponent>();
    binLocationFindFormRef = viewChild(BinLocationFindFormComponent);

    receiverFindForm = new LazyLoadedChildHelper<ReceiverFindFormComponent>();
    receiverFindFormRef = viewChild(ReceiverFindFormComponent);

    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    workCenterFindFormRef = viewChild(WorkCenterFindFormComponent);

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    workOrderFindFormRef = viewChild(WorkOrderFindFormComponent);

    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    manufacturerFindFormRef = viewChild(ManufacturerFindFormComponent);

    modelNumberFindForm = new LazyLoadedChildHelper<ModelNumberFindFormComponent>();
    modelNumberFindFormRef = viewChild(ModelNumberFindFormComponent);

    commodityFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    commodityFindFormRef = viewChild(CommodityFindFormComponent);

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetNumberFindFormRef = viewChild(AssetNumberFindFormComponent);

    procedureCodeFindForm = new LazyLoadedChildHelper<ProcedureCodeFindFormComponent>();
    procedureCodeFindFormRef = viewChild(ProcedureCodeFindFormComponent);


    traceByLotGrid = viewChild.required<GridComponent>('traceByLotGrid');
    traceBySerialGrid = viewChild.required<GridComponent>('traceBySerialGrid');
    associatedReceiversGrid = viewChild.required<GridComponent>('associatedReceiversGrid');
    traceGrid = viewChild.required<GridComponent>('traceGrid');
    assignGrid = viewChild.required<GridComponent>('assignGrid');
    associatedWoListGrid = viewChild.required<GridComponent>('associatedWoListGrid');
    ncSerialListGrid = viewChild.required<GridComponent>('ncSerialListGrid');
    ncLetterListGrid = viewChild.required<GridComponent>('ncLetterListGrid');
    tipTwoPaneForm = viewChild.required<TipTwoPaneFormComponent>(TipTwoPaneFormComponent);
    adminUiDrawer = viewChild<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);

    ncsn: number;
    goToApprovals: boolean;
    criticalView = signal<TipQaUiElement[]>([]);
    partView = signal<TipQaUiElement[]>([]);
    standardView = signal<TipQaUiElement[]>([]);
    quantityView = signal<TipQaUiElement[]>([]);
    isDefaultWorkOrderSelected = signal<boolean>(false);
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsQuantityView: TipUiSortableOptions;
    sortableOptionsPartView: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    sortableOptionsPopupView: TipUiSortableOptions;
    traceGridContainer: string = "traceGridContainer";
    assignGridContainer: string = "assignGridContainer";
    traceByLotGridContainer: string = "traceByLotGridContainer";
    traceBySerialGridContainer: string = "traceBySerialGridContainer";
    supplierListGridContainer: string = "supplierListGridContainer";
    assigneeListGridContainer: string = "assigneeListGridContainer";
    associatedReceiversGridContainer: string = "associatedReceiversGridContainer";
    selectNcLetterContainer: string = "selectNcLetterContainer";
    associatedWoListGridContainer: string = "associatedWoListGridContainer";
    ncLetterListGridData: WritableSignal<Ncline[]> = signal([]);
    selectNcLetterGridConfig: WritableSignal<TipGridConfig<Ncline>> = signal(null);
    associatedReceiversGridData: WritableSignal<NcMutipleReceiversResponseDTO[]> = signal([]);
    continueWithoutSaving = signal<boolean>(false);
    isQtySectionVisible = signal<boolean>(true);
    traceGridData: WritableSignal<GSerialAssign[]> = signal([]);
    traceGridConfig: WritableSignal<TipGridConfig<GSerialAssign>> = signal(null);
    traceGridDataIndexMap: string[] = [];
    assignGridData: WritableSignal<GSerialAssign[]> = signal([]);
    assignGridConfig: WritableSignal<TipGridConfig<GSerialAssign>> = signal(null);
    assignGridDataIndexMap: string[] = [];
    associatedWoListGridData: WritableSignal<NcAssocWorkOrder[]> = signal([]);
    associatedWoListGridConfig: WritableSignal<TipGridConfig<NcAssocWorkOrder>> = signal(null);
    isPrimaryReceiverSelected = signal<boolean>(false);
    associatedReceiversGridCanEdit: boolean = false;
    traceByLotGridCanEdit = signal<boolean>(true);
    addNewReceiversFlag: boolean = false;
    isTraceBySerialDisabled = signal<boolean>(false);
    isTraceByLotDateHeatDisabled = signal<boolean>(false);
    isTraceByNoneDisabled = signal<boolean>(false);
    userAcceptedAllWarnings: boolean = false;
    defaultContacts: SupplierContactDTO[] = [];
    savedDataWarningMsgs: string[] = [];
    partInfo: PartNumberValidationResponseDTO = {};
    currentPhysAccountability: physAccountabilityDataType = {};
    physicalAccountLoginIdCaller: string = "";
    repaintGrid: boolean = false;
    dataLoading = signal<boolean>(false);
    canEditWithoutReverse = signal<boolean>(false);
    canEditThisStatus = signal<boolean>(false);
    serialsAlreadyAssigned = signal<boolean>(false);
    hasDependency: boolean = true;
    workOrder: GWorkOrders = null;
    associatedWorkOrders: string[];
    workOrderSerials: SerialNumberObjectType[] = [];
    ncIsOnHold = signal<boolean>(false);
    isPoValid = signal<boolean>(true);
    workOrderLotInteg: boolean = false;
    isOwnerValid: boolean = true;
    partNumberMRUValues = signal<string[]>([]);
    isWorkflowEnabled: boolean;
    isPaCommentsUpdating: boolean;
    paDateCheckedStatus: string;
    paUpdatedComments: string;
    isTraceByNone = signal<boolean>(false);
    isTraceBySerial = signal<boolean>(false);
    isTraceByLotDateHeat = signal<boolean>(false);
    isTraceByMandatory = signal<boolean>(false);
    serialMasterList: TraceableElementDTO[];
    stateParams: any;
    ncData: NonconformanceDTO;
    ncType: NcTypeExtDTO = {};
    ncHoldRel: NcHoldRel = {};
    ncRecordOrig: ExtendedNonconform;
    traceBySerialGridData: WritableSignal<TraceableElementDTO[]> = signal([]);
    traceBySerialGridConfig: WritableSignal<TipGridConfig<TraceableElementDTO>> = signal(null);
    traceBySerialGridSelectedData: string[];
    traceBySerialGridSelectedDataByTransSn: number[];
    traceByLotGridData: WritableSignal<TraceableElementDTO[]> = signal([]);
    traceByLotGridConfig: WritableSignal<TipGridConfig<TraceableElementDTO>> = signal(null);
    validData: boolean;
    disTraceability = signal<boolean>(false);
    disSerial = signal<boolean>(false);
    isNcUpdating: boolean;
    isNcCreating: boolean;
    isNcCreateInit: boolean;
    isStatusViewOnly = signal<boolean>(false);
    clickTraceabilityModal: boolean;
    ncSerialCreateList: NcSerialCreateDTO[];
    ncSerialMasterList: NcSerialMaster[];
    assigned: string[];
    unassigned: string[];
    assignedTemp: string[];
    unassignedTemp: string[];
    isTraceabilityUpdating: boolean;
    isSerialUpdating: boolean;
    disOkRemoveSerialBtn: boolean;
    ncPn: string;
    invalidSerialRange = signal<boolean>(false);
    invalidSerialRangeMessage: string;
    serialPattern = signal<string>('');
    numberOfSn = signal<number>(0);
    startSerialNum = signal<string>('');
    endSerialNum = signal<string>('');
    zoomElement: TipQaUiElement;
    loadCustomDataFromOtherModule: boolean;
    isWorkflowReadOnly: boolean;
    selectedRowIndex: number;
    currentPhysUpdate: boolean;
    originalPaComments: string;
    physUnReleaseButton: boolean;
    assocWoIndex: number;
    currentAssocWo: NcAssocWorkOrder;
    assocWo: NcAssocWorkOrder;
    defaultDateCode = signal<string>('');
    defaultHeatCode = signal<string>('');
    defaultLotCode = signal<string>('');
    loadedPn: string;
    addingAssociatedWO: boolean;
    loginIdFormType: string;
    locationFormFrom: string;
    operationFindFormParams: {};
    currentAssocReceiver: NcMutipleReceiversResponseDTO;
    associatedReceiversGridConfig: WritableSignal<TipGridConfig<NcMutipleReceiversResponseDTO>> = signal(null);
    newlyAddedReceiverRow: RiRecord;
    selectedSerials = signal<string[]>([]);
    unassignedSerials = signal<string[]>([]);
    inputAssignedSerial = signal<string>('');
    tracebilityMode: string;
    addRecQtyToNcMessage = signal<string>("");
    recQty = signal<number>(0);
    recQtyWarningShow = signal<boolean>(false);
    moveData: GSerialAssign;
    assocWoCount = signal<number>(0);
    woQtyToAdd: number;
    woQtyMax = signal<number>(0);
    ncSerialListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    ncSerialListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    ncSerialListGridData: WritableSignal<NcSerialList[]> = signal([]);
    ncSerialListGridConfig: WritableSignal<TipGridConfig<NcSerialList>> = signal(null);
    ncSerialListGridHelper: GridHelper;
    disableValidateSerial: boolean = false;
    oldPoNumber: string;
    oldWorkOrder: string;
    physicalAccountabilityModalOpened = signal<boolean>(false);
    ncQtyToAddOrRemove = signal<number>(0);

    // ==================== METHODS - Phase 3 ====================
    // (Regular methods used instead of computed() to correctly track plain class properties
    //  such as ncRecord, ncType, ncLineItem, currentPhysAccountability, assocWoIndex)

    // Button Permission Methods
    canPhysicalAccountabilityButton(): boolean {
        return this.domain.userHasEditAccess() &&
               !this.domain.isNcCreating() &&
               !this.domain.isNcCreateInit() &&
               this.ncRecord?.ncStatus !== 'VD' &&
               this.domain.relatedNcTypeAllowsEdit();
    }

    canShowPopupDetails(): boolean {
        return this.ncType?.typeIdnPopup &&
               !this.isFromNcUIConfig() &&
               this.domain.relatedNcTypeAllowsEdit() &&
               this.ncRecord &&
               this.ncRecord.ncsn > 0;
    }

    canCheckOut(): boolean {
        return this.currentPhysAccountability.checkedStatus === 'I';
    }

    canCheckIn(): boolean {
        return this.currentPhysAccountability.checkedStatus === 'O';
    }

    canRelease(): boolean {
        return this.currentPhysAccountability.checkedStatus === 'O';
    }

    canUnrelease(): boolean {
        return this.currentPhysAccountability.checkedStatus === 'R';
    }

    canHoldNc(): boolean {
        return this.domain.userHasEditAccess() &&
               this.ncRecord?.ncStatus !== 'VD' &&
               this.domain.relatedNcTypeAllowsEdit() &&
               this.ncRecord?.ncsn > 0;
    }

    // Navigation Methods
    canNavigatePrevAssocWO(): boolean {
        return this.assocWoCount() > 0 && this.assocWoIndex > 0;
    }

    canNavigateNextAssocWO(): boolean {
        return this.assocWoCount() > 0 && this.assocWoIndex < (this.assocWoCount() - 1);
    }

    // Grid/Field Permission Methods
    canRemoveSerial = computed(() => {
        return this.numberOfSn() > 0;
    });

    isAssocReceiversEditable(): boolean {
        return this.lookUpUIElementById?.get('ncRecNum')?.isAssociatedAddDeleteEnable || false;
    }

    isAssocWoEditable(): boolean {
        return this.lookUpUIElementById?.get('workOrder')?.isAssociatedAddDeleteEnable || false;
    }

    // ==================== END METHODS ====================

    isAssocWoDeleting = signal<boolean>(false);
    stateName: string;
    showPartSerialCombModal = signal<boolean>(false);
    serialChange: boolean = false;
    warningMessage: string;
    originalPONumber: string;
    originalPOLineNumber: number;
    originalReleaseNumber: number;
    allowItemMastertoFlowdata: boolean = true;

    constructor(public domain: NonconformanceDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public ncTypeSetupDomain: NcTypeSetupDomain, public nonconformanceService: NonconformanceService, private ncIdentificationService: NcIdentificationService, router: Router, private featureFlagService: FeatureFlagService) {
        super('ncIdentification', domain, tipSharedService, notificationService, nonconformanceService, router);

        // Setup effects for lazy-loaded components
        effect(() => { const comp = this.poNumberFindFormRef(); if (comp) this.poNumberFindForm.componentSetter(comp); });
        effect(() => { const comp = this.alternateFindFormRef(); if (comp) this.alternateFindForm.componentSetter(comp); });
        effect(() => { const comp = this.partNumberFindFormRef(); if (comp) this.partNumberFindForm.componentSetter(comp); });
        effect(() => { const comp = this.productGroupFindFormRef(); if (comp) this.productGroupFindForm.componentSetter(comp); });
        effect(() => { const comp = this.productSubGroupFindFormRef(); if (comp) this.productSubGroupFindForm.componentSetter(comp); });
        effect(() => { const comp = this.contractFindFormRef(); if (comp) this.contractFindForm.componentSetter(comp); });
        effect(() => { const comp = this.projectFindFormRef(); if (comp) this.projectFindFormComponent.componentSetter(comp); });
        effect(() => { const comp = this.programFindFormRef(); if (comp) this.programFindForm.componentSetter(comp); });
        effect(() => { const comp = this.customerFindFormRef(); if (comp) this.customerFindForm.componentSetter(comp); });
        effect(() => { const comp = this.loginIdFindFormRef(); if (comp) this.loginIdFindForm.componentSetter(comp); });
        effect(() => { const comp = this.supplierFindFormRef(); if (comp) this.supplierFindForm.componentSetter(comp); });
        effect(() => { const comp = this.dataSegmentFindFormRef(); if (comp) this.dataSegmentFindForm.componentSetter(comp); });
        effect(() => { const comp = this.factoryFindFormRef(); if (comp) this.factoryFindForm.componentSetter(comp); });
        effect(() => { const comp = this.locationFindFormRef(); if (comp) this.locationFindForm.componentSetter(comp); });
        effect(() => { const comp = this.operationFindFormRef(); if (comp) this.operationFindForm.componentSetter(comp); });
        effect(() => { const comp = this.processFindFormRef(); if (comp) this.processFindForm.componentSetter(comp); });
        effect(() => { const comp = this.binLocationFindFormRef(); if (comp) this.binLocationFindForm.componentSetter(comp); });
        effect(() => { const comp = this.receiverFindFormRef(); if (comp) this.receiverFindForm.componentSetter(comp); });
        effect(() => { const comp = this.workCenterFindFormRef(); if (comp) this.workCenterFindForm.componentSetter(comp); });
        effect(() => { const comp = this.workOrderFindFormRef(); if (comp) this.workOrderFindForm.componentSetter(comp); });
        effect(() => { const comp = this.manufacturerFindFormRef(); if (comp) this.manufacturerFindForm.componentSetter(comp); });
        effect(() => { const comp = this.modelNumberFindFormRef(); if (comp) this.modelNumberFindForm.componentSetter(comp); });
        effect(() => { const comp = this.commodityFindFormRef(); if (comp) this.commodityFindForm.componentSetter(comp); });
        effect(() => { const comp = this.assetNumberFindFormRef(); if (comp) this.assetNumberFindForm.componentSetter(comp); });
        effect(() => { const comp = this.procedureCodeFindFormRef(); if (comp) this.procedureCodeFindForm.componentSetter(comp); });

        this.isFromNcUIConfig.set(false);
        this.ncTypeSetupDomain = ncTypeSetupDomain;
        this.domain.updateNcType = this.updateNcType.bind(this);
        this.ncSerialListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.NC_SERIAL_LIST_GRID_CONTAINER;
        this.ncSerialListGenericName = GRID_CONTAINERS_GENERIC_NAMES.NC_SERIAL_LIST_GRID_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.domain.stateToReturn = this.domain.stateToReturn ? this.domain.stateToReturn : this.stateParams.stateToReturn;
        if (!this.domain.isHistoryModalOpen()) {
            this.domain.isHistoryModalOpen.set(this.tipSharedService.navigationService.getCurrentParams().isHistoryModalOpen);
        }
        if (this.stateParams.parentncsn != null) {
            this.domain.parentncsn = this.stateParams.parentncsn;
        }
        if (this.stateParams.fromPartSerialModal) {
            this.showPartSerialCombModal.set(this.stateParams.fromPartSerialModal);
        } else {
            this.showPartSerialCombModal.set(false);
        }

        //if redirected from an nc-link
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("ncsn"))  {
            let ncsn = url.searchParams.get("ncsn");
            if (ncsn && !this.domain.ignoreUrl()) {
                this.ncsn = Number.parseInt(ncsn);
                //need to clear the ncsn from URL
                this.domain.ignoreUrl.set(true);

                //None of the approch worked for me. Keeping all code commented for future reference
                // this.location.search('state', null);
                // this.location.search('ncsn', null);
                // this.location.search('businessUnit', null);

                // if ($location.$$search.ncsn) {
                //     delete $location.$$search.ncsn;
                //     $location.$$compose();
                // }
                // url.searchParams.delete("ncsn");
                // url.searchParams.delete("state");
                // url.searchParams.delete("businessUnit");
                // window.location.href = url;

                // $location.url($location.path());

                // $location.search({});
            }
        } else {
            this.ncsn = this.stateParams.ncsn;
            this.goToApprovals = this.stateParams.goToApprovals;
        }

        this.setIsStatusViewOnly(false);
        this.domain.setProcessEnabled(false); // cannot process from the Identifcation tab, discrepancy validations don't run if we do
        this.partNumberMRUValues.set(this.tipSharedService.angularDataService.getMRUList("partNumberMRU"));
        this.stepQty = 0;
        this.allowItemMastertoFlowdata = this.stateParams.fromModule != "RI";
        if (this.stateParams.isCreateFromOtherMod) {
            // Retrieve ncDataInfo from sessionStorage instead of navigation state to avoid History API cloning issues
            const storedData = sessionStorage.getItem('ncDataInfo');
            if (storedData) {
                this.stateParams.ncDataInfo = JSON.parse(storedData);
                sessionStorage.removeItem('ncDataInfo'); // Clean up after reading
            }
            this.handleIncomingDataFromOtherModule();
        }

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly(true);
        });
        this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            this.ncRecordChangedEvent();
        });
        this.subscribeToEventQueueService(this.ncTypeSetupDomain, "RECORD_CHANGED", () => {
            //Called from UI config tab of NC Type Setup
            this.navigateWithReload(this.router.url, {});
        });
        this.subscribeToEventQueueService(this.domain, "NC_RECORD_SAVE", () => {
            this.saveData();
        });
        this.subscribeToEventQueueService(this.ncTypeSetupDomain, "SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        });
        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.navigateWithReload(this.router.url, {});
        });
        this.subscribeToEventQueueService(this.ncTypeSetupDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.navigateWithReload(this.router.url, {});
        });

        this.subscribeToEventQueueService(this.domain, "POP_UP_DATA_OK_CLICKED", () => {
            this.popupDataOkclicked();
        });

        this.cleanupAssocWO();
        this.currentWorkflow = {};
        if (this.tipSharedService.stateInfoService.getCurrentState().includes('nctypesetupuiconfig')) {
            this.isFromNcUIConfig.set(true);
            this.domain.clear();
            this.domain.setNcType(this.ncTypeSetupDomain.ncType);
            this.domain.ncTypeObject.set(this.ncTypeSetupDomain.ncType);
            this.setLanguageFromUiConfiguration();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.ncSerialListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.ncSerialListGridContainer, this.ncSerialListGenericName, this.ncSerialListGrid()?.getGridInstance());
        this.getPwAdmin().then(() => {
            this.ncPwAdmin = this.domain.getPwAdmin();
            this.activate();
        });
        if (this.isFromNcUIConfig() && this.userData.isWebAdmin) {
            this.adminUiDrawer()?.handleAdminUIPaneOpenClose("NCIdentificationParentId", false);
        }

        if(this.ncRecord.workOrder){
            this.oldWorkOrder = this.ncRecord.workOrder;
        }

        if(this.ncRecord.ncRecNum){
            this.loadedRecNum = this.ncRecord.ncRecNum;
        }

        if(this.ncRecord.ncPo){
            this.oldPoNumber = this.ncRecord.ncPo;
        }
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "ncTypeSetupDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    activate(): void {
        super.activate();
        this.isWorkflowEnabled = false;
        //physical Accountability checks
        this.paDateCheckedStatus = null;
        this.isPaCommentsUpdating = false;
        this.paUpdatedComments = null;
        this.defaultUiFields();

        if (this.domain.isNcCreateInit() || (this.domain.getNcType().typeCode && !this.domain.getNcData())) {
            this.isTraceByNone.set(!this.isTraceByMandatory());
            this.domain.isNcCreating.set(true);
            this.isTraceByLotDateHeat.set(false);
            this.isTraceBySerial.set(false);
            super.emptyHeaderInfo();
            let newNcRecord: ExtendedNonconform = {
                "revision":     1,
                "ncStatus":     'NEW',
                "whoModified":  'NA',
                "ncWhoResp":    this.userData.loginId,
                "ncSupplier":   this.userData.restrictSupplier,
                "siteCode":     this.userData.restrictSupplierSite,
                "businessUnit": this.userData.businessUnit,
                "modLinkFrom":  '',
                "ncnumber":     this.domain.getNcType().typeCode + '-NEW'
            };
            this.setHeaderInfo(newNcRecord);
        }
        this.ncRecord = {};
        this.serialMasterList = [];

        this.ensureDomainNcDataLoaded().then(() => {
            // if user came here directly via record URL, then domain and header will not have NC info.
            // so the promise above will be resolved without fetching data.
            // the if block below will handle the data fetching then.
            this.ncData = this.domain.getNcData();

            // BUG FIX: Check if user selected a different record in the list but hasn't loaded its full data yet
            // This happens when user selects a record with checkbox (updates selectedListRow) then clicks Identification tab
            // Skip selectedListRow override when viewing a child NC — selectedListRow still points to the
            // parent NC (from the query builder), so overriding ncsn here would load the parent instead.
            const selectedListRow = this.domain.getSelectedListRow();
            if (!this.domain.parentncsn && selectedListRow && selectedListRow.ncsn &&
                (!this.ncData || !this.ncData.ncRecord || this.ncData.ncRecord.ncsn !== selectedListRow.ncsn)) {
                // User selected a different record - use the selected row's ncsn
                this.ncsn = selectedListRow.ncsn;
            } else {
                // Use existing ncsn from state params or cached data
                this.ncsn ||= this.ncData?.ncsn;
            }

            if (this.ncsn) {
                setTimeout(() => {
                    //TDOO Migration Check after migrating sfe non conformance
                    $("#sfeNonconformance").addClass("active");
                }, 20);

                // Performance optimization (TFS-2528864): Check if record is already loaded
                const currentNcData = this.domain.getNcData();
                const isAlreadyLoaded = currentNcData &&
                                       currentNcData.ncRecord &&
                                       currentNcData.ncRecord.ncsn === this.ncsn &&
                                       currentNcData.ncRecord.businessUnit === this.userData.businessUnit;

                if (isAlreadyLoaded) {
                    // Use cached data instead of making API call
                    this.ncData = currentNcData;
                    this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
                    this.domain.setNcType(this.ncType);
                    this.domain.ncTypeObject.set(this.ncType);
                    this.ncRecord = this.ncData.ncRecord;
                    this.setHoldRelData();
                    super.setHeaderInfo(this.ncRecord);
                    this.updateWithNcRecord(this.ncRecord);
                    this.stepQty = currentNcData.stepQty;
                    this.setAccess();
                    this.initUISortingOptions();
                    this.loadNcIdentificationData();
                    this.getWorkOrder();
                    this.getAssociatedWo();
                    this.serialMasterList = this.ncData.serialMaster;
                    return;
                }

                let request: NonconformanceGetRequestDTO = {
                    "loginId":        this.userData.loginId,
                    "businessUnit":   this.userData.businessUnit,
                    "ncsn":           this.ncsn,
                    "isNcViewOnly":   false,
                    "securityGroups": this.userData.securityGroups,
                };
                this.ncIdentificationService.getNcRecord(request).subscribe(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setNcData(data);
                        this.ncData = this.domain.getNcData();
                        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
                        this.domain.setNcType(this.ncType);
                        this.domain.ncTypeObject.set(this.ncType);
                        this.ncRecord = this.ncData.ncRecord;
                        this.setHoldRelData();
                        super.setHeaderInfo(this.ncRecord);
                        this.updateWithNcRecord(this.ncRecord);
                        if (this.goToApprovals) {
                            this.navigate(['/app/nonconformance/ncapprovals'], {});
                        } else {
                            this.stepQty = data.stepQty;
                            this.setAccess();
                            this.initUISortingOptions();
                            this.loadNcIdentificationData();
                            this.getWorkOrder();
                            this.getAssociatedWo();
                            this.serialMasterList = this.ncData.serialMaster;
                        }
                        if(this.showPartSerialCombModal() || this.stateParams.ncCreatingFromCH) {
                            this.stateParams.ncCreatingFromCH = false;
                            this.checkDuplicateSerialsInOtherNC();

                        }
                    }
                });
            this.domain.isNcCreating.set(false);
            } else {
                this.serialMasterList = this.ncData.serialMaster;
                this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
                this.setHoldRelData();
                this.serialsAlreadyAssigned.set(false);
                if (!objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData)) {
                    // Creating new Child NC from Disposition and Discrepancy
                    this.ncRecord = this.ncData.ncRecord;
                    this.serialMasterList = [];

                    let request: NonconformanceGetRequestDTO = {
                        "loginId":        this.userData.loginId,
                        "businessUnit":   this.userData.businessUnit,
                        "ncsn":           0,
                        "isNcViewOnly":   false,
                        "securityGroups": this.userData.securityGroups,
                        "ncType":         this.ncRecord.ncType
                    };
                    this.ncIdentificationService.getNcRecord(request).subscribe(data => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.ncData = data;
                            this.populateNewChildNcRecord();
                            this.ncData.ncRecord = this.ncRecord;
                            this.domain.setNcData(this.ncData);
                        }
                    });
                    super.setHeaderInfo(this.ncRecord);
                    this.domain.isNcCreating.set(true);
                    if (this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineDCompSerialNum) {
                        this.isTraceBySerial.set(true);
                        this.createAndUpdateNcSerialMasterList(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineDCompSerialNum, null, null, null, null, 0);
                        this.serialsAlreadyAssigned.set(true);
                    }
            } else if (this.domain.isNcCreating() && this.domain.isShopFloorNc() && this.domain.sfeWorkOrder && !objectIsEmpty(this.domain.sfeWorkOrder) && this.stateParams.fromModule != "IP") {
                    // Creating new NC from ShopFloor
                    this.ncRecord.ncnumber = '';
                    this.ncRecord.workOrder = this.domain.sfeWorkOrder.workOrder;
                    this.ncRecord.lotCode = this.domain.sfeWorkOrder.lotCode;
                    this.setNcPn(this.domain.sfeWorkOrder.partNumber);
                    this.ncRecord.ncPnRev = this.domain.sfeWorkOrder.partRevision;
                    this.ncRecord.ncPnDesc = this.domain.sfeWorkOrder.partDesc;
                    this.ncRecord.modLinkFrom = 'SFE';
                    this.ncRecord.modLinkTransactSn = 0;
                    this.ncRecord.ncLotQty = this.domain.sfeOperation.woOperationStepRecord.stepQty;
                    this.ncRecord.ncQtyInsp = this.domain.sfeOperation.woOperationStepRecord.stepQty;
                    this.ncRecord.ncQtyNc = this.domain.sfeOperation.woOperationStepRecord.stepQty;

                    this.ncRecord.workCenter = this.domain.sfeOperation.woOperationStepRecord.workCenter;
                    this.ncRecord.operationCode = this.domain.sfeOperation.woOperationStepRecord.operationCode;
                    this.ncRecord.stepOrder = this.domain.sfeOperation.woOperationStepRecord.stepOrder;
                    this.ncRecord.stepOrderSub = this.domain.sfeOperation.woOperationStepRecord.stepOrderSub;
                    this.ncRecord.ncProject = this.domain.sfeWorkOrder.project;
                    this.ncRecord.planner = this.domain.sfeWorkOrder.planner;
                    this.ncRecord.productGroup = this.domain.sfeWorkOrder.productGroup;
                    this.ncRecord.productSubgroup = this.domain.sfeWorkOrder.productSubgroup;
                    this.ncRecord.fracasIdentifier = this.domain.sfeWorkOrder.fracasIdentifier;
                    this.ncRecord.warehouse = this.domain.sfeWorkOrder.warehouse;
                    this.ncRecord.ncFactoryCode = this.domain.sfeWorkOrder.factoryCode;
                    this.ncRecord.ncContract = this.domain.sfeWorkOrder.contract;
                    this.ncRecord.ncCommodity = this.domain.sfeWorkOrder.commodityCode;
                    this.ncRecord.ncPartCriticality = this.domain.sfeWorkOrder.partCriticalityCode;
                    this.ncRecord.partFamily = this.domain.sfeWorkOrder.partFamily;
                    this.ncRecord.mslLevel = this.domain.sfeWorkOrder.moistureSensitivityLevel;
                    this.ncRecord.unitOfMeasure = this.domain.sfeWorkOrder.unitOfMeasure;
                    this.stepQty = this.domain.sfeOperation.woOperationStepRecord.stepQty;

                    if (this.stateParams.isCreateFromOtherMod) {
                        this.assignDataFromOtherModToNc();
                    }

                    this.setPartExtendedCost();
                    this.locationFactoryWorkCenterChanged();
                    this.getWorkOrder();
                } else if (this.stateParams.isCreateFromOtherMod) {
                    this.assignDataFromOtherModToNc();
            } else if (this.domain.isNcCreating() && this.ncType.activateDispositionManager === 'T') {
                    // TFS 1980102 The Nonconforming Qty field would be populated with quantity 1 and set to read-only
                    this.ncRecord.ncQtyNc = 1;
                    this.setPartExtendedCost();
                    this.isTraceByMandatory.set(true);
                    this.isTraceByNone.set(!this.isTraceByMandatory());
                }
                this.initUISortingOptions();
                this.loadNcIdentificationData();
                this.getAssociatedWo();
            }
            this.loadTraceBySerialGridData();
            this.loadTraceByLotGrid();
        });

    }

    populateNewChildNcRecord(): void {
        this.ncRecord.ncsn = 0;
        this.ncRecord.revision = 1;
        this.ncRecord.ncStatus = 'NEW';
        this.ncRecord.whoModified = this.userData.loginId;
        this.ncRecord.ncnumber = this.ncType.typeCode + '-NEW';
        this.ncRecord.ncType = this.ncType.typeCode;
        this.ncRecord.modLinkTransactSn = 0;
    }

    setHoldRelData(): void {
        this.ncHoldRel = this.ncData.ncHoldRel;
        if (this.ncHoldRel == null || this.ncHoldRel.isOnHold == 'F') {
            if (this.ncHoldRel == null) {
                this.ncHoldRel = {};
            }
            this.ncHoldRel.whoModified = "";
            this.ncHoldRel.dateModified = null;
            this.ncHoldRel.isOnHold == 'F';
            this.ncIsOnHold.set(false);
        } else {
            this.ncIsOnHold.set(true);
            this.ncHoldRel.dateModified = this.ncHoldRel.dateModified ? dateToFrmtDateDetailed(this.ncHoldRel.dateModified) : null;
        }
    }

    getWorkOrder(): void {
        if (this.ncRecord.workOrder) {
            let params: WorkOrderRequestDTO = {
                "workOrder":    this.ncRecord.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.ncIdentificationService.getWorkOrder(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.workOrder) {
                    this.workOrder = data.workOrder;
                    if (!this.stepQty) {
                        this.stepQty = this.workOrder.orderQty;
                    }
                } else {
                    this.workOrder = null;
                }
            });
        }
    }


    //         if (hasPartNumber || hasWorkOrder) {
    //             console.log("Calling openAllocateDeallocateWorkOrderModal right before ncRecord", this.ncRecord);
    //             this.openAllocateDeallocateWorkOrderModal(this.ncRecord.workOrder, false);
    //         } else {
    //             // No filtering criteria available (e.g., child NC from failure chain with no part number)
    //             // Skip serial allocation and continue with NC save
    //             console.log("Skipping serial allocation - insufficient filtering criteria (no part number or work order). Continuing NC save without serials.");
    //             this.serialsAlreadyAssigned.set(true);  // Prevent re-prompting for serial allocation
    //             this.saveNcDataToDb();  // Continue with the save flow
    //         }
    //     }
    // }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions(): void {
        let self = this;
        this.sortableOptionsNCDrawer = {
            "receive":     () => {
                this.receiving.set(true);
            },
            "stop": (e) => {
                if (self.preventStopCallback(e)) {
                    e.cancel();
                } else {
                    self.updateNcType();
                }
            },
            "update": (e) => {
                if (self.preventUpdateCallback(e)) {
                    e.cancel();
                } else {
                    uiLayoutUtils.checkValidationType(this.NCDrawerView(), this.receiving(), this.updateNcType.bind(this));
                }
            }

        };
        this.sortableOptionsCriticalView = this.getSortableOptionsProperties(this.criticalView(), this.updateNcType.bind(this));
        this.sortableOptionsQuantityView = this.getSortableOptionsProperties(this.quantityView(), this.updateNcType.bind(this));
        this.sortableOptionsStandardView = this.getSortableOptionsProperties(this.standardView(), this.updateNcType.bind(this));
        this.sortableOptionsPartView = this.getSortableOptionsProperties(this.partView(), this.updateNcType.bind(this));
        this.sortableOptionsPopupView = this.getSortableOptionsProperties(this.popupView(), this.updateNcType.bind(this));

        if (!this.userData.isWebAdmin || !this.isFromNcUIConfig() || this.userData.menuAccessMap.NCfrmNcType372.accessType != "E") {
            this.sortableOptionsNCDrawer = {
                "disabled": true};
            this.sortableOptionsCriticalView = {
                "disabled": true};
            this.sortableOptionsQuantityView = {
                "disabled": true};
            this.sortableOptionsStandardView = {
                "disabled": true};
            this.sortableOptionsPartView = {
                "disabled": true};
            this.sortableOptionsPopupView = {
                "disabled": true
            };
        }
    }

    saveData(): void {
        this.validateRequiredFields().then(success => {
            if (success && this.isPoValid() ) {
            // rjw: this was merged from SQM, not sure why we're doing this on save
                let pprom = null;
                if (this.ncRecord.ncPn) {
                    let params: ValidatePartRequestDTO = {
                        "partNumber":   this.ncRecord.ncPn,
                        "businessUnit": this.userData.businessUnit
                    };
                    pprom = firstValueFrom(this.ncIdentificationService.getPartDetail(params)).then(data => {
                        this.partInfo = data;
                    });
                } else {
                    this.partInfo = null;
                }

                if (this.domain.isNcCreating() && (!this.serialsAlreadyAssigned() && (!this.stateParams.isCreateFromOtherMod || this.stateParams.fromModule == "GT_REPAIR")) ) {
                    if (pprom) {
                        pprom.then(() => {
                            this.popUpTracebilityModal();
                        });
                    } else {
                        this.popUpTracebilityModal();
                    }
                } else {
                    this.saveNcDataToDb();
                }
            } else if (success) {
                if (this.ncType.poNumberValidate != 'L') {
                    this.tipSharedService.messageDialogBoxService.show(this.lang().PART_NOT_FOUND + " " + this.lang().PLEASE_ENTER_CORRECT_INFO, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    updateViews(): void {
        this.formatDate();
        this.populateCodes(this.lookUpUIElementById?.size > 0);
        this.ncRecordOrig = lodash.cloneDeep(this.ncRecord);
        this.setEmptyDataSourceIfNullAndDefaultValues();
        this.updateUiElementDataSource();
    }

    updateUiElementDataSource(): void {
        let combinedArrayOfAllSection = [this.NCDrawerView(), this.criticalView(), this.partView(), this.standardView(), this.quantityView(), this.popupView()];
        uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
    }

    clickWarningYes(): void {
        let index = this.savedDataWarningMsgs.indexOf(this.focusId);
        if (index > -1) {
            if (this.focusId == 'ncRcvrWoPn') {
                this.savedDataWarningMsgs.splice(index, 1);
            } else {
                this.savedDataWarningMsgs = [];
            }
        }
        this.showNextWarningMessage();
    }

    clickWarningNo(): void {
        this.doFocus();
    }

    showNextWarningMessage(): boolean {
        if (this.savedDataWarningMsgs.length) {
            let key = this.savedDataWarningMsgs[0];
            // Have to handle FORCE_MATCHING_PART differently
            if (key == 'ncRcvrWoPn') {
                this.warningMessage = this.lang().RCVR_WO_PN_WARN;
                this.focusId = 'ncRcvrWoPn';
            } else {
                this.focusId = key;
                let notFoundFieldLabels: string[] = [];
                this.savedDataWarningMsgs.forEach(key => {
                    notFoundFieldLabels.push(this.lang()[this.lookUpUIElementById.get(key).displayLabelID]);
                });
                this.warningMessage = prepareSingularMessage(notFoundFieldLabels, this.lang());
            }
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO, undefined, undefined, true).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clickWarningYes();
                } else {
                    this.clickWarningNo();
                }
            });
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveNcDataToDb();
            return true;
        }
    }

    IsJsonString(str: string): boolean {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    handleValidationErrors(message: string): void {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let str = "";
            let errorMsg = "";

            Object.keys(errors).forEach(key => {
                if (errors[key] == 'V' || errors[key] == 'N') {
                    this.validData = false;
                    // Have to handle FORCE_MATCHING_PART differently
                    if (key == 'ncRcvrWoPn') {
                        errorMsg = this.lang().RCVR_WO_PN_ERROR;
                        this.focusId = 'workOrder';
                    } else {
                        this.lookUpUIElementById.get(key).drawRedBorder = true;
                        str = this.lang().ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.lang()[this.lookUpUIElementById.get(key).displayLabelID]) + '\n';
                        if (this.focusId == "") {
                            this.focusId = key;
                        }
                    }
                } else {
                    this.savedDataWarningMsgs.push(key);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.tipSharedService.messageDialogBoxService.show(errorMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // If there are Warnings, user must accept them to continue
                if (!listNullOrEmpty(this.savedDataWarningMsgs)) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    updateMemosTextForLetterOfParentNc(): void {
        if ( this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.isTextRevised == 'T' ) {
            this.domain.setMemoText( this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.dispMtsn, this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.dispDescription );
        }
        if ( this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.isInvestTextRevised == 'T' ) {
            this.domain.setMemoText( this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.investigationMtsn, this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncInvestigation );
        }
    }

    saveNcDataToDb(cleanup?: boolean): void {
        this.checkWoPnMatchedWithNCTraceability().then(() => {
            this.validateNcWorkFlowHoldStatus(this.ncRecord, this.serialMasterList).then(() => {
                TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents()).then(() => {
                    if (this.domain.isNcCreating() || this.domain.isNcUpdating() || cleanup || !objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData)) {
                        if (this.ncRecord.ncPo) {
                            this.ncRecord.ncPo = (this.ncRecord.ncPo).toUpperCase();
                        }
                        this.ncRecord.businessUnit = this.ncRecord.businessUnit ? this.ncRecord.businessUnit : this.userData.businessUnit;
                        this.ncRecord.ncType = this.ncRecord.ncType ? this.ncRecord.ncType : this.domain.getNcType().typeCode;
                        this.ncRecord.ncTypeRev = this.ncRecord.ncTypeRev ? this.ncRecord.ncTypeRev : this.domain.getNcType().typeRev;

                        if (this.ncRecord.ncRecNum && this.ncRecord.ncQtyNc && !this.ncRecord.ncQtyInsp) {
                            this.ncRecord.ncQtyInsp = this.ncRecord.ncQtyNc;
                        }
                        let ncRecordParams: NcCreateAndUpdateRequestDTO = {};
                        ncRecordParams.nonconformance = lodash.cloneDeep(this.ncRecord);
                        if (ncRecordParams.nonconformance.ncDateCreat) {
                            ncRecordParams.nonconformance.ncDateCreat = dateToFrmtDateDetailsWithMilliSeconds(ncRecordParams.nonconformance.ncDateCreat);
                        } else {
                            ncRecordParams.nonconformance.ncDateCreat = $('#ncDateCreat').val() ? dateToFrmtDateDetailsWithMilliSeconds($('#ncDateCreat').val()) : null;
                        }
                        if (ncRecordParams.nonconformance.dueDate) {
                            ncRecordParams.nonconformance.dueDate = dateToFrmtDate(ncRecordParams.nonconformance.dueDate);
                        }
                        if (ncRecordParams.nonconformance.dateCheckedIn) {
                            ncRecordParams.nonconformance.dateCheckedIn = dateToFrmtDateDetailsWithMilliSeconds(ncRecordParams.nonconformance.dateCheckedIn);
                        }
                        if (ncRecordParams.nonconformance.dateCheckedOut) {
                            ncRecordParams.nonconformance.dateCheckedOut = dateToFrmtDateDetailsWithMilliSeconds(ncRecordParams.nonconformance.dateCheckedOut);
                        }
                        if (ncRecordParams.nonconformance.dateReleased) {
                            ncRecordParams.nonconformance.dateReleased = dateToFrmtDateDetailsWithMilliSeconds(ncRecordParams.nonconformance.dateReleased);
                        }

                        ncRecordParams.loginId = this.userData.loginId;
                        ncRecordParams.businessUnit = this.userData.businessUnit;
                        ncRecordParams.isNcCreating = this.domain.isNcCreating();
                        ncRecordParams.isNcUpdating = this.domain.isNcUpdating();
                        ncRecordParams.isNcHoldOrRelUpdating = this.domain.isNcHoldOrRelUpdating();
                        ncRecordParams.isNcTypeModified = this.domain.ncTypeModified();
                        ncRecordParams.paDateCheckedStatus = this.paDateCheckedStatus;
                        ncRecordParams.isPaCommentsUpdating = this.isPaCommentsUpdating;
                        if (ncRecordParams.isPaCommentsUpdating) {
                            ncRecordParams.paComments = this.paUpdatedComments;
                        }
                        ncRecordParams.ncsn = this.ncRecord.ncsn ? this.ncRecord.ncsn : 0;
                        if (this.domain.isNcCreating() || this.domain.isNcUpdating()) {
                            if (this.ncRecord && this.ncRecord.ncLotControlled == "T" && this.domain &&  this.domain.ncData() && this.domain.getNcData().ncStatus != "NEW") {
                                ncRecordParams.isLotControlled = true;
                            } else {
                                ncRecordParams.isLotControlled = false;
                            }

                            if (this.ncRecord && this.ncRecord.ncSerials == "T" && this.domain &&  this.domain.ncData() && this.domain.getNcData().ncStatus != "NEW") {
                                ncRecordParams.isSerialized = true;
                            } else {
                                ncRecordParams.isSerialized = false;
                            }

                            if (this.isTraceBySerial() == true && this.isTraceByLotDateHeat() == true) {
                                if (!listNullOrEmpty(this.traceBySerialGridData())) {
                                    ncRecordParams.isSerialized = true;
                                    ncRecordParams.isLotControlled = true;
                                } else {
                                    this.disTraceability.set(false);
                                }
                            } else if (this.isTraceBySerial()== true) {
                                if (!listNullOrEmpty(this.traceBySerialGridData())) {
                                    ncRecordParams.isSerialized = true;
                                } else {
                                    this.disTraceability.set(false);
                                }
                            } else if (this.isTraceByLotDateHeat() == true) {
                                if (!listNullOrEmpty(this.traceByLotGridData())) {
                                    ncRecordParams.isLotControlled = true;
                                }
                            }
                            if (ncRecordParams.isSerialized == true) {
                                this.disSerial.set(false);
                            }
                        }
                        ncRecordParams.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
                        ncRecordParams.serialMaster = this.serialMasterList;
                        if (this.serialMasterList && this.serialMasterList.findIndex(item => item.serialNumber) != -1) {
                            for (let index in this.serialMasterList) {
                                let snValue = this.serialMasterList[index].serialNumber;
                                if (snValue) {
                                    snValue = snValue.trim();
                                }

                                if (!isNullOrEmptyString(snValue)) {
                                    ncRecordParams.isSerialized = true;
                                    break;
                                }
                            }
                        }

                        if (!objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData)) {
                            if (this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.previousState == "/app/nonconformance/ncdisposition" || this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.previousState == "/app/shopfloorexecution/sfenonconformance/sfencdisposition") {
                                ncRecordParams.createFromDisposition = true;
                            } else if (this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.previousState == "/app/nonconformance/ncdiscrepancy" || this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.previousState == "/app/shopfloorexecution/sfenonconformance/sfencdiscrepancy") {
                                ncRecordParams.createFromDiscrepancy = true;
                            }
                            ncRecordParams.parentNcsn = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncsn;
                            ncRecordParams.parentNcLetter = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLetter;
                            ncRecordParams.parentLineNumber = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.lineNumber;
                            ncRecordParams.nonconformance.ncReferenceDoc = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncnumber;
                            ncRecordParams.nonconformance.ncFailChain = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncFailChain ? this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncFailChain : null;
                            //if sends null set this and parent on server side
                            if (this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncFailChainLvl) {
                                ncRecordParams.nonconformance.ncFailChainLvl = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncFailChainLvl ? this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncFailChainLvl + 1 : null;
                            }
                            ncRecordParams.parentNcLineItem = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineItem;
                            ncRecordParams.parentNcLineD = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineItem;
                        }
                        if (cleanup) {
                            if (!ncRecordParams.isNcCreating) {
                                super.saveAndCleanup(ncRecordParams, cleanup);
                            }
                        } else {
                            this.saveNcIdentificationData(ncRecordParams).then(() => {
                                if(!objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData)) {
                                    let lineNumber = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.lineNumber ?? null;

                                    this.saveCustomElementsData(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLetter,
                                        lineNumber, true, this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.docRevision).then(() => {
                                            this.unlockNc(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncsn);
                                        });
                                }
                            });
                        }
                    }
                });
            });
        });
    }

    createtNcParamForNcCreationFromIP(): NonconformanceLinkedCreateRequestDTO {
        let ncParams: NonconformanceLinkedCreateRequestDTO = lodash.cloneDeep(this.ncRecord);
        ncParams.traceableElements = this.stateParams.ncDataInfo.ncRecordParams.serialMaster;
        ncParams.defects = this.stateParams.ncDataInfo.ncRecordParams.defects;
        ncParams.seralized = this.stateParams.ncDataInfo.ncRecordParams.isSerialized;
        ncParams.userAcceptedAllWarnings = this.stateParams.ncDataInfo.ncRecordParams.userAcceptedAllWarnings;
        ncParams.fromModuleName = "IP";
        ncParams.isIPReinspect = this.stateParams.ncDataInfo.ncRecordParams.isIPReinspect;
        ncParams.ncnumber = "";
        ncParams.loginId = this.userData.loginId;
        ncParams.businessUnit = this.userData.businessUnit;
        ncParams.lotControlled = this.stateParams.ncDataInfo.ncRecordParams.isLotControlled;
        ncParams.isFromSFE = this.stateParams.ncDataInfo.ncRecordParams.isFromSFE;
        ncParams.preventPopulatingFactoryCodeFromPartNumber = true;
        ncParams.customElementsData = this.stateParams.ncDataInfo.ncRecordParams.customElementsData;
        if (ncParams.ncDateCreat) {
            ncParams.ncDateCreat = dateToFrmtDateDetailsWithMilliSeconds(ncParams.ncDateCreat);
        } else {
            ncParams.ncDateCreat = $('#ncDateCreat').val() ? dateToFrmtDateDetailsWithMilliSeconds($('#ncDateCreat').val()) : null;
        }
        if (ncParams.dueDate) {
            ncParams.dueDate = dateToFrmtDate(ncParams.dueDate);
        } else {
            ncParams.dueDate = $('#dueDate').val() ? $('#dueDate').val() as string : null;
        }
        return ncParams;
    }

    saveNcIdentificationData(ncRecordParams: NcCreateAndUpdateRequestDTO): Promise<void> {
        return new Promise((resolve) => {
            if (ncRecordParams.nonconformance.ncPn) {
                this.tipSharedService.angularDataService.addMRUEntry('partNumberMRU', ncRecordParams.nonconformance.ncPn);
            }
            if (this.stateParams.fromModule == "IP" && this.domain.isNcCreating()) {
                let ncParams: NonconformanceLinkedCreateRequestDTO = this.createtNcParamForNcCreationFromIP();
                this.ncIdentificationService.nonconformanceCreateFromLinked(ncParams).subscribe(data => {
                    if (data.message) {
                        this.handleValidationErrors(data.message);
                        resolve();
                    } else {
                        if (this.domain.isShopFloorNc()) {
                            this.tipSharedService.appDomain.dispatchEvent("UPDATE_STEP_NC_STATUS");
                        }
                        super.ncDataWasSaved();
                        this.getNcRecordInfoAfterDescrpCreation(data.ncnumber, data.ncsn).then(() => {;
                            this.saveCustomElementsData(null, null, null,this.domain.getNcData().revision);
                        });
                        resolve();
                    }
                });
            } else {
                this.ncIdentificationService.saveNcIdentification(ncRecordParams).subscribe(data => {
                    let message = data.message;
                    if (message) {
                        this.handleValidationErrors(message);
                        resolve();
                    } else {
                        this.getNcRecordInfo(data).then(() => {
                            //Can not save cutom element data without NCSN
                            this.saveCustomElementsData(null, null, null, this.domain.getNcData().revision).then(() => {
                                this.saveCustomDataFromOtherModule.set(false);

                                super.ncDataWasSaved();
                                if (this.domain.isShopFloorNc()) {
                                    if(this.stateParams.isCreateFromOtherMod) {
                                        this.handleCreatedNcRecordFromOtherMods();
                                    }

                                    this.tipSharedService.appDomain.dispatchEvent("UPDATE_STEP_NC_STATUS");
                                    this.domain.externalDomain.dispatchEvent('UPDATE_OP_STATUS');
                                } else {
                                    if (this.stateParams.isCreateFromOtherMod) {
                                        this.handleCreatedNcRecordFromOtherMods();
                                    }
                                }
                                resolve();
                            });
                        });
                        if(this.domain.childNcNotSaved()) {
                            this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineItem.childDocNcsn = data.nonconformance.ncsn;
                            this.domain.childNcNotSaved.set(false);
                        }
                    }
                });
            }
        });
    }

    getNcRecordInfo(data: NcCreateAndUpdateRequestDTO, preventToChangeState: boolean = false): Promise<void> {
        let reqParams: NonconformanceGetRequestDTO = {
            "ncnumber":       data && data.nonconformance ? data.nonconformance.ncnumber : this.ncRecord.ncnumber,
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "ncsn":           data && data.nonconformance ? data.nonconformance.ncsn : this.ncRecord.ncsn,
            "siteCode":       this.ncRecord.siteCode,
            "supplierNumber": this.ncRecord.ncSupplier,
            "securityGroups": this.userData.securityGroups
        };
        this.isNcUpdating = data ? data.isNcUpdating : this.isNcUpdating;
        return firstValueFrom(this.ncIdentificationService.getNcRecord(reqParams))
            .then(ncData => {
                if (ncData.message) {
                    this.tipSharedService.messageDialogBoxService.show(ncData.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let self = this;
                    self.dataLoading.set(true);
                    this.domain.setNcData(ncData);
                    this.ncData = this.domain.getNcData();
                    this.ncRecord = ncData.ncRecord;
                    if (this.ncRecord.ncsn) {
                        this.setHoldRelData();
                        this.updateWithNcRecord(this.ncRecord);
                        this.formatDate();
                    } else {
                        this.addNewNcRecord(this.ncRecord);
                        this.formatDate();
                    }
                    this.setAccess();
                    this.enableDisableFields();
                    this.applyDataSegmentEditLogic();
                    this.disableNcQtyFld();
                    this.updateSupplierAndSiteCodeField(true, this.ncRecord);

                    if (this.isNcUpdating) {
                        this.updateViews();
                        this.domain.isNcUpdating.set(false);
                        this.isNcUpdating = false;
                        this.isNcCreating = false;
                        this.isNcCreateInit = false;
                        this.paDateCheckedStatus = null;
                        this.isPaCommentsUpdating = false;
                        this.paUpdatedComments = null;
                        if(this.serialChange) {
                            this.checkDuplicateSerialsInOtherNC();
                            this.serialChange = false;
                        }
                    } else if (preventToChangeState) {
                        this.updateViews();
                        this.ncDataWasSaved();
                    } else {
                        // this.domain.setNcType({});
                        super.ncDataWasSaved();
                        if (!this.stateParams.isCreateFromOtherMod && !this.showPartSerialCombModal()) {
                             this.checkDuplicateSerialsInOtherNC();
                            }
                    }
                    if (this.userData.restrictSupplier) {
                        this.getDefaultContacts();
                    }
                    this.userAcceptedAllWarnings = false;
                    //Updating datasource may fire on change event
                    setTimeout(() => {
                        self.dataLoading.set(false);
                    }, 250);
                }
            });
    }

    cancelData(): void {
        this.ncRecord = this.ncData.ncRecord = lodash.cloneDeep(this.ncRecordOrig);
        this.domain.isNcUpdating.set(false);
        this.domain.isNcCreating.set(false);
        this.domain.isNcCreateInit.set(false);
        this.dmWhereUsedDataChanged.set(false);
        this.updateViews();
        super.navigateToPage('nclist');
    }

    getDefaultContacts(): void {
        if (this.ncRecord && this.ncRecord.ncSupplier) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     isNullOrEmpty(this.ncRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };

            this.ncIdentificationService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.defaultContacts.set([]);
                    if (!listNullOrEmpty(data.contactList)) {
                        let contacts = this.domain.defaultContacts();
                        contacts[0] = data.contactList[0];
                        this.domain.defaultContacts.set(contacts);
                        if (data.contactList[1]) {
                            let contacts2 = this.domain.defaultContacts();
                            contacts2[1] = data.contactList[1];
                            this.domain.defaultContacts.set(contacts2);
                        }
                    }
                }
            });
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly(canEditThisStatus: boolean): void {
        this.setIsStatusViewOnly(true, canEditThisStatus);
        let combinedArrayOfAllSection = [ this.criticalView(), this.quantityView(), this.standardView(), this.partView(), this.NCDrawerView(), this.popupView() ];
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
        if (this.ncData.message) {
            this.tipSharedService.messageDialogBoxService.show(this.ncData.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    setIsStatusViewOnly(disabled: boolean, canEditThisStatus: boolean = false): void {
        if (!canEditThisStatus) {
            this.isStatusViewOnly.set(disabled);
        }
        if (this.isStatusViewOnly()) {
            if (this.ncRecord && this.ncRecord.ncsn > 0) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        }
    }

    getIsStatusViewOnly(): boolean {
        return this.isStatusViewOnly() || super.objectIsEmpty(this.ncRecord);
    }

    doFocus(): void {
        if (this.focusId) { //set focus for validation.
            if (this.focusId == 'ncRcvrWoPn') {
                this.focusId = 'workOrder';
            }
            super.doFocus(this.focusId);
            this.focusId = "";
        }
    }

    isElementValid(element: TipQaUiElement): void {

        if (element.isRequired &&
            ((element.isCustomElement && this.isNullOrEmpty(this.customElementData[element.bindValue])) ||
              (element.elementType == 'checkbox' && this.customElementData[element.bindValue] == 'F') ||
                (!element.isCustomElement && element.elementType !== 'number' && this.isNullOrEmpty(this.ncRecord[element.id])) ||
                (
                    !element.isCustomElement && element.elementType == 'number' &&
                    (
                        ((element.minimum == null || element.minimum == undefined) && (this.ncRecord[element.bindValue] == undefined || this.ncRecord[element.bindValue] <= 0)) ||
                        (typeof element.minimum === 'number' && (this.ncRecord[element.bindValue] == undefined || this.ncRecord[element.bindValue] < element.minimum))
                    )))) {
            this.lookUpUIElementById.get(element.id).drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.lang().ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.lang().ENTER_VALID_VARIABLE;
                }
                if (element.isCustomElement) {
                    this.warningMessage = this.warningMessage.replace("%1%", element.label);
                } else {
                    this.warningMessage = this.warningMessage.replace("%1%", this.lang()[element.displayLabelID]);
                }
                this.focusId = element.id as string;
            }
        } else {
            this.lookUpUIElementById.get(element.id).drawRedBorder = false;
        }
    }

    validateRequiredFields(): Promise<boolean> {
        this.validData = true;
        this.focusId = "";

        return new Promise((resolve) => {
            this.criticalView().forEach((element) => {
                this.isElementValid(element);
            });

            this.quantityView().forEach((element) => {
                this.isElementValid(element);
            });

            this.partView().forEach((element) => {
                this.isElementValid(element);
            });

            this.standardView().forEach((element) => {
                this.isElementValid(element);
            });

            this.popupView().forEach((element) => {
                this.isElementValid(element);
            });

            if (!this.validData) {
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                resolve(false);
                return;
            }

            if (Number(this.ncRecord.ncQtyNc) > Number(this.ncRecord.ncLotQty)) {
                this.lookUpUIElementById.get("ncQtyNc").drawRedBorder = true;
                this.lookUpUIElementById.get("ncLotQty").drawRedBorder = true;
                this.warningMessage = (this.domain.isShopFloorNc() && this.domain.sfeOperation?.woOperationStepRecord?.stepQty) ? this.getVariMessage("NC_QTY_CANNOT_BE_GREATER_THAN_ASSOCIATED_STEP_QTY").replace("%1%", this.domain.sfeOperation.woOperationStepRecord.stepQty.toString()) : this.lang().NC_QTY_GREATER_THAN_LOT_QTY;
                this.focusId = 'ncQtyNc';
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                resolve(false);
                return;
            } else {
                this.lookUpUIElementById.get("ncQtyNc").drawRedBorder = false;
            }

            if (Number(this.ncRecord.ncQtyInsp) > Number(this.ncRecord.ncLotQty)) {
                this.lookUpUIElementById.get("ncQtyInsp").drawRedBorder = true;
                this.lookUpUIElementById.get("ncLotQty").drawRedBorder = true;
                this.warningMessage = this.lang().INSP_QTY_GREATER_THAN_LOT_QTY;
                this.focusId = 'ncQtyInsp';
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                resolve(false);
                return;
            } else {
                this.lookUpUIElementById.get("ncQtyInsp").drawRedBorder = false;
            }

            // 40756 - If supplier validation type set to "N" and supplier is not null then a site code is required.
            if ( this.userData && (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') && this.ncType && ('N' == this.ncType.snValidate)) {
                if (this.ncRecord.ncSupplier != "" && this.ncRecord.ncSupplier != undefined && (this.ncRecord.siteCode == null || this.ncRecord.siteCode == "")) {
                    this.warningMessage = this.lang().PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    resolve(false);
                    return;
                }
            }

            if (this.ncRecord.ncSummary && this.ncRecord.ncSummary.length > 255) {
                this.warningMessage = this.getVariMessage("NC_SUMMARY_IS_TOO_LONG");
                this.focusId = 'ncSummary';
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                resolve(false);
                return;
            }

            if(this.ncType.lockDateCreFld != 'T' && isNullOrUndefined(this.ncRecord.ncDateCreat)) {
                this.warningMessage = this.getVariMessage("PLEASE_ENTER_DATE_CREATED");
                this.focusId = 'ncDateCreat';
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                resolve(false);
                return;
            }

            if (!this.isOwnerValid) {
                this.warningMessage = this.getVariMessage("INVALID_OWNER");
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                resolve(false);
                return;
            }

            if (this.ncType && this.ncType.validateRouting && 'N' != this.ncType.validateRouting && this.stateParams.fromModule != 'IP') {
                this.isValidRouting().then(validRouting => {
                    if (validRouting == false) {
                        if ('M' == this.ncType.validateRouting) {
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    resolve(true);
                                } else {
                                    resolve(false);
                                }
                            });
                        } else {
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            resolve(false);
                        }
                    } else {
                        resolve(true);
                    }
                });
            } else {
                resolve(true);
            }

        });

    }

    isValidRouting(): Promise<boolean> {
        let params: GetGWorkOrderOperationStepsListRequestDTO = {
            "workOrder":     this.ncRecord.workOrder,
            "operationCode": this.ncRecord.operationCode,
            "stepOrder":     this.ncRecord.stepOrder,
            "stepOrderSub":  this.ncRecord.stepOrderSub,
            "businessUnit":  this.userData.businessUnit
        };
        return firstValueFrom(this.ncIdentificationService.getWorkOrderOperationStepsListFindForm(params)).then(data => {
            if (data.message) {
                if (data.message == "INVALID_ROUTING_MESSAGE") {
                    this.warningMessage = this.lang().INVALID_ROUTING_MESSAGE;
                    if ('M' == this.ncType.validateRouting) {
                        this.warningMessage = this.warningMessage + this.lang().DO_YOU_STILL_WANT_TO_CONTINUE;
                    }
                } else {
                    this.warningMessage = data.message;
                }
                return false;
            } else {
                this.ncRecord.operationCode = data.operationCode;
                this.ncRecord.stepOrder = data.stepOrder;
                this.ncRecord.stepOrderSub = data.stepOrderSub;
                return true;
            }
        });
    }

    setTraceableByPart(partObject: PartNumberValidationResponseDTO): void {
        this.isTraceBySerial.set(partObject.traceBySerialNumber == 'T');
        let traceByLot = partObject.traceByLotCode == 'T';
        let traceByDate = partObject.traceByDateCode == 'T';
        let traceByHeat = partObject.traceByHeatCode == 'T';
        this.isTraceByLotDateHeat.set(traceByLot || traceByDate || traceByHeat);
        if (this.isTraceByMandatory()) {
            this.isTraceByNone.set(false);
        } else {
            this.isTraceByNone.set(!(this.isTraceBySerial() || this.isTraceByLotDateHeat()));
        }
    }

    popUpTracebilityModal(): void {
        if (this.partInfo) {
            this.setTraceabilityDisabled(this.partInfo);
        }
        if (!this.domain.isNcCreateInit()) {
            if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncLotControlled == "T" && this.domain.getNcData().ncRecord.ncSerials == "T") {
                this.isTraceBySerial.set(true);
                this.isTraceByLotDateHeat.set(true);
                this.isTraceByNone.set(false);
            } else if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncSerials == "T") {
                this.isTraceBySerial.set(true);
                this.isTraceByLotDateHeat.set(false);
                this.isTraceByNone.set(false);
            } else if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncLotControlled == "T") {
                this.isTraceBySerial.set(false);
                this.isTraceByLotDateHeat.set(true);
                this.isTraceByNone.set(false);
            } else {
                this.isTraceBySerial.set(false);
                this.isTraceByLotDateHeat.set(false);
                this.isTraceByNone.set(!this.isTraceByMandatory());
            }
            showModal('#tracebility');
            return;
        }
        this.workOrderSerials = [];
        let self = this;
        if (this.ncRecord.workOrder) {
            let foundSerial = false;
            let params = {
                "partNumber":   this.ncRecord.ncPn,
                "workOrder":    this.ncRecord.workOrder,
                "businessUnit": this.userData.businessUnit,
                "operationCode": this.ncRecord.operationCode,
                "stepOrder":     this.ncRecord.stepOrder,
                "stepOrderSub":  this.ncRecord.stepOrderSub
            };
            this.tipSharedService.angularDataService.findSerialAssignList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    for (let entry of data.serialAssignList) {
                        let serialNumObj: SerialNumberObjectType = {
                            "serialNumber": entry.serialnum,
                            "isScrapped":   entry.isScrapped
                        };
                        self.workOrderSerials.push(serialNumObj);
                        foundSerial = true;
                    }
                    if (foundSerial) {
                        self.isTraceBySerial.set(true);
                        if (self.isTraceByLotDateHeatDisabled()) {
                            self.isTraceByLotDateHeat.set(true);
                        } else {
                            self.isTraceByLotDateHeat.set(false);
                        }
                        self.isTraceByNone.set(false);
                    } else if (this.partInfo) {
                        this.setTraceableByPart(this.partInfo);
                    } else {
                        self.isTraceBySerial.set(false);
                        self.isTraceByLotDateHeat.set(false);
                        this.isTraceByNone.set(!this.isTraceByMandatory());
                        if (self.isTraceByLotDateHeatDisabled()) {
                            self.isTraceByLotDateHeat.set(true);
                            self.isTraceByNone.set(false);
                        }
                        if (self.isTraceBySerialDisabled()) {
                            self.isTraceBySerial.set(true);
                            self.isTraceByNone.set(false);
                        }
                    }
                    if (self.ncType && self.ncType.promptForTraceability == 'T') {
                        showModal('#tracebility');
                    } else {
                        self.clickOkOnTraceModal();
                    }
                }
            });
        } else if (this.partInfo) {
            this.setTraceableByPart(this.partInfo);
            if (self.ncType && self.ncType.promptForTraceability == 'T') {
                showModal('#tracebility');
            } else {
                self.clickOkOnTraceModal();
            }
        } else if (this.clickTraceabilityModal) {
            showModal('#traceByLot');
            this.loadTraceByLotGrid();
        } else {
            this.isTraceBySerial.set(false);
            this.isTraceByLotDateHeat.set(false);
            this.isTraceByNone.set(!this.isTraceByMandatory());
            if (this.isTraceByLotDateHeatDisabled()) {
                this.isTraceByLotDateHeat.set(true);
                this.isTraceByNone.set(false);
            }
            if (this.isTraceBySerialDisabled()) {
                this.isTraceBySerial.set(true);
                this.isTraceByNone.set(false);
            }
            if (this.ncType && this.ncType.promptForTraceability == 'T') {
                showModal('#tracebility');
            } else {
                this.clickOkOnTraceModal();
            }
        }
    }

    assignSerial(): void {
        this.assigned = [];
        this.unassigned = [];
        if (!this.disSerial()) {
            for (let i = 0; i < this.workOrderSerials.length; i++) {
                let isAssigned = false;
                let obj = this.workOrderSerials[i];
                for (let j = 0; j < this.ncSerialMasterList.length; j++) {
                    if (obj.serialNumber == this.ncSerialMasterList[j].sn) {
                        isAssigned = true;
                        var assignSn = this.ncSerialMasterList[j].sn;
                        break;
                    } else {
                        isAssigned = false;
                    }
                }
                if (isAssigned) {
                    this.assigned.push(assignSn);
                } else {
                    this.unassigned.push(obj.serialNumber);
                }
            }
        } else {
            for (let i = 0; i < this.workOrderSerials.length; i++) {
                let obj = this.workOrderSerials[i];
                this.unassigned.push(obj.serialNumber);
            }
        }
        let minLeft = 0;
        let minRight = this.ncRecord.ncQtyNc;
        let scrapStatusBySerial = [];
        for (let key in this.workOrderSerials) {
            if (this.workOrderSerials[key].isScrapped) {
                scrapStatusBySerial.push(this.workOrderSerials[key].serialNumber);
            }
        }
        if ( this.unassigned.length == 1 && this.assigned.length == 0 ) {   //Auto assign if there is only 1 serial #36941
            this.assigned.push(this.unassigned[0]);
            this.unassigned = [];
            this.twoPaneDone(true, false);
        } else {
            this.assignedTemp = lodash.cloneDeep(this.assigned);
            this.unassignedTemp = lodash.cloneDeep(this.unassigned);
            let lrparams: TipTwoPaneFormParamType = {
                "title":               this.lang().ALLOCATED_SN_FROM_WO,
                "itemOneTitle":        this.lang().PART_NUMBER,
                "itemOne":             this.ncRecord.ncPn,
                "itemTwoTitle":        this.lang().WORK_ORDER,
                "itemTwo":             this.ncRecord.workOrder,
                "leftTitle":           this.lang().UNASSIGNED,
                "leftItems":           this.unassignedTemp,
                "rightTitle":          this.lang().ASSIGNED,
                "rightItems":          this.assignedTemp,
                "minLeft":             minLeft,
                "minRight":            minRight,
                "scrapStatusBySerial": scrapStatusBySerial
            };
            this.tipTwoPaneForm()?.openTwoPaneForm(lrparams);
        }
    }

    tracebilityModal(): void {
        this.popUpTracebilityModal();
    }

    updateSerial(): void {
        this.isSerialUpdating = true;
        this.getSerialWo();
    }

    //should be getting serials from gserialassign not nctransaction
    getSerialWo(): void {
        if (this.ncRecord.workOrder && this.ncRecord.ncsn) {
            let params = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit
            };
            this.workOrderSerials = [];
            this.ncIdentificationService.getGSerialAssignRecordsForWos(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    for (let entry of data.serialList) {
                        let serialNumObj: SerialNumberObjectType = {
                            "serialNumber": entry.serialnum
                        };
                        this.workOrderSerials.push(serialNumObj);
                    }
                    this.getSerialCreate();
                }
            });
        } else {
            this.getSerialCreate();
        }
    }

    createSerial(): void {
        //Modal for Serial Number generation
        this.disOkRemoveSerialBtn = true;
        this.ncPn = this.ncRecord.ncPn;
        this.loadTraceBySerialGrid();
        setTimeout(() => {
            showModal('#traceBySerial');
        });
    }

    getSerialCreate(): void {
        let params: NonconformanceGetRequestDTO = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.ncRecord.businessUnit};

        this.ncIdentificationService.getNcSerialCreate(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ncSerialCreateList = data.ncSerialCreateList;
                this.ncSerialMasterList =  data.ncSerialMasterList;
                if (this.isTraceabilityUpdating) {
                    if (!this.disTraceability() && !listNullOrEmpty(this.ncSerialCreateList)) {
                        // this.warningMessage = this.lang().TRACEABILITY_ALLOCATED_LETTER;
                        // angular.element('#warningMessNcIdent').modal('show');
                        // this.traceByLotGridCanEdit = false;
                    } else {
                        this.clickTraceabilityModal = true;
                    }
                    showModal('#traceByLot');
                    this.loadTraceBySerialGridData();
                    this.loadTraceByLotGrid();
                } else if (this.isSerialUpdating) {
                    if (this.workOrderSerials.length >= this.ncRecord.ncQtyNc) {
                        this.assignSerial();
                    } else {
                        this.createSerial();
                    }
                }
                this.isTraceabilityUpdating = false;
                this.isSerialUpdating = false;
            }
        });
    }

    assignTracebility(): void {
        this.setDomainTracebility();
        if (this.isTraceBySerial() == true && this.isTraceByLotDateHeat() == false) {
            if (this.workOrderSerials.length >= this.ncRecord.ncQtyNc) {
                this.assignSerial();
            } else {
                this.createSerial();
            }
        } else if (this.isTraceBySerial() == false && this.isTraceByLotDateHeat() == true) {
            //Modal for Heat,Lot and Date Code
            showModal('#traceByLot');
            this.loadTraceByLotGrid();
        } else if (this.isTraceBySerial() == true && this.isTraceByLotDateHeat() == true) {
            //Modal for both
            this.ncPn = this.ncRecord.ncPn;
            if (this.workOrderSerials.length >= this.ncRecord.ncQtyNc) {
                this.assignSerial();
            } else {
                this.createSerial();
            }
        } else if (this.isTraceBySerial() == false && this.isTraceByLotDateHeat() == false) {
            this.serialMasterList = [];
            this.saveNcDataToDb();
        }
    }

    clickOkOnTraceModal(): void {
        hideModal('#tracebility');
        this.workOrderLotInteg = false;
        if (this.domain.isNcCreateInit()) {
            if ((this.domain.isShopFloorNc() || !this.stateParams.isCreateFromOtherMod)
                && this.partInfo && this.partInfo.traceByLotCode === 'T'
                && !isNullOrEmpty(this.ncRecord.workOrder)
                && !isNullOrEmpty(this.ncRecord.lotCode)) {
                let element = {
                    "serialNumber": null,
                    "lotCode":      this.ncRecord.lotCode,
                    "dateCode":     null,
                    "heatCode":     null,
                    "quantity":     this.ncRecord.ncQtyNc,
                    "transactSn":   0
                };
                this.traceByLotGridData.set([]);
                this.traceByLotGridData.set([...this.traceByLotGridData(), element]);
                this.workOrderLotInteg = true;
                this.assignTracebility();
            } else {
                this.assignTracebility();
            }
        } else if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncLotControlled == "T" && this.domain.getNcData().ncRecord.ncSerials == "T") {
            if (this.isTraceByLotDateHeat() == true && this.isTraceBySerial() == true) {
                this.isTraceabilityUpdating = true;
                this.traceByLotGridCanEdit.set(true);
                this.getSerialCreate();
            } else if (!listNullOrEmpty(this.traceBySerialGridData())) {
                let warningMessage = this.lang().PLEASE_REMOVE_SERIAL_OR_TRACEABILITY_ASSIGNED;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        this.popUpTracebilityModal();
                    }
                });
            } else {
                this.domain.isNcUpdating.set(true);
                this.assignTracebility();
            }
        } else if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncSerials == "T") {
            if (this.isTraceByLotDateHeat() == false && this.isTraceBySerial() == true) {
                this.updateSerial();
            } else if (!listNullOrEmpty(this.traceBySerialGridData())) {
                let warningMessage = this.lang().SERIAL_NUMS_ARE_ASSIGNED;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        this.popUpTracebilityModal();
                    }
                });
            } else {
                this.domain.isNcUpdating.set(true);
                this.assignTracebility();
            }
        } else if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncLotControlled == "T") {
            if (this.isTraceByLotDateHeat() == true && this.isTraceBySerial() == false) {
                this.isTraceabilityUpdating = true;
                this.traceByLotGridCanEdit.set(true);
                this.getSerialCreate();
            } else if (!listNullOrEmpty(this.traceByLotGridData())) {
                let warningMessage;
                if (this.isTraceByNone() == true) {
                    warningMessage = this.lang().PLEASE_REMOVE_SERIAL_OR_TRACEABILITY_ASSIGNED;
                } else {
                    warningMessage = this.lang().CANNOT_SERIALIZE_LOT_CONTROLLED_A + '\n' +
                                    this.lang().CANNOT_SERIALIZE_LOT_CONTROLLED_B + '\n' +
                                    this.lang().CANNOT_SERIALIZE_LOT_CONTROLLED_C + '\n' +
                                    this.lang().CANNOT_SERIALIZE_LOT_CONTROLLED_D;
                }
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        this.popUpTracebilityModal();
                    }
                });
            } else {
                this.domain.isNcUpdating.set(true);
                this.assignTracebility();
            }
        } else {
            this.domain.isNcUpdating.set(true);
            this.assignTracebility();
        }
    }

    setDomainTracebility(): void {
        this.domain.setIsNcSerialized(this.isTraceBySerial());
        this.domain.setIsNcLotControlled(this.isTraceByLotDateHeat());
        this.domain.setIsNcNonTraceble(this.isTraceByNone());
    }

    traceByLotCancel(): void {
        this.workOrderLotInteg = false;
        if (this.partInfo && this.partInfo.isValid) {
            if (this.domain.ncTypeObject().invokeTraceControl == 'M' || this.domain.ncTypeObject().invokeTraceControl == 'P') {
                if (this.partInfo.traceByLotCode == 'T' || this.partInfo.traceByDateCode == 'T' || this.partInfo.traceByHeatCode == 'T') {
                    let failures = [];
                    if (!this.traceByLotGridData() || !this.traceByLotGridData().length) {
                        if (this.partInfo.traceByLotCode == 'T') {
                            failures.push(this.getVariMessage('LOT_CODE'));
                        }
                        if (this.partInfo.traceByDateCode == 'T') {
                            failures.push(this.getVariMessage('DATE_CODE'));
                        }
                        if (this.partInfo.traceByHeatCode == 'T') {
                            failures.push(this.getVariMessage('HEAT_CODE'));
                        }
                    } else {
                        for (let item of this.traceByLotGridData()) {
                            if (this.partInfo.traceByLotCode == 'T') {
                                if (!item.lotCode) {
                                    if (failures.indexOf(this.getVariMessage('LOT_CODE')) == -1) {
                                        failures.push(this.getVariMessage('LOT_CODE'));
                                    }
                                }
                            }
                            if (this.partInfo.traceByDateCode == 'T') {
                                if (!item.dateCode) {
                                    if (failures.indexOf(this.getVariMessage('DATE_CODE')) == -1) {
                                        failures.push(this.getVariMessage('DATE_CODE'));
                                    }
                                }
                            }
                            if (this.partInfo.traceByHeatCode == 'T') {
                                if (!item.heatCode) {
                                    if (failures.indexOf(this.getVariMessage('HEAT_CODE')) == -1) {
                                        failures.push(this.getVariMessage('HEAT_CODE'));
                                    }
                                }
                            }
                        }
                    }
                    if (!listNullOrEmpty(failures)) {
                        let failureString = failures.join(', ');
                        let template;
                        if (this.domain.ncTypeObject().invokeTraceControl == 'P') {
                            template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_PREVENT');
                            this.tipSharedService.messageDialogBoxService.show(template.replace("%1%", failureString), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_WARN');
                            this.tipSharedService.messageDialogBoxService.show(template.replace("%1%", failureString), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.traceByLotOk(true);
                                }
                            });
                        }
                    }
                }
            }
        }
    }

    traceByLotOk(disableValidateLot: boolean = false): void {
        this.workOrderLotInteg = false;
        if (!this.traceByLotGridCanEdit()) {
            hideModal('#traceByLot');
            this.traceByLotGridCanEdit.set(true);
            return;
        }
        let dataGrid = this.traceByLotGrid()?.getGridInstance();
        dataGrid.saveEditData().then(() => {
            if (!disableValidateLot) {
                this.validateTraceByLot().then(success => {
                    if (success) {
                        hideModal('#traceByLot');
                        if (!this.disTraceability()) {
                            this.domain.isNcUpdating.set(true);
                            this.isNcUpdating = true;
                        }
                        this.populateNcSerialMaster(this.traceByLotGridData());
                        this.saveNcDataToDb();
                    }
                });
            } else {
                if (this.miniValidateTraceByLot()) {
                    hideModal('#traceByLot');
                    if (!this.disTraceability()) {
                        this.domain.isNcUpdating.set(true);
                        this.isNcUpdating = true;
                    }
                    this.populateNcSerialMaster(this.traceByLotGridData());
                    this.saveNcDataToDb();
                }
            }
        });
    }

    traceBySerialCancel(): void {
        if (this.partInfo && this.partInfo.isValid) {
            if (this.domain.ncTypeObject().invokeTraceControl == 'M' || this.domain.ncTypeObject().invokeTraceControl == 'P') {
                if (this.partInfo.traceBySerialNumber == 'T') {
                    if (!this.traceBySerialGridData() || !this.traceBySerialGridData().length) {
                        let failureString = this.getVariMessage('SERIAL_NUMBER');
                        let template;
                        if (this.domain.ncTypeObject().invokeTraceControl == 'P') {
                            template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_PREVENT');
                            this.tipSharedService.messageDialogBoxService.show(template.replace("%1%", failureString), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_WARN');
                            this.tipSharedService.messageDialogBoxService.show(template.replace("%1%", failureString), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.traceBySerialOk(true, true);
                                }
                            });
                        }
                    }
                }
            }
        }
        this.traceBySerialGridData.set(this.serialMasterList ? [...this.serialMasterList] : []);
    }

    traceBySerialOk(disableValidateSerial: boolean = false, confirm: boolean = false): void {
        this.serialChange = true;
        this.disableValidateSerial = disableValidateSerial;
        if (this.traceBySerialGridData().length == 0 && !confirm) {
            this.warningMessage = this.lang().NO_SERIAL_NUMBER_WARN;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.traceBySerialOk(false, true)
                }
            });
        } else {
            // validation
            if (!this.disSerial()) {
                this.domain.isNcUpdating.set(true);
                this.isNcUpdating = true;
            }
            if (!disableValidateSerial) {
                this.validateTraceBySerial().then(success => {
                    if (success) {
                        hideModal('#traceBySerial');
                        this.processNextFromSerialModel();
                    }
                });
            } else {
                if (this.traceBySerialGridData().length > this.ncRecord.ncLotQty) {
                    this.tipSharedService.messageDialogBoxService.show(this.lang().SERIAL_NUMS_MUST_LESS_EQUAL_THAN_LOT_QTY, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                            this.warningMessForSerialClickOk();
                        } else {
                            this.warningMessForSerialClickCancel();
                        }
                    });
                    hideModal('#traceBySerial');
                } else {
                    if (this.traceBySerialGridData().length > this.ncRecord.ncQtyNc) {
                        this.ncRecord.ncQtyNc = this.traceBySerialGridData().length;
                        this.setPartExtendedCost();
                    }
                    this.processNextFromSerialModel();
                }
            }
        }
    }

    checkDuplicateSerialsInOtherNC() {
        if(!isNullOrEmpty(this.ncRecord.ncPn) && this.serialMasterList.length != 0 && this.domain.getNcType().notifyPriorSnPnUsage == "T") {
            this.showPartSerialCombModal.set(true);
            this.isDuplicateSerialExistInOtherNC();
        } else {
            this.processToDiscrepancy();
        }

    }

    processToDiscrepancy () {
        if (this.stateParams.fromModule != "CH") {
            let isautoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyPrePop == 'T' && this.ncType.typePrePopup == 84) : false;
            super.navigateToPage('ncdiscrepancy', {'autoDisplayPopup84': isautoDisplayPopup84});
        }
    }

    isDuplicateSerialExistInOtherNC(): void {
        this.ncSerialListGridConfig.set(this.getNcSerialListGridConfigs());
        let serialList = [];
        serialList = this.serialMasterList.map(item => item.serialNumber);
        let params: NcSerialListRequestDTO = {
            "partNumber":   this.ncRecord.ncPn,
            "serialList":   serialList,
            "businessUnit": this.userData.businessUnit
        };
        this.ncIdentificationService.getNcSerialList(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage( data.message ), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.ncSerialListGridData.set(data.serialList);
                    this.ncSerialListGridData.set(this.ncSerialListGridData().filter( row => row.ncnumber != this.ncRecord.ncnumber ));
                    if ( this.ncSerialListGridData().length !== 0) {
                        showModal('#NcSerialList');
                    } else {
                        this.processToDiscrepancy();
                    }
                }
            });
    }

    twoPaneDone(autoAssign?: boolean, confirm?: boolean): void {
        let transactSnBySerial = {};
        let serialByTransactSn = {};
        this.serialChange = true;
        if (!listNullOrEmpty(this.ncSerialMasterList)) {
            for ( let i = 0; i < this.ncSerialMasterList.length; i++ ) {
                serialByTransactSn[this.ncSerialMasterList[i].ncTransactSn] = this.ncSerialMasterList[i].sn;
                transactSnBySerial[this.ncSerialMasterList[i].sn] = this.ncSerialMasterList[i].ncTransactSn;
            }
        }
        if (!listNullOrEmpty(this.ncSerialCreateList)) {
            for ( let k = 0; k < this.ncSerialCreateList.length; k++ ) {
                if ( this.unassignedTemp.includes(serialByTransactSn[this.ncSerialCreateList[k].ncTransactSn])) {
                    this.warningMessage = this.lang().TRACEABILITY_ALLOCATED_TO_SERIAL;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
            }
        }
        if (!autoAssign) { //If autoAssign then we already have updated assigned and unassigned list
            this.assigned = lodash.cloneDeep(this.assignedTemp);
            this.unassigned = lodash.cloneDeep(this.unassignedTemp);
        }
        this.traceBySerialGridData.set([]);
        const newSerials = [];
        for (let i = 0; i < this.assigned.length; i++) {
            let obj = {
                "serialNumber": this.assigned[i],
                "transactSn":   transactSnBySerial[this.assigned[i]]
            };
            newSerials.push(obj);
        }
        this.traceBySerialGridData.set(newSerials);

        if (this.traceBySerialGridData().length == 0 && !confirm) {
            this.warningMessage = this.lang().NO_SERIAL_NUMBER_WARN;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.twoPaneDone(false, true)
                }
            });
            return;
        }

        if (!this.disSerial()) {
            this.domain.isNcUpdating.set(true);
            this.isNcUpdating = true;
        }
        this.processNextFromSerialModel();
    }

    processNextFromSerialModel(): void {
        if (this.traceBySerialGridData().length != 0) {
            this.ncRecord.ncQtyNc = this.traceBySerialGridData().length;
            this.setPartExtendedCost();
        } else {
            this.isTraceBySerial.set(false);
        }
        this.populateNcSerialMaster(this.traceBySerialGridData());
        if (this.isTraceByLotDateHeat()) {
            hideModal('#traceBySerial');
            showModal('#traceByLot');
            this.loadTraceByLotGrid();
        } else {
            this.saveNcDataToDb();
        }
    }

    traceBySerialClick(): void {
        this.isTraceByNone.set(false);
        if (this.isTraceBySerial() == false && this.isTraceByLotDateHeat() == false) {
            this.isTraceByNone.set(!this.isTraceByMandatory());
        }
    }

    traceByLotClick(): void {
        this.isTraceByNone.set(false);
        if (this.isTraceBySerial() == false && this.isTraceByLotDateHeat() == false) {
            this.isTraceByNone.set(!this.isTraceByMandatory());
        }
    }

    noTrace(): void {
        this.isTraceBySerial.set(false);
        this.isTraceByLotDateHeat.set(false);
        if (this.isTraceBySerial() == false && this.isTraceByLotDateHeat() == false && this.isTraceByNone() == false) {
            setTimeout(() => (this.isTraceByNone.set(!this.isTraceByMandatory()), 100));
        }
    }

    addSerialsFromFile(): void {
        this.invalidSerialRange.set(false);
        getSerialsFromFile().then((serials: string[]) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": [],
                    "quantity":              this.ncRecord.ncLotQty,
                    "serialPattern":         this.serialPattern(),
                    "moduleType":            'NC',
                    "businessUnit":          this.userData.businessUnit
                };
                this.ncIdentificationService.validateSerialNumbers(params).subscribe(data => {
                    if (data.message) {
                        this.invalidSerialRange.set(true);
                        this.invalidSerialRangeMessage = this.getVariMessage(data.message);
                        if (data.message == 'SERIAL_IS_TOO_LONG') {
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.errorSerial);
                        } else if (data.message == 'SERIAL_DOES_NOT_MATCH_PATTERN') {
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.errorSerial);
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%2%', data.errorPattern);
                        }
                    } else {
                        this.suppressDuplicateSerials(data.serialNumbers, this.traceBySerialGridData());
                        const newSerials = [...this.traceBySerialGridData()];
                        for (let serial of data.serialNumbers) {
                            newSerials.push({
                                "serialNumber": serial
                            });
                            this.disOkRemoveSerialBtn = false;
                        }
                        this.traceBySerialGridData.set(newSerials);
                        this.numberOfSn.set(this.traceBySerialGridData().length);
                    }
                });
            }
        }, (message) => {
            this.invalidSerialRange.set(true);
            this.invalidSerialRangeMessage = this.getVariMessage(message);
        });
    }

    generateSerialNums(): void {
        let serialsList = this.traceBySerialGridData();
        let params: SerialNumberRangeRequestDTO = {
            "serialPattern":  this.serialPattern(),
            "startingSerial": this.startSerialNum(),
            "endingSerial":   this.endSerialNum(),
            "quantity":       0
        };

        this.ncIdentificationService.getSerialNumberRange(params).subscribe(data => {
            this.invalidSerialRange.set(false);
            this.invalidSerialRangeMessage = '';

            if (data.message) {
                this.invalidSerialRange.set(true);
                switch (data.messageCode) {
                    case 1: {
                        let msg = this.lang().SN_END_MATCH_EXPECTED;
                        this.invalidSerialRangeMessage = msg.replace("%1%", data.messageText);
                        break;
                    }
                    case 2:
                        this.invalidSerialRangeMessage = this.lang().SN_START_MATCH_PATTERN;
                        break;
                    case 3:
                        this.invalidSerialRangeMessage = this.lang().SN_END_MATCH_PATTERN;
                        break;
                    case 5:
                        this.invalidSerialRangeMessage = data.message + " " + data.messageText;
                        break;
                    case 6:
                        this.invalidSerialRangeMessage = this.lang()[data.message] + " " + data.messageText;
                        break;
                    default:
                        this.invalidSerialRangeMessage = this.getVariMessage(data.message);
                }
            } else {
                this.suppressDuplicateSerials(data.serialNumbers, this.traceBySerialGridData());
                let serialNum = '';
                for (let i = 0; i < data.serialNumbers.length; i++) {
                    serialNum = data.serialNumbers[i];
                    let serialNumObj = {
                        "serialNumber": serialNum
                    };
                    serialsList.push(serialNumObj);
                    this.disOkRemoveSerialBtn = false;
                }

                this.traceBySerialGridData.set(serialsList);
                this.numberOfSn.set(this.traceBySerialGridData().length);
            }
        });
    }

    removeSerialNum(): void {
        if (this.traceBySerialGridSelectedData) {
            if (!this.disSerial() && !listNullOrEmpty(this.ncSerialCreateList) && !listNullOrEmpty(this.traceBySerialGridSelectedDataByTransSn)) {
                for ( let k = 0; k < this.ncSerialCreateList.length; k++ ) {
                    if ( this.traceBySerialGridSelectedDataByTransSn.includes(this.ncSerialCreateList[k].ncTransactSn)) {
                        this.warningMessage = this.lang().TRACEABILITY_ALLOCATED_TO_SERIAL;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return;
                    }
                }
            }
            this.traceBySerialGridData.set(this.traceBySerialGridData().filter(element => !this.traceBySerialGridSelectedData.includes(element.serialNumber)));
            this.numberOfSn.set(this.traceBySerialGridData().length);
            this.disOkRemoveSerialBtn = this.numberOfSn() == 0;
            this.traceBySerialGrid()?.getGridInstance().refresh();
        } else {
            this.warningMessage = this.lang().PLEASE_SELECT_THE_SERIAL_NUMBER;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    clearTraceBySerialFields (): void {
        this.serialPattern.set(null);
        this.startSerialNum.set(null);
        this.endSerialNum.set(null);
    }

    validateTraceBySerial(): Promise<boolean> {
        if (this.traceBySerialGridData().length == 0) {
            if (this.domain.ncTypeObject().invokeTraceControl == 'M') {
                let template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_WARN');
                return this.tipSharedService.messageDialogBoxService.show(template.replace("%1%", this.getVariMessage('SERIAL_NUMBER')), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        return true;
                    } else {
                        return false;
                    }
                });
            } else if (this.domain.ncTypeObject().invokeTraceControl == 'P') {
                let template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_PREVENT');
                return this.tipSharedService.messageDialogBoxService.show(template.replace("%1%", this.getVariMessage('SERIAL_NUMBER')), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    return false;
                });
            }
        }
        if (this.traceBySerialGridData().length <= this.ncRecord.ncLotQty) {
            if (this.traceBySerialGridData().length > this.ncRecord.ncQtyNc) {
                this.ncRecord.ncQtyNc = this.traceBySerialGridData().length;
                this.setPartExtendedCost();
            }
            return Promise.resolve(true);
        } else {
            hideModal('#traceBySerial');
            this.tipSharedService.messageDialogBoxService.show(this.lang().SERIAL_NUMS_MUST_LESS_EQUAL_THAN_LOT_QTY, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.warningMessForSerialClickOk();
                } else {
                    this.warningMessForSerialClickCancel();
                }
            });
            return Promise.resolve(false);
        }
    }

    miniValidateTraceByLot(): boolean {
        if (!listNullOrEmpty(this.traceByLotGridData())) {
            let quantity = 0;
            for (let i = 0; i < this.traceByLotGridData().length; i++) {
                let warningMessage = null;
                if (this.traceByLotGridData()[i].quantity == null) {
                    warningMessage = this.lang().QUANTITY_NOT_EMPTY;
                }
                if (warningMessage != null) {
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                            showModal('#traceByLot');
                        }
                    });
                    return false;
                }
                quantity = quantity + this.traceByLotGridData()[i].quantity;
            }
            if (quantity > this.ncRecord.ncQtyNc) {
                hideModal('#traceByLot');
                this.tipSharedService.messageDialogBoxService.show(this.lang().SUM_OF_QTY_MUST_BE_EQUAL_TO_NCQTYNC, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        this.warningMessForLotClickOk();
                    }
                });
                return false;
            }
            return true;
        } else {
            return true;
        }
    }

    validateTraceByLot(): Promise<boolean> {
        let quantity = 0;
        for (let i = 0; i < this.traceByLotGridData().length; i++) {
            let warningMessage = null;
            if (this.traceByLotGridData()[i].quantity == null) {
                warningMessage = this.lang().QUANTITY_NOT_EMPTY;
            }
            if (warningMessage != null) {
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        showModal('#traceByLot');
                    }
                });
                return Promise.resolve(false);
            }
            quantity = quantity + this.traceByLotGridData()[i].quantity;
        }
        if (!listNullOrEmpty(this.traceByLotGridData()) && quantity > this.ncRecord.ncQtyNc) {
            hideModal('#traceByLot');
            this.tipSharedService.messageDialogBoxService.show(this.lang().SUM_OF_QTY_MUST_BE_EQUAL_TO_NCQTYNC, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.warningMessForLotClickOk();
                }
            });
            return Promise.resolve(false);
        }
        if (this.partInfo && this.partInfo.isValid) {
            if (this.domain.ncTypeObject().invokeTraceControl == 'M' || this.domain.ncTypeObject().invokeTraceControl == 'P') {
                if (this.partInfo.traceByLotCode == 'T' || this.partInfo.traceByDateCode == 'T' || this.partInfo.traceByHeatCode == 'T') {
                    let failures = [];
                    if (listNullOrEmpty(this.traceByLotGridData())) {
                        if (this.partInfo.traceByLotCode == 'T') {
                            failures.push(this.getVariMessage('LOT_CODE'));
                        }
                        if (this.partInfo.traceByDateCode == 'T') {
                            failures.push(this.getVariMessage('DATE_CODE'));
                        }
                        if (this.partInfo.traceByHeatCode == 'T') {
                            failures.push(this.getVariMessage('HEAT_CODE'));
                        }
                    } else {
                        for (let item of this.traceByLotGridData()) {
                            if (this.partInfo.traceByLotCode == 'T') {
                                if (!item.lotCode) {
                                    if (failures.indexOf(this.getVariMessage('LOT_CODE')) == -1) {
                                        failures.push(this.getVariMessage('LOT_CODE'));
                                    }
                                }
                            }
                            if (this.partInfo.traceByDateCode == 'T') {
                                if (!item.dateCode) {
                                    if (failures.indexOf(this.getVariMessage('DATE_CODE')) == -1) {
                                        failures.push(this.getVariMessage('DATE_CODE'));
                                    }
                                }
                            }
                            if (this.partInfo.traceByHeatCode == 'T') {
                                if (!item.heatCode) {
                                    if (failures.indexOf(this.getVariMessage('HEAT_CODE')) == -1) {
                                        failures.push(this.getVariMessage('HEAT_CODE'));
                                    }
                                }
                            }
                        }
                    }
                    if (!listNullOrEmpty(failures)) {
                        let failureString = failures.join(', ');
                        if (this.domain.ncTypeObject().invokeTraceControl == 'P') {
                            let template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_PREVENT');
                            this.tipSharedService.messageDialogBoxService.show(template.replace("%1%", failureString), this.enums.MESSAGE_DIALOG_BOX.OK);
                            return Promise.resolve(false);
                        } else {
                            let template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_WARN');
                            return this.tipSharedService.messageDialogBoxService.show(template.replace("%1%", failureString), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                return choice == this.enums.MESSAGE_DIALOG_BOX.YES;
                            });
                        }
                    } else {
                        return Promise.resolve(true);
                    }
                } else {
                    return Promise.resolve(true);
                }
            } else {
                return Promise.resolve(true);
            }
        } else {
            return Promise.resolve(true);
        }
    }

    warningMessForLotClickOk(): void {
        showModal('#traceByLot');
    }

    warningMessForSerialClickCancel(): void {
        showModal('#traceBySerial');
    }

    warningMessForSerialClickOk(): void {
        if (this.traceBySerialGridData().length > this.ncRecord.ncQtyNc) {
            showModal('#traceBySerial');
        } else if (this.traceBySerialGridData().length < this.ncRecord.ncQtyNc) {
            if (this.traceBySerialGridData().length == 0) {
                this.tipSharedService.messageDialogBoxService.show(this.lang().SERIAL_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        this.warningMessForSerialRequiredClickOk();
                    }
                });
            } else {
                this.processNextFromSerialModel();
            }
        }
    }

    warningMessForSerialRequiredClickOk(): void {
        showModal('#traceBySerial');
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutIdentification(): void {
        //let self = this;
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements(this.getIsStatusViewOnly() || this.isFromNcUIConfig());
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params: LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     this.ncType.typeCode,
                "typeRev":      this.ncType.typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.quantityView, uiLayoutObj.standardView, uiLayoutObj.partView, uiLayoutObj.adminDrawerView, uiLayoutObj.popupView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView(), this.quantityView(), this.standardView(), this.partView(), this.NCDrawerView(), this.popupView() ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.quantityView) {
                            this.quantityView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.quantityView, this.quantityView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.standardView) {
                            this.standardView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.standardView, this.standardView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.partView) {
                            this.partView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.partView, this.partView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.NCDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.NCDrawerView(), allSavedElements, allDefaultElements));
                            this.originalNCDrawerView = [];
                            this.NCDrawerView().forEach(drawerRecord => {
                                this.originalNCDrawerView.push(drawerRecord);
                            });
                        }
                        if (uiLayoutObj.popupView) {
                            this.popupView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.popupView, this.popupView(), allSavedElements, allDefaultElements));
                        }
                    }
                }
                this.setEmptyDataSourceIfNullAndDefaultValues();
                let combinedArrayOfAllSection = [ this.criticalView(), this.quantityView(), this.standardView(), this.partView(), this.NCDrawerView(), this.popupView() ];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.disableIconsForViewOnlyUsers(combinedArrayOfAllSection);
                this.setAccess();
                this.enableDisableFields();
                this.applyDataSegmentEditLogic();
                if (!this.isFromNcUIConfig()) {
                    if (this.userData.restrictCustomer) {
                        this.lookUpUIElementById.get('customerNumber').showSearch = false;
                        this.lookUpUIElementById.get('customerName').showSearch = false;
                    } else if (this.ncType.lockCustomerNumber != 'T') {
                        this.lookUpUIElementById.get('customerNumber').isReadOnly = this.isFieldReadOnly('editCustomerWoReverse') || this.readOnlyBasedOnSupplier('customerNumber');
                        if(this.ncType.lockCustomerName != 'T') {
                            this.lookUpUIElementById.get('customerName').isReadOnly = this.lookUpUIElementById.get('customerNumber').isReadOnly;
                        }
                    }
                    if (this.ncType.lockDueDate != 'T') {
                        this.lookUpUIElementById.get('dueDate').isReadOnly = this.isDueDateReadOnly();
                    }
                    this.lookUpUIElementById.get('owner').isReadOnly = this.isFieldReadOnly('editOwnerWoReverse');
                }

                if (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly()) {
                    this.setScreenViewOnly(false);
                }

                if (this.ncRecord && this.ncRecord.ncsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.ncRecord.ncsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else if ( data.isLocked && this.domain.lockedByOther()) {
                                this.setScreenViewOnly(false);
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                this.manageSubscription("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this, this.domain.topicSubscribers(), this.notificationService);
                            }
                        }
                    });
                    super.setHeaderInfo(this.ncRecord);
                }
                if (this.isFromNcUIConfig()) {
                    this.uiConfigSetup(); //Only for NcType maintenance
                    this.refreshDataSource.update(v => v + 1);
                }
                this.loadCustomElementsData();
                this.updateViews();
                if (this.loadCustomDataFromOtherModule) {
                    if (this.stateParams.fromModule == "RI") {
                        this.handleHierarchicalCustomElementFlowOverFromRI();
                    } else if (this.stateParams.ncDataInfo && this.stateParams.ncDataInfo.ncRecordParams && !listNullOrEmpty(this.stateParams.ncDataInfo.ncRecordParams.customElementsData)) {
                        let moduleNameforMemoText = this.stateParams.ncDataInfo.ncRecordParams.fromModuleName ? this.stateParams.ncDataInfo.ncRecordParams.fromModuleName : "NC";
                        this.assignCustomDataToElement(this.stateParams.ncDataInfo.ncRecordParams.customElementsData, false, moduleNameforMemoText, this.loadCustomDataFromOtherModule);
                    }
                    this.loadCustomDataFromOtherModule = false;
                }
                this.showHideQtySection();
                this.domain.allAttachmentBarComponents.set(uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList()));
            });
            this.setSupplierAndSiteCodeReadOnly(true);
        });
    }

    setAccess(): void {
        if (this.isFromNcUIConfig()) {
            this.setIsStatusViewOnly(true);
        } else {
            let userCanEdit = (this.domain.userHasEditAccess() && this.ncRecord && this.ncRecord.ncStatus &&
                                    (this.domain.isNcCreating() || !this.ncData.recordAlreadyLocked) && this.domain.relatedNcTypeAllowsEdit());
            this.canEditWithoutReverse.set(false);
            this.canEditThisStatus.set(false);
            if (userCanEdit) {
                this.canEditThisStatus.set((this.ncRecord.ncStatus == "NEW" || this.ncRecord.ncStatus == "SPR" || this.ncRecord.ncStatus == "WPD"));
                if (!this.canEditThisStatus()) {
                    switch (this.ncRecord.ncStatus) {
                        case "VD":
                            this.canEditWithoutReverse.set(false);
                            break;
                        case "CLS":
                            this.canEditWithoutReverse.set((this.ncPwAdmin.alwEditWoRevCls == 'T') ? true : false);
                            break;
                        default:
                            this.canEditWithoutReverse.set((this.ncPwAdmin.alwEditWoRev == 'T') ? true : false);
                    }
                }
            }
            this.canEditThisStatus.set(userCanEdit && (this.ncRecord.ncStatus == "NEW" || this.ncRecord.ncStatus == "SPR" || this.ncRecord.ncStatus == "WPD"));
            if (!userCanEdit || (!this.canEditThisStatus() && !this.canEditWithoutReverse()) || (this.domain.isNCOnHold()) || this.domain.readOnlyForSupplierRestrictedUser()) {
                this.setScreenViewOnly(this.canEditThisStatus());
            }
        }
    }

    /** Set element state based on NC type */
    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string, editWoRevValue?: string): void {
        if (readOnlyValue == 'T' || (this.getIsStatusViewOnly() && !(element == "customerNcnumber" || element == "ncSummary"))) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
            if(this.lookUpUIElementById.get(element).attachmentSettings){
                this.lookUpUIElementById.get(element).attachmentSettings.isViewOnly = true;
            }
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = !(this.canEditThisStatus() || (editWoRevValue && editWoRevValue == 'T')) || this.readOnlyBasedOnSupplier(element);
            if(this.lookUpUIElementById.get(element).attachmentSettings){
                this.lookUpUIElementById.get(element).attachmentSettings.isViewOnly = !(this.canEditThisStatus() || (editWoRevValue && editWoRevValue == 'T')) || this.readOnlyBasedOnSupplier(element);
            }
        }

        this.lookUpUIElementById.get(element).validationType = validateValue;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.userHasViewAccessNcType();

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D' && !(element == "fracasIdentifier" && this.ncPwAdmin.allowFracasReporting != 'T')) {
            let alreadyHidden = false;
            for (let i = 0; i < this.NCDrawerView().length; i++) {
                let hiddenElement = this.NCDrawerView()[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById.get(element).isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = uiLayoutUtils.getClonedElementWithoutComponents(this.lookUpUIElementById.get(element));
                this.lookUpUIElementById.delete(element)
                elmentToMove.isVisible = true;
                elmentToMove.isValidationIconDisabled = true;
                this.criticalView.update(arr => arr.filter((el) => {
                    return el.id != element;
                }));
                this.quantityView.update(arr => arr.filter((el) => {
                    return el.id != element;
                }));
                this.standardView.update(arr => arr.filter((el) => {
                    return el.id != element;
                }));
                this.partView.update(arr => arr.filter((el) => {
                    return el.id != element;
                }));
                this.popupView.update(arr => arr.filter((el) =>{
                    return el.id != element;
                }));
                this.NCDrawerView.set([...this.NCDrawerView(), elmentToMove]);
                this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
            }
        }
    }

    readOnlyBasedOnSupplier(element: TipQaUiElementId): boolean {
        if (!this.domain.supplierRestrictionObj.supplierRestricted) {
            return false;
        }
        let supplierFieldId = [ "ncSupplier" ];
        let disableWhenSupRestricted = [ "siteCode", "customerNumber", "customerName" ];
        if ((supplierFieldId.includes(element as string) && !this.domain.supplierRestrictionObj.hasMultipleSupplier || this.domain.readOnlyForSupplierRestrictedUser())
            || disableWhenSupRestricted.includes(element as string) ) {
            return true;
        }
        return false;
    }

    enableDisableFields(): void {
        let allStatusList = [ "WA", "WCL", "WCA", "WD", "WPD", "SPR", "CLS" ];
        this.setElementState("binLocationCode", "F", this.ncType.binLocationValidate, "F");
        this.setElementState("customerNcnumber", "F", this.ncType.custNcNumberValidate, this.ncType.forceCustNcNum, this.checkEditableAccess("T", [ "WA", "WCL", "WCA", "WD", "WPD", "SPR", "CLS" ]));
        this.setElementState("customerNumber", this.userData.restrictCustomer ? "T" : this.ncType.lockCustomerNumber, this.ncType.customerNumberValidate, "F", this.checkEditableAccess(this.ncType.editCustomerWoReverse, allStatusList));
        this.setElementState("customerName", this.userData.restrictCustomer ? "T" : this.ncType.lockCustomerName, this.ncType.customerNameValidate, "F", this.checkEditableAccess(this.ncType.editCustomerWoReverse, allStatusList));
        this.setElementState("dueDate", this.ncType.lockDueDate, "O", "F", this.checkEditableAccess(this.ncType.editDateDueWoReverse, allStatusList));
        this.setElementState("dmDocRev", "T", "O", "F");
        this.setElementState("fracasIdentifier", "F", this.ncPwAdmin.allowFracasReporting == 'T' ? this.ncType.validateFracasIdentifier : "D", "F", !this.isFromNcUIConfig() ? "T" : "F");
        this.setElementState("manufacturer", this.ncType.lockMfgFld, this.ncType.mfgValidate, "F");
        this.setElementState("mfgPartNumber", "F", this.ncType.manPartNumValidate, "F");
        this.setElementState("mslLevel", "T", this.ncType.mslLevelValidate, "F");
        this.setElementState("ncBuyer", this.ncType.lockBuyerFld, this.ncType.buyerValidate, "F");
        this.setElementState("ncContract", this.ncType.lockContractFld, this.ncType.contractValidate, "F");
        this.setElementState("ncDateCreat", this.ncType.lockDateCreFld, "O", "F");
        this.setElementState("ncDocumentPriority", this.ncPwAdmin.allowMaintainPriority == "T" ? 'F' : 'T', "O", "F", this.checkEditableAccess(this.ncType.editNcPriorityWoReverse, allStatusList));
        this.setElementState("ncDrawNum", "F", this.ncType.drawingNumValidate, this.ncType.forceDrawingNum, "F");
        this.setElementState("ncDrawRev", "F", this.ncType.drawingRevValidate, this.ncType.forceDrawingRev, "F");
        this.setElementState("ncEndItemSn", this.ncType.lockNcEndItemSn, this.ncType.enditemSnValidate, this.ncType.forceEndItemSn);
        this.setElementState("ncFactoryCode", "F", this.ncType.factryCdValidate, "F", this.checkEditableAccess(this.ncType.editFactoryWoReverse, allStatusList));
        this.setElementState("ncLocation", this.ncType.lockLocationFld, this.ncType.locationValidate, "F", this.checkEditableAccess(this.ncType.editLocationCodeWoReverse, allStatusList));
        this.setElementState("ncLotQty", "F", "O", 'T');
        this.setElementState("ncPartCriticality", this.ncType.lockPartCriticality, this.ncType.partCriticalityValidate, "F");
        this.setElementState("ncPriority", this.ncType.lockPriorityFld, this.ncType.priorityValidate, "F", this.checkEditableAccess(this.ncType.editNcPriorityWoReverse, []));
        this.setElementState("ncProgramcode", this.ncType.lockProgramFld, this.ncType.programValidate, "F", this.checkEditableAccess(this.ncType.editProgramCodeWoReverse, allStatusList));
        this.setElementState("ncProject", this.ncType.lockProjectFld, this.ncType.projectValidate, "F");
        this.setElementState("ncQtyInsp", "F", "O", this.ncType.forceInspectQty);
        this.setElementState("ncQtyNc", this.ncType.activateDispositionManager, "O", this.ncType.activateDispositionManager == 'T' ? 'F' : 'T');
        this.setElementState("ncRecNum", "F", this.ncType.rNmbrValidate, "F");
        this.setElementState("ncReferenceDoc", "F", this.ncType.refDocValidate, this.ncType.forceReferenceDoc);
        this.setElementState("ncSummary", "F", "O", this.ncType.forceNcSummary, this.checkEditableAccess("T", [ "WA", "WCL", "WCA", "WD", "WPD", "SPR", "CLS" ]));
        this.setElementState("ncSupplier", this.ncType.lockSupplierFld, this.ncType.snValidate, "F", this.checkEditableAccess(this.ncType.editSupplierWoReverse, allStatusList));
        this.setElementState("ncSupPn", "F", this.ncType.supplierPartValidate, "F");
        this.setElementState("operationCode", this.ncType.lockOperFld, this.ncType.operValidate, "F");
        this.setElementState("partFamily", this.ncType.lockPartFam, this.ncType.partFamilyValidate, "F");
        this.setElementState("planner", this.ncType.lockPlannerFld, this.ncType.plannerValidate, "F");
        this.setElementState("processCode", this.ncType.lockProcessFld, this.ncType.processValidate, "F", this.checkEditableAccess(this.ncType.editProcessCodeWoReverse, allStatusList));
        this.setElementState("productGroup", this.ncType.lockProdGroup, this.ncType.productGroupValidate, "F");
        this.setElementState("productSubgroup", this.ncType.lockProdSubgroup, this.ncType.productSubGroupValidate, "F");
        this.setElementState("salesOrderLineNumber", "F", this.ncType.salesOrdLineNumValidate, this.ncType.forceSalesOrderLineNum);
        this.setElementState("salesOrderNumber", "F", this.ncType.salesOrdNumValidate, this.ncType.forceSalesOrderNum);
        this.setElementState("stepOrder", this.ncType.lockStepOrder, this.ncType.stepOrderValidate, this.ncType.requireStepOrder);
        this.setElementState("stepOrderSub", this.ncType.lockSubstepOrder, this.ncType.stepOrderSubValidate, this.ncType.requireStepOrderSub);
        this.setElementState("unitOfMeasure", "T", this.ncType.unitOfMeasureValidate, "F");
        this.setElementState("workCenter", this.ncType.lockWorkCntrFld, this.ncType.wcValidate, "F");
        this.setElementState("workSupervisor", this.ncType.lockWorkSupervisorFld, this.ncType.workSupervisorValidate, "F");
        if (!listNullOrEmpty(this.associatedReceiversGridData()) || (this.ncRecord.ncRecNum && !this.domain.isNcCreating())) {
            this.lookUpUIElementById.get("ncRecNum").isReadOnly = true;
        }
        this.lookUpUIElementById.get("ncRecNum").isAddButtonEnable = this.ncType.allowMultipleReceivers == "T" && !this.domain.isNcCreating() ? true : false;
        if (this.lookUpUIElementById.get("ncRecNum").isAddButtonEnable) {
            this.lookUpUIElementById.get("ncRecNum").isAssociatedAddDeleteEnable = true;
            if (!this.ncRecord || (this.ncRecord && (
                (this.ncType.moveCcaToCls == "T" && this.ncRecord.ncStatus == "WCA") ||
                this.ncRecord.ncStatus == "CLS" || this.ncRecord.ncStatus == "WCL" || this.ncRecord.ncStatus == "WA"))) {
                this.lookUpUIElementById.get("ncRecNum").isAssociatedAddDeleteEnable = false;
            }
        }

        //TODO - Remove this in future once we support all modules not just parent NC
        if (this.ncRecord && this.ncRecord.modLinkFrom != 'NC') {
            this.lookUpUIElementById.get("modLinkSn").externalLinkEvent = null;
        }

        // let canViewCost = this.userData.showPartCost == "T" || this.isFromNcUIConfig ? this.ncType.pnValidate : "D";
        this.setElementState("ncPnCost", "T", this.userData.showPartCost == "T" ? "O" : "D", "F");
        this.setElementState("partExtendedCost", "T", this.userData.showPartCost == "T" ? "O" : "D", "F");
        // workOrder has extra setting for the Modal Popup of multiple Associated WO
        this.setElementState("workOrder", "F", this.ncType.woValidate, "F");
        if (!listNullOrEmpty(this.associatedWoListGridData()) || this.ncRecord.modLinkFrom == "IP") {
            this.lookUpUIElementById.get("workOrder").isReadOnly = true;
        }
        this.lookUpUIElementById.get("workOrder").isAddButtonEnable = this.ncType.allowMultipleWorkOrders == 'T' && !this.domain.isNcCreating() ? true : false;
        if (this.lookUpUIElementById.get("workOrder").isAddButtonEnable) {
            this.lookUpUIElementById.get("workOrder").isAssociatedAddDeleteEnable = true;
            if (!this.ncRecord || (this.ncRecord && this.ncRecord.ncStatus != 'NEW')) {
                this.lookUpUIElementById.get("workOrder").isAssociatedAddDeleteEnable = false;
            }
        }
        //  Per discussion w/Jim on clarifying the requirements for Site Code:
        //  SiteCode "D" controls hiding the field, SiteCode Lock controls locking it, but Supplier Validate
        //  controls N,L,V,O if <businessUnit>.activateSupplierBySiteCode == 'T'.
        //  Otherwise if <businessUnit>.activateSupplierBySiteCode == 'F' then
        //  siteCode validate is "O" (because it's not D)
        let siteValidate = (this.ncType.siteCodeValidate == 'D' || this.userData.businessUnitObj.activateSupplierBySiteCode == 'F') ? this.ncType.siteCodeValidate : this.ncType.snValidate;
        this.setElementState("siteCode", this.ncType.lockSiteCode, siteValidate, "F", this.checkEditableAccess(this.ncType.editSupplierWoReverse, allStatusList));

        // FailChain related fields use the same Validate rule
        this.setElementState("ncFailChain", "F", this.ncType.failureChainValidate, "F");
        this.setElementState("ncFailChainLvl", "F", this.ncType.failureChainValidate, "F");

        this.setElementState("ncPo", this.ncType.lockPoFld, this.ncType.poNumberValidate, "F");
        this.setElementState("releaseNum", this.ncType.lockNcReleaseNum, this.ncType.poNumberValidate, "F");
        this.setElementState("ncLn", this.ncType.lockPoLineFld, this.ncType.poNumberValidate, "F");

        // Owner related fields
        this.setElementState("owner", this.ncType.ownerValidate, this.ncType.ownerValidate, "F", this.checkEditableAccess(this.ncType.editOwnerWoReverse, allStatusList));

        // Part number related fields use the same Validate rule, only ncPn can be edited
        this.setElementState("ncPn", this.ncType.lockPnFldGen, this.ncType.pnValidate, "F");
        this.setElementState("ncPnDesc", "T", this.ncType.pnValidate, "F");
        this.setElementState("ncPnRev", this.ncType.lockPnRevFldGen, "O", this.ncType.forcePartRevision);
        this.setElementState("ncModelNumber", "T", this.ncType.pnValidate, "F");

        this.setElementState("ncCommodity", this.ncType.lockCommodity, this.ncType.commodityValidate, "F");
        this.setElementState("ncModelNumber", "F", this.ncType.endusePartModelValidate, "F");

        // Tool related fields use the same Validate rule
        this.setElementState("ncToolNum", this.ncType.lockGageCode, this.ncType.activateGtFieldSection == 'T' ? this.ncType.gageValidate : 'D', "F");
        this.setElementState("ncToolDesc", "T", this.ncType.activateGtFieldSection == 'T' ? 'O' : 'D', "F");
        this.setElementState("gtCommRefNum", this.ncRecord?.modLinkFrom == 'GT' ? "T" : "F", this.ncType.activateGtFieldSection == 'T' ? this.ncType.gtCommRefValidate : 'D', "F");

        this.setElementState("lotNumber", "F", "O", "F");

        this.disableNcQtyFld();

        //enable disable custom data elements based on isLocked param
        if (this.lookUpUIElementById) {
            for (var value of this.lookUpUIElementById.values()) {
                if (value && value.isCustomElement) {
                    if (value.isLocked == true) {
                        value.isReadOnly = true;
                        if (value.attachmentSettings) {
                            value.attachmentSettings.isViewOnly = true;
                        }
                    }
                }
            }
        }

        if (this.canEditThisStatus()) {
            this.lookUpUIElementById.get('ncLotQty').isReadOnly = false;
            this.doLockedLotQty();
        }
        this.lookUpUIElementById.get('ncLotQty').isLocked = this.ncType.lockNcLotQty == 'T';
        // Trigger UI refresh for OnPush change detection
        this.refreshDataSource.update(v => v + 1);
    }

    /**
     * Applies the "Edit without Reversing" logic to data segments based on:
     * - NC status
     * - Element's canEditWithoutReversing toggle
     * - Module-level permissions
     *
     * IMPORTANT: This provides GRANULAR per-element control only when the global
     * permission (alwEditWoRev/alwEditWoRevCls) allows editing. If the global
     * permission is off, the screen is already locked by setScreenViewOnly() and
     * we should not override that security measure.
     */
    applyDataSegmentEditLogic(): void {
        // Skip if in UI Config mode - all fields should be editable for configuration
        if (this.isFromNcUIConfig()) {
            return;
        }

        if (this.domain.isNcCreating() && (!this.ncRecord?.ncsn || this.ncRecord.ncsn === 0)) {
            return;
        }

        if (!this.canEditWithoutReverse() && !this.canEditThisStatus()) {
            // Let the global lock remain in place for ALL elements
            return;
        }

        // Identification tab allowed statuses: NEW, SPR, WPD
        const allowedStatuses = ['NEW', 'SPR', 'WPD'];

        // Apply granular edit logic to data segments only when global permission allows
        const allViews = [
            this.criticalView(),
            this.quantityView(),
            this.standardView(),
            this.partView(),
            this.NCDrawerView(),
            this.popupView()
        ];

        allViews.forEach(view => {
            if (view) {
                view.forEach(element => {
                    // Only apply to custom elements (data segments)
                    if (element.isCustomElement) {
                        element.isReadOnly = this.isSegmentReadOnly(element, allowedStatuses);
                        if (element.attachmentSettings) {
                            element.attachmentSettings = { ...element.attachmentSettings, isViewOnly: element.isReadOnly };
                        }
                    }
                });
            }
        });
    }

    checkEditableAccess(editAccess: string, statusList: string[]): string {
        let access = "F";
        if (editAccess == "T" && this.canEditWithoutReverse() && this.ncRecord && statusList.includes(this.ncRecord.ncStatus)) {
            access = "T";
        }
        return access;
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateNcType(): void {
        this.updateCustomElementValidations();
        uiLayoutUtils.setValidationTypeOffForAdminDrawerElements(this.NCDrawerView(), this.lookUpUIElementById);
        this.ncType.binLocationValidate = this.lookUpUIElementById.get("binLocationCode").validationType;
        this.ncType.custNcNumberValidate = this.lookUpUIElementById.get("customerNcnumber").validationType;
        this.ncType.forceCustNcNum = this.lookUpUIElementById.get("customerNcnumber").forceRequired ? "T" : "F";
        this.ncType.customerNumberValidate = this.lookUpUIElementById.get("customerNumber").validationType;
        this.ncType.lockCustomerNumber = this.lookUpUIElementById.get("customerNumber").isLocked ? "T" : "F";
        this.ncType.customerNameValidate = this.lookUpUIElementById.get("customerName").validationType;
        this.ncType.lockCustomerName = this.lookUpUIElementById.get("customerName").isLocked ? "T" : "F";
        this.ncType.lockDueDate = this.lookUpUIElementById.get("dueDate").isLocked ? "T" : "F";
        this.ncType.validateFracasIdentifier = this.lookUpUIElementById.get("fracasIdentifier").validationType;
        this.ncType.gtCommRefValidate = this.lookUpUIElementById.get("gtCommRefNum").validationType;
        this.ncType.mfgValidate = this.lookUpUIElementById.get("manufacturer").validationType;
        this.ncType.lockMfgFld = this.lookUpUIElementById.get("manufacturer").isLocked ? "T" : "F";
        this.ncType.manPartNumValidate = this.lookUpUIElementById.get("mfgPartNumber").validationType;
        this.ncType.mslLevelValidate = this.lookUpUIElementById.get("mslLevel").validationType;
        this.ncType.buyerValidate = this.lookUpUIElementById.get("ncBuyer").validationType;
        this.ncType.lockBuyerFld = this.lookUpUIElementById.get("ncBuyer").isLocked ? "T" : "F";
        this.ncType.lockCommodity = this.lookUpUIElementById.get("ncCommodity").isLocked ? "T" : "F";
        this.ncType.commodityValidate = this.lookUpUIElementById.get("ncCommodity").validationType;
        this.ncType.contractValidate = this.lookUpUIElementById.get("ncContract").validationType;
        this.ncType.lockContractFld = this.lookUpUIElementById.get("ncContract").isLocked ? "T" : "F";
        this.ncType.lockDateCreFld = this.lookUpUIElementById.get("ncDateCreat").isLocked ? "T" : "F";
        this.ncType.drawingNumValidate = this.lookUpUIElementById.get("ncDrawNum").validationType;
        this.ncType.forceDrawingNum = this.lookUpUIElementById.get("ncDrawNum").forceRequired ? "T" : "F";
        this.ncType.drawingRevValidate = this.lookUpUIElementById.get("ncDrawRev").validationType;
        this.ncType.forceDrawingRev = this.lookUpUIElementById.get("ncDrawRev").forceRequired ? "T" : "F";
        this.ncType.lockNcEndItemSn = this.lookUpUIElementById.get("ncEndItemSn").isLocked ? "T" : "F";
        this.ncType.enditemSnValidate = this.lookUpUIElementById.get("ncEndItemSn").validationType;
        this.ncType.forceEndItemSn = this.lookUpUIElementById.get("ncEndItemSn").forceRequired ? "T" : "F";
        this.ncType.factryCdValidate = this.lookUpUIElementById.get("ncFactoryCode").validationType;
        this.ncType.locationValidate = this.lookUpUIElementById.get("ncLocation").validationType;
        this.ncType.lockLocationFld = this.lookUpUIElementById.get("ncLocation").isLocked ? "T" : "F";
        this.ncType.lockNcLotQty = this.lookUpUIElementById.get("ncLotQty").isLocked ? "T" : "F";
        this.ncType.endusePartModelValidate = this.lookUpUIElementById.get("ncModelNumber").validationType;
        this.ncType.partCriticalityValidate = this.lookUpUIElementById.get("ncPartCriticality").validationType;
        this.ncType.lockPartCriticality = this.lookUpUIElementById.get("ncPartCriticality").isLocked ? "T" : "F";
        this.ncType.priorityValidate = this.lookUpUIElementById.get("ncPriority").validationType;
        this.ncType.lockPriorityFld = this.lookUpUIElementById.get("ncPriority").isLocked ? "T" : "F";
        this.ncType.programValidate = this.lookUpUIElementById.get("ncProgramcode").validationType;
        this.ncType.lockProgramFld = this.lookUpUIElementById.get("ncProgramcode").isLocked ? "T" : "F";
        this.ncType.projectValidate = this.lookUpUIElementById.get("ncProject").validationType;
        this.ncType.lockProjectFld = this.lookUpUIElementById.get("ncProject").isLocked ? "T" : "F";
        this.ncType.forceInspectQty = this.lookUpUIElementById.get("ncQtyInsp").forceRequired ? "T" : "F";
        this.ncType.rNmbrValidate = this.lookUpUIElementById.get("ncRecNum").validationType;
        this.ncType.refDocValidate = this.lookUpUIElementById.get("ncReferenceDoc").validationType;
        this.ncType.forceReferenceDoc = this.lookUpUIElementById.get("ncReferenceDoc").forceRequired ? "T" : "F";
        this.ncType.forceNcSummary = this.lookUpUIElementById.get("ncSummary").forceRequired ? "T" : "F";
        this.ncType.snValidate = this.lookUpUIElementById.get("ncSupplier").validationType;
        this.ncType.lockSupplierFld = this.lookUpUIElementById.get("ncSupplier").isLocked ? "T" : "F";
        this.ncType.supplierPartValidate = this.lookUpUIElementById.get("ncSupPn").validationType;
        this.ncType.lockOperFld = this.lookUpUIElementById.get("operationCode").isLocked ? "T" : "F";
        this.ncType.operValidate = this.lookUpUIElementById.get("operationCode").validationType;
        this.ncType.partFamilyValidate = this.lookUpUIElementById.get("partFamily").validationType;
        this.ncType.lockPartFam = this.lookUpUIElementById.get("partFamily").isLocked ? "T" : "F";
        this.ncType.plannerValidate = this.lookUpUIElementById.get("planner").validationType;
        this.ncType.lockPlannerFld = this.lookUpUIElementById.get("planner").isLocked ? "T" : "F";
        this.ncType.processValidate = this.lookUpUIElementById.get("processCode").validationType;
        this.ncType.lockProcessFld = this.lookUpUIElementById.get("processCode").isLocked ? "T" : "F";
        this.ncType.lockProdGroup = this.lookUpUIElementById.get("productGroup").isLocked ? "T" : "F";
        this.ncType.productGroupValidate = this.lookUpUIElementById.get("productGroup").validationType;
        this.ncType.lockProdSubgroup = this.lookUpUIElementById.get("productSubgroup").isLocked ? "T" : "F";
        this.ncType.productSubGroupValidate = this.lookUpUIElementById.get("productSubgroup").validationType;
        this.ncType.salesOrdLineNumValidate = this.lookUpUIElementById.get("salesOrderLineNumber").validationType;
        this.ncType.forceSalesOrderLineNum = this.lookUpUIElementById.get("salesOrderLineNumber").forceRequired ? "T" : "F";
        this.ncType.salesOrdNumValidate = this.lookUpUIElementById.get("salesOrderNumber").validationType;
        this.ncType.forceSalesOrderNum = this.lookUpUIElementById.get("salesOrderNumber").forceRequired ? "T" : "F";
        this.ncType.lockStepOrder = this.lookUpUIElementById.get("stepOrder").isLocked ? "T" : "F";
        this.ncType.stepOrderValidate = this.lookUpUIElementById.get("stepOrder").validationType;
        this.ncType.requireStepOrder = this.lookUpUIElementById.get("stepOrder").forceRequired ? "T" : "F";
        this.ncType.lockSubstepOrder = this.lookUpUIElementById.get("stepOrderSub").isLocked ? "T" : "F";
        this.ncType.stepOrderSubValidate = this.lookUpUIElementById.get("stepOrderSub").validationType;
        this.ncType.requireStepOrderSub = this.lookUpUIElementById.get("stepOrderSub").forceRequired ? "T" : "F";
        this.ncType.unitOfMeasureValidate = this.lookUpUIElementById.get("unitOfMeasure").validationType;
        this.ncType.wcValidate = this.lookUpUIElementById.get("workCenter").validationType;
        this.ncType.lockWorkCntrFld = this.lookUpUIElementById.get("workCenter").isLocked ? "T" : "F";
        this.ncType.workSupervisorValidate = this.lookUpUIElementById.get("workSupervisor").validationType;
        this.ncType.lockWorkSupervisorFld = this.lookUpUIElementById.get("workSupervisor").isLocked ? "T" : "F";
        this.ncType.woValidate = this.lookUpUIElementById.get("workOrder").validationType;
        this.ncType.lockSiteCode = this.lookUpUIElementById.get("siteCode").isLocked ? "T" : "F";
        this.ncType.siteCodeValidate = this.lookUpUIElementById.get("siteCode").validationType;
        this.ncType.failureChainValidate = this.lookUpUIElementById.get("ncFailChain").validationType;
        this.ncType.poNumberValidate = this.lookUpUIElementById.get("ncPo").validationType;
        this.ncType.ownerValidate = this.lookUpUIElementById.get("owner").validationType;
        this.ncType.lockPoFld = this.lookUpUIElementById.get("ncPo").isLocked ? "T" : "F";
        this.ncType.lockPoLineFld = this.lookUpUIElementById.get("ncLn").isLocked ? "T" : "F";
        this.ncType.pnValidate = this.lookUpUIElementById.get("ncPn").validationType;
        this.ncType.lockPnFldGen = this.lookUpUIElementById.get("ncPn").isLocked ? "T" : "F";
        this.ncType.lockPnRevFldGen = this.lookUpUIElementById.get("ncPnRev").isLocked ? "T" : "F";
        this.ncType.forcePartRevision = this.lookUpUIElementById.get("ncPnRev").forceRequired ? "T" : "F";
        this.ncType.gageValidate = this.lookUpUIElementById.get("ncToolNum").validationType;
        this.ncType.lockGageCode = this.lookUpUIElementById.get("ncToolNum").isLocked ? "T" : "F";
        this.ncType.lockNcReleaseNum = this.lookUpUIElementById.get("releaseNum").isLocked ? "T" : "F";
        this.ncTypeSetupDomain.createNewDisable = true;
        this.ncTypeSetupDomain.deleteDisable = true;
        this.ncTypeSetupDomain.saveDataDisable = false;
        if (this.ncType.poNumberValidate === 'V') {
            this.lookUpUIElementById.get("ncPo").isRequired = true;
            this.lookUpUIElementById.get("ncLn").isRequired = true;
            this.lookUpUIElementById.get("releaseNum").isRequired = true;
        } else {
            this.lookUpUIElementById.get("ncPo").isRequired = false;
            this.lookUpUIElementById.get("ncLn").isRequired = false;
            this.lookUpUIElementById.get("releaseNum").isRequired = false;
        }
        uiLayoutUtils.setValidationIconDisableForAdminDrawerAndEnableForOtherViews(this.NCDrawerView(), [this.criticalView(), this.quantityView(), this.standardView(), this.partView(), this.popupView()]);
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup(): void {
        let combinedArrayOfAllSection = [ this.criticalView(), this.quantityView(), this.standardView(), this.partView(), this.NCDrawerView(), this.popupView() ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent(): void {
        let combinedArrayOfAllSection = [ this.criticalView(), this.quantityView(), this.standardView(), this.partView(), this.NCDrawerView(), this.popupView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateNcType.bind(this));
    }

    setEmptyDataSourceIfNullAndDefaultValues(): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.NCDrawerView());
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView());
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.partView());
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.standardView());
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.quantityView());
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.popupView());
    }

    dataModified(): void {
        if (this.ncRecord.ncsn && !this.dataLoading()) {
            this.domain.isNcUpdating.set(true);
            if (this.ncRecord && !this.ncRecord.ncWhoResp) {
                this.ncRecord.ncWhoResp = this.userData.loginId;
            }
            this.lockNcRecord(this.ncRecord.ncsn);
        }
        setTimeout( () => {
            if (this.ncRecord.ncLotQty && Number(this.ncRecord.ncLotQty) == 1) {
                this.ncRecord.ncQtyNc =  Number(this.ncRecord.ncLotQty);
            } else if (this.ncRecord.ncRecNum && this.ncRecord.ncRecNum == "1") {
                this.ncRecord.ncQtyNc = parseInt(this.ncRecord.ncRecNum);
            }
            this.setPartExtendedCost();
            this.refreshDataSource.update(v => v + 1);
        }, 0);
        this.refreshDataSource.update(v => v + 1);
    }

    receiverModified(): void {
        this.loadPartNumberDetails(this.ncRecord.ncPn);
        this.doLockedLotQty();

        this.dataModified();
    }

    doLockedLotQty(){
        if((!isNullOrEmpty(this.ncRecord.ncRecNum)  || !isNullOrEmpty(this.ncRecord.workOrder)) && this.ncType.lockNcLotQty == 'T'){
            this.lookUpUIElementById.get('ncLotQty').isReadOnly = true;

        } else if (isNullOrEmpty(this.ncRecord.ncRecNum) && isNullOrEmpty(this.ncRecord.workOrder)) {
            this.lookUpUIElementById.get('ncLotQty').isReadOnly = false;
        }
    }

    workOrderModified(): void {
        this.doLockedLotQty();
        if(this.oldWorkOrder && this.oldWorkOrder === this.ncRecord.workOrder){
            return ;
        }
        if (!this.dataLoading() && !this.getIsStatusViewOnly()) {
            if (this.ncRecord.workOrder && this.ncRecord.modLinkFrom != "IP") {
                let params: WorkOrderRequestDTO = {
                    "workOrder":    this.ncRecord.workOrder,
                    "businessUnit": this.userData.businessUnit
                };
                this.ncIdentificationService.getWorkOrder(params).subscribe(data => {
                    if (data.message) {
                        //Do not display message otherwise it will bother the user while typing the workorder manually
                        // this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        // angular.element('#warningMessNcIdent').modal('show');
                    } else if (data.workOrder) {
                        let workOrder = data.workOrder;
                        this.workOrder = workOrder;
                        if (listNullOrEmpty(this.associatedWoListGridData())) {
                            this.ncRecord.ncLotQty = null;
                        }

                        this.stepQty = workOrder.orderQty;
                        if (this.ncRecord.stepOrder) {
                            this.getRouting().then(() => {
                                this.checkNcQuantity();
                            });
                        } else {
                            this.checkNcQuantity();
                        }
                        this.dataLoading.set(true);
                        this.populateWorkOrderFields(workOrder);
                        this.setNcPn(workOrder.partNumber);
                        this.dmWhereUsedDataChanged.set(true);
                        setTimeout(() => {
                            this.dataLoading.set(false);
                            this.dataModified();
                        }, 600);
                        this.loadPartNumberDetails(workOrder.partNumber);
                        this.ncIdentificationService.changeWorkOrderStatusToWIPIfRel(params).subscribe(response => {
                            if (!response.message) {
                                if (this.workOrder.workOrderStatus == 'REL') {
                                    this.workOrder.workOrderStatus = 'WIP';
                                }
                            }
                        });
                    }
                });
            }
        }
    }

    populateWorkOrderFields(woData: GWorkOrders): void {
        this.oldWorkOrder = woData.workOrder;
        this.ncRecord.workOrder = woData.workOrder;
        this.setNcPn(woData.partNumber);
        this.ncRecord.ncProject = woData.project;
        this.ncRecord.ncPnRev = woData.partRevision;
        this.ncRecord.planner = woData.planner;
        this.ncRecord.productGroup = woData.productGroup;
        this.ncRecord.productSubgroup = woData.productSubgroup;
        this.ncRecord.fracasIdentifier = woData.fracasIdentifier;
        this.ncRecord.warehouse = woData.warehouse;
        this.ncRecord.ncFactoryCode = woData.factoryCode;
        this.ncRecord.ncContract = woData.contract;
        this.ncRecord.ncPnCost = woData.partStdCost;
        this.ncRecord.lotCode = woData.lotCode;
        this.ncRecord.dueDate = (woData.schCompleteDate ? frmtDateToDate(woData.schCompleteDate) : null);
        this.locationFactoryWorkCenterChanged();
        // Re-evaluate supplier/site code lock state after WO populates — if PO was previously
        // cleared before WO entry, this ensures the fields are no longer locked from the old PO.
        this.setSupplierAndSiteCodeReadOnly();
    }

    // Bug 2707500: Fetch the Work Order and use its Part Standard Cost as the NC cost, mirroring
    // the server's WO-first default (NonconformanceService.createNonconformance). Overrides the
    // Item Master value regardless of which async load finishes first. If the WO has no cost, the
    // Item Master value is left in place (matching the server fallback).
    setNcPnCostFromWorkOrder(workOrder: string): void {
        let params: WorkOrderRequestDTO = {
            "workOrder":    workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.ncIdentificationService.getWorkOrder(params).subscribe(data => {
            if (data.workOrder && data.workOrder.partStdCost) {
                this.ncRecord.ncPnCost = data.workOrder.partStdCost;
                this.setPartExtendedCost();
                this.refreshDataSource.update(v => v + 1);
            }
        });
    }

    loadPartNumberDetails(partNumber: string, modLink?: boolean): void {
        if (partNumber) {
            let params: ItemMasterRequestDTO = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.ncIdentificationService.getItemMaster(params).subscribe(data => {
                if (data.itemMaster) {
                    this.partInfoFromItemMaster(data.itemMaster, modLink, null);
                }
            });
        } else {
            this.partInfoFromItemMaster({});
        }
    }

    getGtMasterRecord(ncToolNum): void {
        let params: GtMasterRequestDTO = {
            "toolNum":      ncToolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.ncIdentificationService.getGTMasterRecord(params).subscribe(data => {
            if (data) {
                this.ncRecord.ncToolDesc = data.toolNumDesc;
                this.refreshDataSource.update(v => v + 1);
            }
        });
    }

    getItemMaster(partNumber): Promise<ItemMasterDTO> {
        if (partNumber) {
            let params: ItemMasterRequestDTO = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.ncIdentificationService.getItemMaster(params)).then(data => data.itemMaster);
        } else {
            return Promise.resolve(null);
        }
    }

    checkNcQuantity(): void {
        // Bug 2522419 Fix: Handle multiple associated work orders
        // Bug 2656828 Fix: Use length > 1 instead of !listNullOrEmpty because Bug 2494607 now always
        // injects the primary WO into associatedWoListGridData. A list with only 1 entry means single
        // WO scenario and must fall through to the else-if branch to preserve user-edited lot qty.
        if (this.associatedWoListGridData().length > 1) {
            // Calculate total lot qty and NC qty from all associated work orders
            let totalLotQty = 0;
            let totalNcQty = 0;
            this.associatedWoListGridData().forEach(wo => {
                if (wo.orderQty && wo.orderQty > 0) {
                    totalLotQty += wo.orderQty;
                }
                if (wo.addedWoQty && wo.addedWoQty > 0) {
                    totalNcQty += wo.addedWoQty;
                }
            });

            // Update lot qty from work order totals (should always match the current work order list)
            this.ncRecord.ncLotQty = totalLotQty;

            // Update NC qty to match total from all work orders
            this.ncRecord.ncQtyNc = totalNcQty;
        } else if (this.workOrder && this.stepQty > 0) {
            // Original logic for single work order
            if (!this.ncRecord.ncLotQty) {
                // default to WO orderQty if not already filled
                this.ncRecord.ncLotQty = this.stepQty;
            }
            if (this.ncRecord.ncLotQty == 1) {
                this.ncRecord.ncQtyNc = this.ncRecord.ncLotQty;
            }
            if (this.ncRecord.ncRecNum == "1") {
                this.ncRecord.ncQtyNc = parseInt(this.ncRecord.ncRecNum);
            }
            // Bug 2509100 Fix: Remove validation that prevents lot qty from exceeding WO qty
            // Customers need ability to set lot qty higher than work order qty (as in v10.18)
            // Commented out the following validations:
            // if (this.ncRecord.ncLotQty && this.ncRecord.ncLotQty > this.stepQty) {
            //     this.ncRecord.ncLotQty = this.stepQty;
            // }
            // if (this.ncRecord.ncQtyInsp && this.ncRecord.ncQtyInsp > this.stepQty) {
            //     this.ncRecord.ncQtyInsp = this.stepQty;
            // }
            // if (this.ncRecord.ncQtyNc && this.ncRecord.ncQtyNc > this.stepQty) {
            //     this.ncRecord.ncQtyNc = this.stepQty;
            // }
        }

        this.setPartExtendedCost();
        this.refreshDataSource.update(v => v + 1);
    }

    nullIfNotPos(num: number): number {
        if (isNaN(num) || num < 0) {
            return null;
        }
        return num;
    }

    positiveValue(): void {
        this.ncRecord.ncLotQty = this.nullIfNotPos(this.ncRecord.ncLotQty);
        this.ncRecord.ncQtyInsp = this.nullIfNotPos(this.ncRecord.ncQtyInsp);
        this.ncRecord.ncQtyNc = this.nullIfNotPos(this.ncRecord.ncQtyNc);
        this.checkNcQuantity();

        if (this.ncRecord.ncQtyNc && this.ncRecord.ncPnCost) {
            this.ncRecord.partExtendedCost = this.ncRecord.ncPnCost * this.ncRecord.ncQtyNc;
        }
    }

    poModified(): void {
        /*
        if (this.ncRecord.ncPo == "" && (isNullOrEmpty(this.ncRecord.ncRecNum))) {
            this.ncRecord.ncLn = null;
            this.ncRecord.releaseNum = null;
            this.ncRecord.ncPo = "";
            this.ncRecord.ncSupplier = "";
            this.setNcPn("");
            this.ncRecord.ncPnDesc = "";
            this.ncRecord.planner = "";
            this.ncRecord.ncPnRev = "";
            this.ncRecord.ncCommodity = "";
            this.ncRecord.ncModelNumber = "";
            this.ncRecord.ncPartCriticality = "";
            this.ncRecord.partFamily = "";
            this.ncRecord.mslLevel = "";
            this.ncRecord.unitOfMeasure = "";
            this.ncRecord.productGroup = "";
            this.ncRecord.productSubgroup = "";
            this.ncRecord.ncDrawNum = "";
            this.ncRecord.ncEndItemSn = "";
            this.ncRecord.ncFactoryCode = "";
            this.ncRecord.ncPnCost = null;
            this.ncRecord.partExtendedCost = null;
            this.ncRecord.ncEndItemSn = "";
            this.ncRecord.ncBuyer = "";

        }
        */
        this.dataModified();
    }

    defaultUiFields(): void {
        this.NCDrawerView.set([
            {
                "id":                      "ncProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource":              this.ncRecord,
                "dataSourceName":          "ncRecord",
                "bindValue":               "ncProjectDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            },{
                "id":                      "customerName",
                "elementType":             "mixedcasesearchableinputnouserentry",
                "displayLabelID":          "CUSTOMER_NAME",
                "dataSource":              this.ncRecord,
                "dataSourceName":          "ncRecord",
                "bindValue":               "customerName",
                "ngClickEvent":            this.openCustomerFindForm.bind(this),
                "maxlength":               80,
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CUSTOMER_NAME"
            }
        ]);
        this.popupView.set([]);
        this.criticalView.set([ {
            "id":                      "ncSummary",
            "elementType":             "textareaForTextSummary",
            "displayLabelID":          "NC_SUMMARY",
            "isVisible":               true,
            "isReadOnly":              false,
            "isRequired":              true,
            "drawRedBorder":           false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "maxlength":               255,
            "bindValue":               "ncSummary",
            "ngChangeEvent":           this.dataModified.bind(this),
            "zoomMemoEvent":           this.openZoomMemoFormIdent.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "isSummaryElement":        true,
            "helpdoc_key":             "SUMMARY"
        },
        {
            "id":                      "workOrder",
            "elementType":             "searchableinputwithaddbutton",
            "displayLabelID":          "WORK_ORDER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "workOrder",
            "ngClickEvent":            this.openWorkOrderFindForm.bind(this),
            "ngClickEvent2":           this.openAssociatedWorkOrdersForm.bind(this),
            "ngBlurEvent":             this.workOrderModified.bind(this),
            "ngChangeEvent":           this.dataModified.bind(this),
            "maxlength":               50,
            "isAddButtonEnable":       false,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "WORK_ORDER"
        },
        {
            "id":                      "ncRecNum",
            "elementType":             "searchableinputwithaddbutton",
            "displayLabelID":          "RECEIVER_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncRecNum",
            "ngChangeEvent":           this.receiverModified.bind(this),
            "ngBlurEvent":             this.lookUpReceiver.bind(this),
            "ngClickEvent":            this.openNcReceiverFindForm.bind(this),
            "ngClickEvent2":           this.openAssociatedReceiverModal.bind(this),
            "maxlength":               50,
            "isAddButtonEnable":       false,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "RECEIVER_NUMBER"
        },
        {
            "id":                      "ncPo",
            "elementType":             "searchableinput",
            "displayLabelID":          "PO_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncPo",
            "cssClass":                'uppercase',
            "ngChangeEvent":           this.poModified.bind(this),
            "ngBlurEvent":             this.lookUpPODetails.bind(this),
            "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
            "ngClickEvent":            this.insertPoNumber.bind(this),
            "maxlength":               20,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PO_NUMBER"
        },
        {
            "id":                      "ncLn",
            "elementType":             "number",
            "displayLabelID":          "PO_LINE_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncLn",
            "ngBlurEvent":             this.lookUpPODetails.bind(this),
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PO_LINE_NUMBER",
            "integerLen":              10,
            "floatLen":                0
        },
        {
            "id":                      "releaseNum",
            "elementType":             "number",
            "displayLabelID":          "RELEASE_NUM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "releaseNum",
            "ngBlurEvent":             this.lookUpPODetails.bind(this),
            "ngChangeEvent":            this.dataModified.bind(this),
            "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
            "minimum":                 0,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "RELEASE_NUMBER",
            "integerLen":              10,
            "floatLen":                0
        },
        {
            "id":                      "ncSupplier",
            "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
            "displayLabelID":          "SUPPLIER",
            "isRequired":              false,
            "isVisible":               true,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncSupplier",
            "dropdownselection":       "supplierList",
            "ngChangeEvent":           this.supplierEditUpdated.bind(this),
            "ngClickEvent":            this.openNcSupplierFindForm.bind(this),
            "maxlength":               30,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "isDrilldown":             true,
            "drilldownClickEvent":     this.supplierDrillDownOpen.bind(this),
            "helpdoc_key":             "SUPPLIER"
        },
        {
            "id":                      "siteCode",
            "elementType":             "dropdown",
            "displayLabelID":          "SITE_CODE",
            "isVisible":               true,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "siteCode",
            "dropdownselection":       "siteCodeList",
            "ngChangeEvent":            this.dataModified.bind(this),
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "SITE_CODE"
        },
        {
            "id":                      "workSupervisor",
            "elementType":             "searchableinput",
            "displayLabelID":          "WORK_SUPERVISOR",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "workSupervisor",
            "ngChangeEvent":            this.dataModified.bind(this),
            "ngClickEvent":            this.openLoginIdFindForm.bind(this),
            "isDrilldown":             true,
            "drilldownClickEvent":     this.drilldownSupervisor.bind(this),
            "maxlength":               8,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "WORK_SUPERVISOR"
        },
        {
            "id":                      "ncSupPn",
            "elementType":             "searchableinput",
            "displayLabelID":          "SUPPLIER_PART_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncSupPn",
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngClickEvent":            this.openSupPartFindForm.bind(this),
            "maxlength":               50,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SUPPLIER_PART_NUMBER"
        },
        {
            "id":                      "mfgPartNumber",
            "elementType":             "searchableinput",
            "displayLabelID":          "MFG_PART_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "mfgPartNumber",
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngClickEvent":            this.openMfgPartFindForm.bind(this),
            "maxlength":               50,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "MFG_PART_NUMBER"
        },
        {
            "id":                      "operationCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "OPERATION_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "operationCode",
            "ngClickEvent":            this.openOperationFindForm.bind(this),
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngBlurEvent":             this.operationCodeBlurred.bind(this),
            "maxlength":               15,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "OPERATION_CODE"
        },
        {
            "id":                      "stepOrder",
            "elementType":             "numbersearchable",
            "displayLabelID":          "STEP_ORDER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "stepOrder",
            "ngClickEvent":            this.openStepOrderFindForm.bind(this),
            "ngBlurEvent":             this.stepOrderModified.bind(this),
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "STEP_ORDER_SUB_STEP_ORDER",
            "maxlength":               10
        },
        {
            "id":                      "stepOrderSub",
            "elementType":             "numbersearchable",
            "displayLabelID":          "SUB_STEP_ORDER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "stepOrderSub",
            "ngClickEvent":            this.openStepOrderFindForm.bind(this),
            "ngBlurEvent":             this.subStepOrderModified.bind(this),
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "STEP_ORDER_SUB_STEP_ORDER",
            "maxlength":               10
        },
        {
            "id":                      "workCenter",
            "elementType":             "searchableinput",
            "displayLabelID":          "WORK_CENTER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "workCenter",
            "ngChangeEvent":           this.changeWorkCenter.bind(this),
            "ngClickEvent":            this.openWorkCenterFindForm.bind(this),
            "ngBlurEvent":             this.locationFactoryWorkCenterChanged.bind(this),
            "maxlength":               30,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "WORK_CENTER"
        },
        {
            "id":                "workCenterDesc",
            "elementType":       "input",
            "displayLabelID":    "WORK_CENTER_DESCRIPTION",
            "isVisible":         true,
            "drawRedBorder":     false,
            "isReadOnly":        true,
            "dataSource":        this.ncRecord,
            "dataSourceName":    "ncRecord",
            "bindValue":         "workCenterDesc",
            "ngChangeEvent":     this.dataModified.bind(this),
            "helpdoc_key":       "WORK_CENTER"
        },
        {
            "id":                      "ncInspector",
            "elementType":             "input",
            "displayLabelID":          "AUTHOR",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncInspector",
            "isDrilldown":             true,
            "drilldownClickEvent":     this.drilldownAuthor.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "AUTHOR"
        },
        {
            "id":                      "ncDateCreat",
            "elementType":             "datetime",
            "showSeconds":             true,
            "displayLabelID":          "DATE_CREATED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncDateCreat",
            "max":                     "9999-12-31",
            "min":                     "1900-01-01",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "DATE_CREATED"
        },
        {
            "id":                      "dueDate",
            "elementType":             "tipDate",
            "displayLabelID":          "DATE_DUE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              this.isDueDateReadOnly(),
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "dueDate",
            "max":                     "9999-12-31",
            "min":                     "1900-01-01",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "DATE_DUE"
        },
        {
            "id":                      "ncDocumentPriority",
            "elementType":             "dropdown",
            "displayLabelID":          "PRIORITY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncDocumentPriority",
            "dropdownselection":       "docPriorityList",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PRIORITY"
        }
    ]);
        this.quantityView.set([ {
            "id":                      "ncLotQty",
            "elementType":             "number",
            "displayLabelID":          "LOT_QTY",
            "isRequired":              true,
            "isVisible":               true,
            "drawRedBorder":           true,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncLotQty",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "numMinValue":             0,
            "ngBlurEvent":             this.positiveValue.bind(this),
            "helpdoc_key":             "LOT_QUANTITY",
            "integerLen":              10,
            "floatLen":                4
        },
        {
            "id":                      "ncQtyInsp",
            "elementType":             "number",
            "displayLabelID":          "INSPECTED_QTY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncQtyInsp",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "numMinValue":             0,
            "ngBlurEvent":             this.positiveValue.bind(this),
            "helpdoc_key":             "INSPECTION_QUANTITY",
            "integerLen":              10,
            "floatLen":                4
        },
        {
            "id":                      "ncQtyNc",
            "elementType":             "number",
            "displayLabelID":          "NONCONFORMING_QTY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncQtyNc",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "numMinValue":             0,
            "ngBlurEvent":             this.positiveValue.bind(this),
            "helpdoc_key":             "QUANTITY_NONCONFORMING",
            "integerLen":              10,
            "floatLen":                4
        },
        {
            "id":                      "ncPnCost",
            "elementType":             "number",
            "displayLabelID":          "PART_STANDARD_COST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,  // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncPnCost",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_STANDARD_COST"
        },
        {
            "id":                      "partExtendedCost",
            "elementType":             "number",
            "displayLabelID":          "PART_EXTENDED_COST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,  // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "partExtendedCost",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "EXTENDED_COST"
        }

        ]);
        this.partView.set([ {
            "id":                      "ncPn",
            "elementType":             "searchableinput",
            "displayLabelID":          "PART_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncPn",
            "ngClickEvent":            this.insertPartNumber.bind(this),
            "ngBlurEvent":             this.findPartNumberDetails.bind(this),
            "ngChangeEvent":           this.partNumberChanged.bind(this),
            "maxlength":               50,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "isDrilldown":             true,
            "drilldownClickEvent":     this.partNumberDrillDownOpen.bind(this),
            "helpdoc_key":             "PART_NUMBER"
        },
        {
            "id":             "ncPnDesc",
            "elementType":    "input",
            "displayLabelID": "PART_DESCRIPTION",
            "isVisible":      true,
            "drawRedBorder":  false,
            "isReadOnly":     true, // never editable
            "dataSource":     this.ncRecord,
            "dataSourceName": "ncRecord",
            "bindValue":      "ncPnDesc",
            "helpdoc_key":    "PART_DESCRIPTION"
        },
        {
            "id":                      "ncPnRev",
            "elementType":             "input",
            "displayLabelID":          "PART_REVISION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncPnRev",
            "ngChangeEvent":           this.dataModified.bind(this),
            "maxlength":               20,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_REVISION"
        },
        {
            "id":                      "ncCommodity",
            "elementType":             "searchableinput",
            "displayLabelID":          "COMMODITY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncCommodity",
            "maxlength":               81,
            "ngClickEvent":            this.openCommodityFindForm.bind(this),
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "COMMODITY_CODE"
        },
        {
            "id":                      "ncModelNumber",
            "elementType":             "searchableinput",
            "displayLabelID":          "NC_MODEL_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncModelNumber",
            "maxlength":               50,
            "ngClickEvent":            this.openModelNumberFindForm.bind(this),
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "END_USE_PART_MODEL_NUMBER"
        },
        {
            "id":                      "ncPartCriticality",
            "elementType":             "dropdown",
            "displayLabelID":          "PART_CRITICALITY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncPartCriticality",
            "dropdownselection":       "partCriticalityList",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PART_CRITICALITY"
        },
        {
            "id":                      "partFamily",
            "elementType":             "input",
            "displayLabelID":          "PART_FAMILY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "partFamily",
            "ngChangeEvent":           this.dataModified.bind(this),
            "maxlength":               50,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PART_FAMILY"
        },
        {
            "id":                      "mslLevel",
            "elementType":             "input",
            "displayLabelID":          "MOISTURE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "mslLevel",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "MOISTURE_SENSITIVITY_LVL"
        },
        {
            "id":                      "unitOfMeasure",
            "elementType":             "input",
            "displayLabelID":          "UNIT_OF_MEASURE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "unitOfMeasure",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "UNIT_OF_MEASURE"
        },
        {
            "id":                      "productGroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "productGroup",
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngClickEvent":            this.openProductGroupFindForm.bind(this),
            "maxlength":               16,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PRODUCT_GROUP"
        },
        {
            "id":                      "productSubgroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_SUB_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "productSubgroup",
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngClickEvent":            this.openProductSubGroupFindForm.bind(this),
            "maxlength":               10,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PRODUCT_SUB_GROUP"
        },
        {
            "id":                      "ncEndItemSn",
            "elementType":             "input",
            "displayLabelID":          "END_ITEM_SN",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncEndItemSn",
            "ngChangeEvent":           this.dataModified.bind(this),
            "maxlength":               40,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "ENDING_SERIAL_NUMBER"
        }
    ]);
        this.standardView.set([ {
            "id":                      "ncBuyer",
            "elementType":             "input",
            "displayLabelID":          "BUYER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncBuyer",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isDrilldown":             true,
            "drilldownClickEvent":     this.drilldownBuyer.bind(this),
            "maxlength":               12,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "BUYER"
        },
        {
            "id":                      "planner",
            "elementType":             "input",
            "displayLabelID":          "PLANNER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "planner",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isDrilldown":             true,
            "drilldownClickEvent":     this.drilldownPlanner.bind(this),
            "maxlength":               12,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PLANNER"
        },
        {
            "id":                      "customerNumber",
            "elementType":             "searchableinput",
            "displayLabelID":          "CUSTOMER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "customerNumber",
            "ngClickEvent":            this.openCustomerFindForm.bind(this),
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngBlurEvent":             () => populateCustomerName(this.ncRecord, this.angularDataService),
            "maxlength":               30,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "CUSTOMER"
        },
        {
            "id":                      "customerNcnumber",
            "elementType":             "input",
            "displayLabelID":          "CUSTOMER_NC_NUM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "customerNcnumber",
            "ngChangeEvent":           this.dataModified.bind(this),
            "maxlength":               40,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "CUSTOMER_NUM"
        },
        {
            "id":                      "ncDrawNum",
            "elementType":             "input",
            "displayLabelID":          "DRAWING_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncDrawNum",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": true,
            "maxlength":               30,
            "helpdoc_key":             "DRAWING_NUMBER"
        },
        {
            "id":                      "ncDrawRev",
            "elementType":             "input",
            "displayLabelID":          "DRAWING_REVISION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncDrawRev",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "maxlength":               10,
            "helpdoc_key":             "DRAWING_REVISION"
        },
        {
            "id":                      "ncReferenceDoc",
            "elementType":             "input",
            "displayLabelID":          "REFERENCE_DOCUMENT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "maxlength":               15,
            "bindValue":               "ncReferenceDoc",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "REFERENCE_DOCUMENT"
        },
        {
            "id":                      "manufacturer",
            "elementType":             "searchableinput",
            "displayLabelID":          "MANUFACTURER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "manufacturer",
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngClickEvent":            this.openManufacturerFindForm.bind(this),
            "maxlength":               25,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "MANUFACTURER"
        },
        {
            "id":                      "ncContract",
            "elementType":             "searchableinput",
            "displayLabelID":          "CONTRACT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncContract",
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngClickEvent":            this.openContractFindForm.bind(this),
            "maxlength":               130,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "CONTRACT"
        },
        {
            "id":                      "ncProject",
            "elementType":             "searchableinput",
            "displayLabelID":          "PROJECT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncProject",
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngBlurEvent":             this.lookUpProject.bind(this),
            "ngClickEvent":            this.openProjectFindForm.bind(this),
            "maxlength":               50,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PROJECT_NUMBER"
        },
        {
            "id":                      "ncPriority",
            "elementType":             "input",
            "displayLabelID":          "PRIORITY_RATING",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncPriority",
            "ngChangeEvent":           this.dataModified.bind(this),
            "maxlength":               30,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PRIORITY_RATING"
        },
        {
            "id":                      "salesOrderNumber",
            "elementType":             "input",
            "displayLabelID":          "SALES_ORDER_NUM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "salesOrderNumber",
            "ngChangeEvent":           this.dataModified.bind(this),
            "maxlength":               20,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SALES_ORDER_NUMBER"
        },
        {
            "id":                      "salesOrderLineNumber",
            "elementType":             "input",
            "displayLabelID":          "SALES_ORDER_LINE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "salesOrderLineNumber",
            "ngChangeEvent":           this.dataModified.bind(this),
            "maxlength":               10,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SALES_ORDER_LINE_ITEM"
        },
        {
            "id":                      "processCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "PROCESS_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "processCode",
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngClickEvent":            this.openProcessCodeFindForm.bind(this),
            "maxlength":               20,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     this.ncType.activateDispositionManager === 'F',
            "isNullIconVisible":       this.ncType.activateDispositionManager === 'F',
            "isValidationIconVisible": this.ncType.activateDispositionManager === 'F',
            "helpdoc_key":             "PROCESS_CODE"
        },
        {
            "id":                      "fracasIdentifier",
            "elementType":             "dropdown",
            "displayLabelID":          "FRACAS_IDENTIFIER",
            "isVisible":               this.ncPwAdmin.allowFracasReporting == 'T',
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "fracasIdentifier",
            "dropdownselection":       "fracasIdentifierList",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "FRACAS_IDENTIFIER"
        },
        {
            "id":                      "ncProgramcode",
            "elementType":             "searchableinput",
            "displayLabelID":          "PROGRAM_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncProgramcode",
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngClickEvent":            this.openProgramFindForm.bind(this),
            "maxlength":               20,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PROGRAM_CODE"
        },
        {
            "id":                      "ncLocation",
            "elementType":             "searchableinput",
            "displayLabelID":          "LOCATION_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncLocation",
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngClickEvent":            this.openLocationFindForm.bind(this),
            "ngBlurEvent":             this.locationFactoryWorkCenterChanged.bind(this),
            "maxlength":               60,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "LOCATION_CODE"
        },
        {
            "id":                      "ncFactoryCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "FACTORY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncFactoryCode",
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngClickEvent":            this.openFactoryFindForm.bind(this),
            "ngBlurEvent":             this.locationFactoryWorkCenterChanged.bind(this),
            "maxlength":               10,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "FACTORY_CODE"
        },
        {
            "id":                      "ncToolNum",
            "elementType":             "searchableinput",
            "displayLabelID":          "TOOL_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncToolNum",
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngBlurEvent":             this.lookUpAssetNumber.bind(this),
            "ngClickEvent":            this.openToolNumberFindForm.bind(this),
            "maxlength":               32,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "TOOL_NUMBER"
        },
        {
            "id":             "ncToolDesc",
            "elementType":    "input",
            "displayLabelID": "ASSET_DESCRIPTION",
            "isVisible":      true,
            "drawRedBorder":  false,
            "isReadOnly":     true, // never editable
            "dataSource":     this.ncRecord,
            "dataSourceName": "ncRecord",
            "bindValue":      "ncToolDesc"
        },
        {
            "id":                      "gtCommRefNum",
            "elementType":             "searchableinput",
            "displayLabelID":          "PROCEDURE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "gtCommRefNum",
            "ngClickEvent":            this.openProcedureCodeFindForm.bind(this),
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PROCEDURE_CODE"
        },
        {
            "id":                      "binLocationCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "BIN_LOC_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "binLocationCode",
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngClickEvent":            this.openBinLocationFindForm.bind(this),
            "maxlength":               60,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "BIN_LOCATION_CODE"
        },
        {
            "id":                      "ncFailChain",
            "elementType":             "input",
            "displayLabelID":          "FAIL_CHAIN",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncFailChain",
            "ngChangeEvent":           this.dataModified.bind(this),
            "maxlength":               7,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "FAILURE_CHAIN"
        },
        {
            "id":                "ncFailChainLvl",
            "elementType":       "number",
            "displayLabelID":    "FAIL_CHAIN_LEVEL",
            "isVisible":         true,
            "drawRedBorder":     false,
            "isReadOnly":        true,
            "dataSource":        this.ncRecord,
            "dataSourceName":    "ncRecord",
            "bindValue":         "ncFailChainLvl",
            "ngChangeEvent":     this.dataModified.bind(this),
            "helpdoc_key":       "NC_FAILURE_CHAIN_LVL",
            "integerLen":        10,
            "floatLen":          0
        },
        {
            "id":                      "modLinkFrom",
            "elementType":             "input",
            "displayLabelID":          "MODULE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "modLinkFrom",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "MODULE"
        },
        {
            "id":                      "modLinkSn",
            "elementType":             "input",
            "displayLabelID":          "SEQUENCE_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "modLinkSn",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "externalLinkEvent":       this.navigateToChildNc.bind(this),
            "helpdoc_key":             "SEQUENCE_NUMBER"
        },
        {
            "id":                      "dmDocRev",
            "elementType":             "input",
            "displayLabelID":          "DM_DOC_REV",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "dmDocRev",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "REVISION"
        },
        {
            "id":                      "originatingWorkOrder",
            "elementType":             "input",
            "displayLabelID":          "ORIGINATING_WORK_ORDER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "originatingWorkOrder",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "ORIGINATING_WORK_ORDER"
        },
        {
            "id":                      "splitFromNc",
            "elementType":             "input",
            "displayLabelID":          "SPLIT_FROM_NC_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "splitFromNc",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SPLIT_FROM_NC_NUMBER"
        },
        {
            "id":                "lotNumber",
            "elementType":       "input",
            "displayLabelID":    "LOT_CODE",
            "isVisible":         true,
            "drawRedBorder":     false,
            "isReadOnly":        false,
            "dataSource":        this.ncRecord,
            "dataSourceName":    "ncRecord",
            "bindValue":         "lotNumber",
            "ngChangeEvent":     this.dataModified.bind(this),
            "maxlength":         50,
            "helpdoc_key":       "LOT_CODE"
        },
        {
            "id":                      "owner",
            "elementType":             "lowercasesearchableinput",
            "displayLabelID":          "OWNER",
            "isVisible":               true,
            "isReadOnly":              this.isFieldReadOnly('editOwnerWoReverse'),
            "dataSource":              this.ncRecord,
            "dataSourceName":          "ncRecord",
            "bindValue":               "owner",
            "ngChangeEvent":           this.dataModified.bind(this),
            "ngClickEvent":            this.openOwnerFindForm.bind(this),
            "isDrilldown":             true,
            "maxlength":               8,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "drilldownClickEvent":     this.drillDownOwner.bind(this),
            "helpdoc_key":             "OWNER"
        }
        ]);

        if (this.isFromNcUIConfig() && this.ncTypeSetupDomain) {
            [   ...this.criticalView(),
                ...this.quantityView(),
                ...this.partView(),
                ...this.standardView()
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.ncTypeSetupDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadNcIdentificationData(): void {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the NC information to the UI: Fields, grids and the NC Objective attachment bar. */
    bindDataToScreen(): void {
        this.ncRecord = this.ncData.ncRecord ? this.ncData.ncRecord : this.ncRecord;
        if(this.ncRecord.workOrder){
            this.oldWorkOrder = this.ncRecord.workOrder;
        }
        if(this.ncRecord.ncRecNum){
            this.loadedRecNum = this.ncRecord.ncRecNum;
        }
        if(this.ncRecord.ncPo){
            this.oldPoNumber = this.ncRecord.ncPo;
        }
        this.loadedPn = this.ncRecord.ncPn;
        this.populateCodes();
        // getDefaultContacts
        if (this.userData.restrictSupplier) {
            this.ncRecord.businessUnit = this.userData.businessUnit;
            this.getDefaultContacts();
        }
        if (this.domain.isNcCreating() || !objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData)) {
            this.ncRecord.ncInspector = this.userData.loginId;
            this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
                this.ncRecord.ncDateCreat = result.currentDate;
            });
            if (this.userData.restrictCustomer) {
                this.ncRecord.customerNumber = this.userData.restrictCustomer;
                populateCustomerName(this.ncRecord, this.angularDataService);
            }
            this.ncRecord.ncStatus = 'NEW';
        }

        if (this.ncRecord.ncToolNum) {
            this.getGtMasterRecord(this.ncRecord.ncToolNum);
        }
        this.formatDate();
        this.loadUILayoutIdentification();
        // Fix: Preserve release number when creating NC from linked modules (RI, etc.)
        // The original code was resetting releaseNum to 0, but it should preserve the value
        // passed from the creating module when isNcCreating is true
        if (this.ncType.lockPoFld == 'F' && this.domain.isNcCreating() == true) {
            // this.ncRecord.releaseNum = 0; // Removed - was overwriting correct release number
        }
        this.serialTracebilityBtn();
        this.isWorkflowEnabled = (this.ncType.enableNcHold == "T" || this.ncType.activateOutboundWorkflow == "T") ? true : false;
        this.isWorkflowReadOnly = !(this.isWorkflowEnabled && this.ncRecord.ncStatus == "WD" && this.domain.userHasEditAccess() && this.domain.relatedNcTypeAllowsEdit());
    }

    serialTracebilityBtn(): void {
        if (this.domain && this.domain.ncData() && this.domain.getNcData().ncStatus == "NEW") {
            if ( this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncLotControlled == "T" && this.domain.getNcData().ncRecord.ncSerials == "T" ) {
                this.disTraceability.set(false);
                this.disSerial.set(false);
                this.isTraceBySerial.set(true);
                this.isTraceByLotDateHeat.set(true);
            } else if ( this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncSerials == "T" ) {
                this.disSerial.set(false);
                this.disTraceability.set(true);
                this.isTraceBySerial.set(true);
            } else if ( this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncLotControlled == "T" ) {
                this.disTraceability.set(false);
                this.disSerial.set(true);
                this.isTraceByLotDateHeat.set(true);
            } else {
                this.disTraceability.set(true);
                this.disSerial.set(true);
            }
            this.disTraceability.set(false);
        } else {
            this.disTraceability.set(true);
            this.disSerial.set(true);
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate(): void {
        this.ncRecord.ncDateCreat = this.ncRecord.ncDateCreat ? dateToFrmtDateDetailed(this.ncRecord.ncDateCreat) : null;
        this.ncRecord.dueDate = this.ncRecord.dueDate ? frmtDateToDate(this.ncRecord.dueDate) : null;
    }

    populateCodes(lookUpArrayIsReady?: boolean): void {
        this.ncRecord.supplierList = [];
        if (this.userData.suppliers) {
            for (var i = 0; i < this.userData.suppliers.length; i++) {
                this.ncRecord.supplierList.push(this.userData.suppliers[i]);
            }
            if (lookUpArrayIsReady) {
                //Auto select the supplier if there is only one to select and then lock the field
                if (this.ncRecord.supplierList.length == 1 && !this.ncRecord.ncSupplier) {
                    this.ncRecord.ncSupplier = this.ncRecord.supplierList[0];
                    this.lookUpUIElementById.get("ncSupplier").isReadOnly = true;
                } else if (!this.ncRecord.ncSupplier) {
                    //Auto select default supplier if there is multiple available in list
                    if (this.ncRecord.supplierList.indexOf(this.userData.restrictSupplier) > -1) {
                        this.ncRecord.ncSupplier = this.userData.restrictSupplier;
                    }
                }
            }
        }
        this.ncRecord.supplierList.sort();
        this.ncRecord.docPriorityList = [ "", "1", "2", "3", "4", "5", "6", "7", "8", "9" ];

        let self = this;
        if (this.ncType.validateFracasIdentifier != 'V') {
            this.ncRecord.fracasIdentifierList = [ {name: "", id: ""} ];
        } else {
            this.ncRecord.fracasIdentifierList = [];
        }

        this.ncRecord.partCriticalityList = [ {
            "id":   '',
            "name": ''
        } ];
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rstatus":      'A'
        };
        this.tipSharedService.angularDataService.listPartCriticalities(params).pipe(map(response => response.body)).subscribe(data => {
            if (data.partCriticalityList) {
                data.partCriticalityList.forEach(code => {
                    let item = {
                        "id":   code.partCriticalityCode,
                        "name": `${code.partCriticalityCode} - ${code.partCriticalityDesc}`
                    };
                    this.ncRecord.partCriticalityList.push(item);
                });
                this.ncRecord.partCriticalityList.sort((a, b) => (a.name > b.name) ? 1 : -1);
            }
            this.addDeletedItemToListIfSelected(this.ncRecord, 'partCriticalityList', 'ncPartCriticality', ['id']);
            let selectedPartCriticality = this.ncRecord.partCriticalityList.find(x => x.id == this.ncRecord.ncPartCriticality);
            if (selectedPartCriticality && isNullOrUndefined(selectedPartCriticality.name)) {
                selectedPartCriticality.name = this.ncData?.allPartCriticalities?.find(x =>
                    x.partCriticalityCode == this.ncRecord.ncPartCriticality)?.partCriticalityDesc;
            }
            // Trigger OnPush change detection after populating dropdown data
            this.refreshDataSource.update(v => v + 1);
        });

        if (!super.objectIsEmpty(this.ncData)) {
            if (this.ncData.gfracasIdentifierList) {
                let fracasIdentifierStringList: string[] = this.ncData.gfracasIdentifierList.map(code => code.fracasIdentifier);
                this.prepareBasicDropdownList(fracasIdentifierStringList, 'fracasIdentifierList', 'fracasIdentifier');
            }
        } else {
            let params: BaseRequestDTO = {
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.ncIdentificationService.getFracasIdentifierList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.prepareBasicDropdownList(data.fracasIdentifierStringList, 'fracasIdentifierList', 'fracasIdentifier');
                    // Trigger OnPush change detection after populating dropdown data
                    this.refreshDataSource.update(v => v + 1);
                }
            });
        }
        this.updateSiteCode(lookUpArrayIsReady);
        // Trigger OnPush change detection after populating synchronous dropdown data
        this.refreshDataSource.update(v => v + 1);
    }

    prepareBasicDropdownList(propertyList: string[], dropdownListName: string, propertyName: string): void {
        propertyList?.forEach(x => this.ncRecord[dropdownListName].push({name: x, id: x}));
        this.ncRecord[dropdownListName].sort((a, b) => (a.name > b.name) ? 1 : -1);
        this.addDeletedItemToListIfSelected(this.ncRecord, dropdownListName, propertyName, ['name', 'id']);
    }

    getCurrentDate(): Date {
        let currentDate = new Date();
        return currentDate;
    }

    lookUpPODetails() {
        // Only process if PO-related values actually changed
        if (!this.isPoValuesUpdated()) {
            return;
        }

        if (this.ncRecord.ncPo && this.ncRecord.ncLn != null && this.ncRecord.releaseNum != null) {
            // All three PO fields filled - load PO and associated details
            this.loadPOAndAssociatedDetails([ "V", "N", "L" ].includes(this.ncType.poNumberValidate));
        } else if (!this.ncRecord.ncPo) {
            // PO Number cleared — clear all PO-related sub-fields and receiver.
            this.ncRecord.ncLn = null;
            this.ncRecord.releaseNum = null;
            this.ncRecord.ncRecNum = null;
            // No PO or Receiver — clear supplier/site code values and unlock fields.
            this.updateSupplierAndSiteCodeField();
            this.refreshDataSource.update(v => v + 1);
        } else {
            // Partial PO fields — re-evaluate lock state without clearing.
            this.setSupplierAndSiteCodeReadOnly();
            this.refreshDataSource.update(v => v + 1);
        }
    }

    lookUpPO(): void {
        if(!this.ncRecord.ncPo ){
            this.oldPoNumber = this.ncRecord.ncPo;
            return ;
        }
        if(this.oldPoNumber && this.oldPoNumber === this.ncRecord.ncPo){
            return;
        }
        this.isPoValid.set(true);

        if ((!this.domain.isNcCreating() && !this.domain.isNcUpdating())) {
            return;
        }

        if (this.ncRecord && this.ncRecord.ncPo && this.ncRecord.ncLn && (this.ncRecord.releaseNum || this.ncRecord.releaseNum == 0)) {
            this.loadPOAndAssociatedDetails([ "V", "N", "L" ].includes(this.ncType.poNumberValidate));
        }
    }

    clearPartNumberAndRelatedFields() {
        this.setNcPn("");
        this.ncRecord.ncPnDesc = "";
        this.ncRecord.mfgPartNumber = "";
        this.ncRecord.ncCommodity = "";
        this.ncRecord.ncPnRev = "";
        this.ncRecord.mslLevel = "";
        this.ncRecord.ncBuyer = "";
        this.ncRecord.ncModelNumber = "";
        this.ncRecord.ncPartCriticality = "";
        this.ncRecord.unitOfMeasure = "";
        this.ncRecord.ncDrawNum = "";
        this.updateSupplierAndSiteCodeField();
        this.refreshDataSource.update(v => v + 1);
    }

    loadPOAndAssociatedDetails(shouldDisplayValidation: boolean) {
            // Validate PO fields to prevent API call with null/undefined values
            if (!this.userData?.businessUnit || !this.ncRecord?.ncPo || this.ncRecord.ncLn == null || this.ncRecord.releaseNum == null) {
                return;
            }

            let params = {
                "businessUnit": this.userData.businessUnit,
                "poNumber":     (this.ncRecord.ncPo).toUpperCase(),
                "poLine":       this.ncRecord.ncLn,
                "releaseNum":   this.ncRecord.releaseNum
            };

            this.ncIdentificationService.validatePO(params)
                .subscribe({
                    next: (data) => {
                        let message = data.message;
                        if (message && shouldDisplayValidation) {
                            if (message.indexOf("exception") >= 0) {
                                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                this.poValidationFailure();
                            } else {
                                this.clearPartNumberAndRelatedFields();

                                if (this.ncType.poNumberValidate === 'L') {
                                    this.warningMessage = this.lang()[message] + " " + this.lang().WOULD_YOU_LIKE_TO_CONTINUE;
                                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                        .then(response => {
                                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                                this.poValidationSuccess(data);
                                            } else {
                                                this.poValidationFailure();
                                                this.isPoValid.set(true);
                                            }
                                        });
                                } else {
                                    this.warningMessage = this.lang()[message] + " " + this.lang().PLEASE_ENTER_CORRECT_INFO;
                                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    this.poValidationFailure();
                                }
                            }
                        } else {
                            this.poValidationSuccess(data);
                        }
                    },
                    error: (error) => {
                        // Handle API errors to prevent unhandled console errors
                        console.error('Error validating PO:', error);
                        this.poValidationFailure();
                    }
                });
    }

    poValidationFailure(): void {
        this.isPoValid.set(false);
        this.isTraceByNoneDisabled.set(false);
        this.isTraceByLotDateHeatDisabled.set(false);
        this.isTraceBySerialDisabled.set(false);
        this.isTraceByNone.set(!this.isTraceByMandatory());
        this.isTraceByLotDateHeat.set(false);
        this.isTraceBySerial.set(false);
        // $("#releaseNum").focus();
        this.updateSupplierAndSiteCodeField();
        this.loadPartNumberDetails(null);
    }

    poValidationSuccess(data: PartNumberResponseDTO): void {
        // this.isSaveDisable = false;
        this.oldPoNumber = data.poNumber;
        this.setNcPn(data.partNumber);
        this.dmWhereUsedDataChanged.set(true);
        this.ncRecord.ncPnDesc = data.partDesc;
        this.ncRecord.mfgPartNumber = data.mfgPartNumber;
        this.ncRecord.ncCommodity = data.commRefNum;
        this.ncRecord.ncPnRev = data.partRevision;
        this.ncRecord.mslLevel = data.mslLevel;
        this.ncRecord.ncBuyer = data.partBuyer;
        this.ncRecord.ncModelNumber = data.modelNumber;
        this.ncRecord.ncPartCriticality = data.partCriticalityCode;
        this.setTraceabilityDisabled(data);
        this.updateSupplierAndSiteCodeField(false, data);
        this.updateSiteCode();
        this.isPoValid.set(true);
        this.loadPartNumberDetails(this.ncRecord.ncPn);
        this.refreshDataSource.update(v => v + 1);
    }

    setTraceabilityDisabled(data: PartNumberResponseDTO): void {
        if (this.domain.ncTypeObject().invokeTraceControl == 'P') {
            this.isTraceByLotDateHeatDisabled.set((data.traceByLotCode == "T" || data.traceByHeatCode == "T" || data.traceByDateCode == "T") ? true : false);
            this.isTraceBySerialDisabled.set((data.traceBySerialNumber == "T") ? true : false);
            if (this.isTraceByLotDateHeatDisabled() || this.isTraceBySerialDisabled()) {
                this.isTraceByNoneDisabled.set(true);
            }
        } else {
            this.isTraceByLotDateHeatDisabled.set(false);
            this.isTraceBySerialDisabled.set(false);
            this.isTraceByNoneDisabled.set(false);
        }
    }

    openZoomMemoFormIdent: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm()?.openZoomMemoForm(element)
    }

    /** Save UI layout configuration into the database */
    saveConfiguration(): void {
        //First save NC Type then use new revision of NC type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        this.domain.setNcType(this.ncTypeSetupDomain.ncType);
        this.domain.ncTypeObject.set(this.ncTypeSetupDomain.ncType);
        this.ncType = this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType();
        this.updateRecordsToElementsRelation();
        let ncType = this.ncType.typeCode;
        let typeRev = this.ncType.typeRev;
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
        let quantityView = uiLayoutUtils.getViewWithoutDataSources(this.quantityView(), true);
        let standardView = uiLayoutUtils.getViewWithoutDataSources(this.standardView(), true);
        let partView = uiLayoutUtils.getViewWithoutDataSources(this.partView(), true);
        let NCDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.NCDrawerView(), true);
        let popupView = uiLayoutUtils.getViewWithoutDataSources(this.popupView(), true);

        let uiLayout = { "criticalView": criticalView, "quantityView": quantityView, "standardView": standardView, "partView": partView, "adminDrawerView": NCDrawerView, "popupView": popupView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     ncType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    loadTraceByLotGrid(): void {
        this.traceByLotGridData.set(this.workOrderLotInteg ? this.traceByLotGridData() : []);
        if (this.isTraceBySerial() || this.isTraceByLotDateHeat()) {
            const newLotData = [...this.traceByLotGridData()];
            for (let i = 0; i < this.traceBySerialGridData().length; i++) {
                let element = {
                    "serialNumber": this.traceBySerialGridData()[i].serialNumber,
                    "lotCode":      this.traceBySerialGridData()[i].lotCode ? this.traceBySerialGridData()[i].lotCode : null,
                    "dateCode":     this.traceBySerialGridData()[i].dateCode ? this.traceBySerialGridData()[i].dateCode : null,
                    "heatCode":     this.traceBySerialGridData()[i].heatCode ? this.traceBySerialGridData()[i].heatCode : null,
                    "quantity":     this.isTraceBySerial() ? 1 : (this.isTraceByLotDateHeat() ? this.traceBySerialGridData()[i].quantity : 1),
                    "transactSn":   this.traceBySerialGridData()[i].transactSn ? this.traceBySerialGridData()[i].transactSn : 0
                };
                newLotData.push(element);
            }
            this.traceByLotGridData.set(newLotData);
        }
        // Fix: Load existing lot traceability from ncSerialMasterList when grid is empty
        // This occurs when editing saved NC with lot-only traceability due to cached data not including serialMaster
        // or when traceBySerialGridData doesn't contain lot records (serialNumber = null)
        if (!this.domain.isNcCreateInit() && this.isTraceabilityUpdating &&
            !listNullOrEmpty(this.ncSerialMasterList) &&
            listNullOrEmpty(this.traceByLotGridData())) {
            for (let i = 0; i < this.ncSerialMasterList.length; i++) {
                let masterRecord = this.ncSerialMasterList[i];
                let element = {
                    "serialNumber": masterRecord.sn ? masterRecord.sn : null,
                    "lotCode":      masterRecord.lotCode ? masterRecord.lotCode : null,
                    "dateCode":     masterRecord.dateCode ? masterRecord.dateCode : null,
                    "heatCode":     masterRecord.heatCode ? masterRecord.heatCode : null,
                    "quantity":     masterRecord.quantity ? masterRecord.quantity : (this.isTraceBySerial() ? 1 : null),
                    "transactSn":   masterRecord.ncTransactSn ? masterRecord.ncTransactSn : 0
                };
                this.traceByLotGridData.update(arr => [...arr, element]);
            }
        }

        this.traceByLotGridConfig.set(this.getTraceByLotGridConfig());
        let dataGrid = this.traceByLotGrid()?.getGridInstance();
        if (dataGrid != null) {
            dataGrid.columnOption("serialNumber", "visible", this.isTraceBySerial());
        }
    }

    lotTraceAdd(): void {
        //let dataGrid = getGridInstance(this.traceByLotGridContainer);
        if ((!listNullOrEmpty(this.traceByLotGridData()) && this.traceByLotGridData()[this.selectedRowIndex].quantity != null) || this.traceByLotGridData().length == 0) {
            this.traceByLotGridData.set([...this.traceByLotGridData(), { "lotCode": null, "dateCode": null, "heatCode": null, "quantity": null }]);
            this.selectedRowIndex = this.traceByLotGridData().length - 1;
        }
    }

    lotTraceDelete(): void {
        let dataGrid = this.traceByLotGrid()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            lodash.forEach(rowKeys, (row) => {
                if (!listNullOrEmpty(this.ncSerialCreateList) && this.isTraceabilityUsed(row)) {
                    this.warningMessage = this.lang().TRACEABILITY_ALLOCATED_LETTER;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let rIndex = dataGrid.getRowIndexByKey(row);
                    dataGrid.deleteRow(rIndex);
                }
            });
        }
        if (!listNullOrEmpty(this.traceByLotGridData())) {
            this.selectedRowIndex = 0;
        }
    }

    openPhysicalAccountability(): void {
        this.physicalAccountabilityModalOpened.set(true);
        this.currentPhysUpdate = false;
        if (this.ncRecord.physAccountMtsn) {
            let ncParams = {
                "businessUnit": this.ncRecord.businessUnit,
                "moduleType":   'NC',
                "rStatus":      'A',
                "mtsn":         this.ncRecord.physAccountMtsn
            };
            this.nonconformanceService.getMemoText(ncParams).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data) {
                        this.currentPhysAccountability.paComments = data.text;
                        this.originalPaComments = this.currentPhysAccountability.paComments;
                    }
                }
            });
        } else {
            this.currentPhysAccountability.paComments = this.originalPaComments;
        }

        this.currentPhysAccountability.dateCheckedOut = dateToFrmtDateDetailed(this.ncRecord.dateCheckedOut);
        this.currentPhysAccountability.checkedOutBy = this.ncRecord.checkedOutBy;

        this.currentPhysAccountability.dateCheckedIn = dateToFrmtDateDetailed(this.ncRecord.dateCheckedIn);
        this.currentPhysAccountability.checkedInBy = this.ncRecord.checkedInBy;
        this.currentPhysAccountability.dateReleased = dateToFrmtDateDetailed(this.ncRecord.dateReleased);
        this.currentPhysAccountability.releasedBy = this.ncRecord.releasedBy;
        this.currentPhysAccountability.ncLocation = this.ncRecord.ncLocation;
        this.currentPhysAccountability.checkedStatus = this.ncRecord.checkedStatus ? ((this.ncRecord.checkedStatus == "o") ? "O" : this.ncRecord.checkedStatus) : "O";
        showModal('#physicalAccountabilityModal');
    }

    setCheckedOutStatus(): void {
        this.currentPhysAccountability.checkedStatus = "O";
        this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
            this.currentPhysAccountability.dateCheckedOut = dateToFrmtDateDetailed(result.currentDate);
        });
        this.currentPhysAccountability.checkedOutBy = this.userData.loginId;
        if (this.userData.businessUnitObj.clearDatesOnChkinoutModify == "T") {
            this.currentPhysAccountability.dateCheckedIn = null;
            this.currentPhysAccountability.checkedInBy = null;
        }

        this.paDateCheckedStatus = "O";
        this.currentPhysUpdate = true;
    }

    setCheckedInStatus(): void {
        this.currentPhysAccountability.checkedStatus = "I";
        this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
            this.currentPhysAccountability.dateCheckedIn = dateToFrmtDateDetailed(result.currentDate);
        });
        this.currentPhysAccountability.checkedInBy = this.userData.loginId;
        if (this.userData.businessUnitObj.clearDatesOnChkinoutModify == "T") {
            this.currentPhysAccountability.dateCheckedOut = null;
            this.currentPhysAccountability.checkedOutBy = null;
        }
        this.paDateCheckedStatus = "I";
        this.currentPhysUpdate = true;
    }
    setReleasedStatus(): void {
        this.currentPhysAccountability.checkedStatus = "R";
        this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
            this.currentPhysAccountability.dateReleased = dateToFrmtDateDetailed(result.currentDate);
        });
        this.currentPhysAccountability.releasedBy = this.userData.loginId;
        this.paDateCheckedStatus = "R";
        this.currentPhysUpdate = true;
    }
    setUnRelease(): void {
        this.currentPhysAccountability.dateReleased = null;
        this.currentPhysAccountability.releasedBy = null;
        this.physUnReleaseButton = false;
        this.setCheckedOutStatus();
    }

    closePhysicalAccountability(): void {
        this.physicalAccountabilityModalOpened.set(false);
        if (this.currentPhysAccountability.ncLocation != this.ncRecord.ncLocation) {
            this.currentPhysUpdate = true;
        }
        if (this.currentPhysAccountability.paComments != this.originalPaComments) {
            this.paUpdatedComments = this.currentPhysAccountability.paComments;
            this.isPaCommentsUpdating = true;
            this.currentPhysUpdate = true;
        }
        this.originalPaComments = this.currentPhysAccountability.paComments;

        this.ncRecord.dateCheckedOut = this.currentPhysAccountability.dateCheckedOut;
        this.ncRecord.checkedOutBy = this.currentPhysAccountability.checkedOutBy;
        this.ncRecord.dateCheckedIn = this.currentPhysAccountability.dateCheckedIn;
        this.ncRecord.checkedInBy = this.currentPhysAccountability.checkedInBy;
        this.ncRecord.dateReleased = this.currentPhysAccountability.dateReleased;
        this.ncRecord.releasedBy = this.currentPhysAccountability.releasedBy;
        this.ncRecord.ncLocation = this.currentPhysAccountability.ncLocation;
        this.ncRecord.checkedStatus = this.currentPhysAccountability.checkedStatus;
        this.currentPhysAccountability = {};
        hideModal('#physicalAccountabilityModal');
        if (this.currentPhysUpdate == true && !this.domain.isNcCreating()) {
            this.domain.isNcUpdating.set(true);
        }

        this.saveData();
    }

    cancelPhysicalAccountability(): void {
        this.physicalAccountabilityModalOpened.set(false);
        this.currentPhysAccountability = {};
        this.currentPhysUpdate == false;
        this.isPaCommentsUpdating == false;
        this.paDateCheckedStatus = null;
        this.paUpdatedComments = null;
        hideModal('#physicalAccountabilityModal');
    }

    getCurrentDBTime(): Promise<Date> {
        return firstValueFrom(this.tipSharedService.angularDataService.getCurrentDBTime()).then(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.currentDate) {
                    return data.currentDate;
                }
            }
            return null;
        });
    }
    getTraceByLotGridConfig(): TipGridConfig<TraceableElementDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.traceByLotGridContainer);
        gridConfig.columns = this.ncIdentificationService.getTraceByLotGridColumns(this.lang(), this.isTraceBySerial());
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true
        };
        gridConfig.height = 200;
        gridConfig.onContentReady = (e) => {
            if (!listNullOrEmpty(this.traceByLotGridData()) && this.selectedRowIndex != null) {
                e.component.selectRowsByIndexes([this.selectedRowIndex]);
            } else if (this.selectedRowIndex == undefined || this.selectedRowIndex == null) {
                this.selectedRowIndex = 0;
                e.component.selectRowsByIndexes([this.selectedRowIndex]);
            }
        };
        gridConfig.onEditingStart = (e) => {
            var index = this.traceByLotGridData().indexOf(e.data);
            if (index != this.selectedRowIndex && this.traceByLotGridData()[this.selectedRowIndex].quantity == null) {
                e.cancel = true;
                e.component.selectRowsByIndexes([this.selectedRowIndex]);
            } else {
                if (!listNullOrEmpty(this.ncSerialCreateList) && this.isTraceabilityUsed(e.data)) {
                    this.tipSharedService.messageDialogBoxService.show(this.lang().TRACEABILITY_ALLOCATED_LETTER, this.enums.MESSAGE_DIALOG_BOX.OK);
                    e.cancel = true;
                } else {
                    let currentRow = e.component.getRowIndexByKey(e.key);
                    if (this.selectedRowIndex !== currentRow) {
                        e.component.selectRows(e.key, false);
                    }
                }
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType === 'dataRow') {
                if (e.dataField === 'lotCode') {
                    if (this.ncRecord.lotCode && e.row.data.lotCode == this.ncRecord.lotCode) {
                        e.editorOptions.readOnly = true;
                    } else {
                        e.editorElement.classList.add('uppercase');
                        this.columnValueChanged(e, 'lotCode');
                    }
                } else if (e.dataField === 'heatCode') {
                    e.editorElement.classList.add('uppercase');
                    this.columnValueChanged(e, 'heatCode');
                } else if (e.dataField === 'dateCode') {
                    e.editorElement.classList.add('uppercase');
                    this.columnValueChanged(e, 'dateCode');
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            //On grid data update this event is getting fired with null selected data
            if (!listNullOrEmpty(e.selectedRowsData)) {
                let currentRow = e.component.getRowIndexByKey(e.selectedRowsData[0]);
                if (this.selectedRowIndex !== currentRow && this.traceByLotGridData()[this.selectedRowIndex].quantity != null) {
                    this.selectedRowIndex = e.component.getRowIndexByKey(e.selectedRowsData[0]);
                } else {
                    e.component.selectRowsByIndexes([this.selectedRowIndex]);
                }
            }
            if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
                e.component.selectRowsByIndexes([this.selectedRowIndex]);
            }
        };
        gridConfig.onCellClick = (e) => {
            var index = this.traceByLotGridData().indexOf(e.data);
            if (index != this.selectedRowIndex && this.traceByLotGridData()[this.selectedRowIndex].quantity == null) {
                e.component.selectRowsByIndexes([this.selectedRowIndex]);
            } else {
                e.component.selectRowsByIndexes([index]);
            }
        };
        gridConfig.onRowInserted = (e) => {
            e.component.selectRows([ e.key ], true);
        };
        gridConfig.onRowValidating = (e) => {
            if (e.brokenRules.length > 0) {
                let currentRow = e.component.getRowIndexByKey(e.key);
                e.component.selectRowsByIndexes([currentRow]);
            }
        };
        return gridConfig;
    }

    isTraceabilityUsed(row): boolean {
        if (!row.transactSn) {
            return false;
        }
        if (!listNullOrEmpty(this.ncSerialCreateList)) {
            for (let i = 0; i < this.ncSerialCreateList.length; i++) {
                if (this.ncSerialCreateList[i].ncTransactSn == row.transactSn) {
                    return true;
                }
            }
        }
        return false;
    }

    loadTraceBySerialGrid(): void {
        this.traceBySerialGridConfig.set(this.getTraceBySerialGridConfig());
        this.loadTraceBySerialGridData();
    }

    loadTraceBySerialGridData() {
        if (this.workOrder) {
            this.traceBySerialGridData.set(this.traceBySerialGridData() ? this.traceBySerialGridData() : this.workOrderSerials);
        } else if (this.domain.getNcData().serialMaster) {
            this.traceBySerialGridData.set(this.domain.getNcData().serialMaster);
        } else {
            this.traceBySerialGridData.set(this.traceBySerialGridData() ? this.traceBySerialGridData() : []);
        }
        this.numberOfSn.set(this.traceBySerialGridData().length);
        this.disOkRemoveSerialBtn = this.numberOfSn() == 0;
    }

    getTraceBySerialGridConfig(): TipGridConfig<TraceableElementDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.traceBySerialGridContainer);
        gridConfig.columns = this.ncIdentificationService.getTraceBySerialGridColumns(this.lang());
        gridConfig.selection = {
            "mode":               'multiple',
            "showCheckBoxesMode": 'none'
        };
        gridConfig.height = 300;
        gridConfig.onEditingStart = (e) => {
            let currentRow = e.component.getRowIndexByKey(e.key);
            if (this.selectedRowIndex !== currentRow) {
                e.component.selectRows(e.key, false);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            //On grid data update this event is getting fired with null selected data
            if (e.selectedRowsData.length > 0) {
                let currentRow = e.component.getRowIndexByKey(e.selectedRowsData[0]);
                if (this.selectedRowIndex !== currentRow) {
                    e.component.saveEditData();
                    this.selectedRowIndex = e.component.getRowIndexByKey(e.selectedRowsData[0]);
                }
                this.traceBySerialGridSelectedData = e.selectedRowsData ? e.selectedRowsData.map((snElement) => {
                    return snElement.serialNumber;
                }) : [];
                this.traceBySerialGridSelectedDataByTransSn = e.selectedRowsData ? e.selectedRowsData.map((snElement) => {
                    return snElement.transactSn;
                }) : [];
            }
        };

        gridConfig.onContentReady = (e) => {
            if(this.traceBySerialGridData() && this.traceBySerialGridData().length > 0) {
                e.component.selectRowsByIndexes([0]);
                const firstSelected = e.component.getSelectedRowsData()[0];
                if (firstSelected) {
                    this.traceBySerialGridSelectedData = firstSelected.serialNumber;
                }
            }
        };

        return gridConfig;
    }

    columnValueChanged(e, fieldName): void {
        e.editorOptions.onValueChanged = (args) => {
            e.row.data[fieldName] = args.value ? args.value.toUpperCase() : null;
        };
    }

    getAssociatedWoGridConfig(): TipGridConfig<NcAssocWorkOrder> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.associatedWoListGridContainer);
        gridConfig.columns = this.ncIdentificationService.getAssociatedWoGridColumns(this.lang());
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 400;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.repaintGrid) { // grid isn't always loading showing all data
                this.repaintGrid = false;
                e.component.refresh();
            }
            this.selectWOGridRow(this.assocWoIndex);
        };
        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                this.assocWoIndex = e.component.getRowIndexByKey(e.selectedRowsData[0]);
                this.currentAssocWo = e.selectedRowsData[0];
                // Check if selected work order is the default one from identification tab
                this.isDefaultWorkOrderSelected.set(this.currentAssocWo.workOrder === this.ncRecord.workOrder);
            }
        };
        gridConfig.onRowRemoved = (e) => {
            this.assocWo = e.data;
            this.updateAssociatedWO(null, null);
        };

        return gridConfig;
    }

    populateNcSerialMaster(gridData: TraceableElementDTO[]): void {
        this.serialMasterList = [];
        for (let i = 0; i < gridData.length; i++) {
            this.createAndUpdateNcSerialMasterList(gridData[i].serialNumber,
                gridData[i].dateCode,
                gridData[i].heatCode,
                gridData[i].lotCode,
                gridData[i].quantity,
                gridData[i].transactSn);
        }
    }

    createAndUpdateNcSerialMasterList(serialNumber: string, dateCode: string, heatCode: string, lotCode: string, quantity: number, transactSn: number): void {
        let element: TraceableElementDTO = {
            "businessUnit":      this.userData.businessUnit,
            "transactSn":        transactSn ? transactSn : 0,
            "serialNumber":      serialNumber ? serialNumber : null,
            "dateCode":          dateCode ? dateCode : null,
            "heatCode":          heatCode ? heatCode : null,
            "lotCode":           lotCode ? lotCode : null,
            "quantity":          quantity ? quantity : 1,
            "modLinkTransactSn": null,
            "modLinkFrom":       null,
            "isSerialNumberTraceable": !isNullOrEmptyString(serialNumber) ? true : false
        };
        if (!this.serialMasterList || this.serialMasterList == null) {
            this.serialMasterList = [];
        }
        this.serialMasterList.push(element);
    }

    defaultAll(): void {
        if (!listNullOrEmpty(this.traceByLotGridData())) {
            for (let i = 0; i < this.traceByLotGridData().length; i++) {
                if (!listNullOrEmpty(this.ncSerialCreateList)) {
                    for (let j = 0; j < this.ncSerialCreateList.length; j++) {
                        if (this.ncSerialCreateList[j].ncTransactSn != this.traceByLotGridData()[i].transactSn) {
                            this.traceByLotGridData()[i].dateCode = this.defaultDateCode();
                            this.traceByLotGridData()[i].heatCode = this.defaultHeatCode();
                            this.traceByLotGridData()[i].lotCode = this.defaultLotCode();
                        }
                    }
                } else {
                    this.traceByLotGridData()[i].dateCode = this.defaultDateCode();
                    this.traceByLotGridData()[i].heatCode = this.defaultHeatCode();
                    this.traceByLotGridData()[i].lotCode = this.defaultLotCode();
                }
            }
        }
    }

    warningClickOk(): void {
        this.doFocus();
    }

    supplierEditUpdated(): void {
        this.updateSiteCode();
        this.dataModified();
    }

    updateSiteCode(lookUpArrayIsReady:boolean = false): void {
        this.ncRecord.siteCodeList = [];
        if (this.userData.restrictSupplier) {
            let ncSupplier = this.ncRecord.ncSupplier;
            for (var i in this.userData.supplierSiteCodeMap[ncSupplier]) {
                this.ncRecord.siteCodeList.push(this.userData.supplierSiteCodeMap[ncSupplier][i]);
            }
            if (lookUpArrayIsReady) {
                //Auto select the supplier if there is only one to select and then lock the field
                if (this.ncRecord.supplierList.length == 1 && this.ncRecord.siteCodeList.length == 1) {
                    this.ncRecord.siteCode = this.ncRecord.siteCodeList[0];
                    this.lookUpUIElementById.get("siteCode").isReadOnly = true;
                } else {
                    //Auto select default site code if there is multiple available in list
                    if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' && this.ncRecord.siteCodeList.indexOf(this.userData.restrictSupplierSite) > -1) {
                        this.ncRecord.siteCode = this.userData.restrictSupplierSite;
                    }
                }
            }
            //Clear the sitecode on supplier number change
            if (this.ncRecord.siteCodeList && this.ncRecord.siteCode && this.ncRecord.siteCodeList.indexOf(this.ncRecord.siteCode) < 0) {
                this.ncRecord.siteCode = "";
            }
            this.ncRecord.siteCodeList.sort();
        } else {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes(): void {
        if (this.ncRecord && this.ncRecord.ncSupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.ncRecord.ncSupplier
            };
            let tempSiteCode = this.ncRecord.siteCode;
            this.ncIdentificationService.validateSupplier(params).subscribe(data => {
                if (data.siteCodeList) {
					this.ncRecord.siteCodeList = data.siteCodeList;
				} else if (this.ncRecord.siteCode) {
					this.ncRecord.siteCodeList = [this.ncRecord.siteCode];
				} else {
					this.ncRecord.siteCodeList = [];
				}
				if (this.ncRecord.siteCodeList && this.ncRecord.siteCode && this.ncRecord.siteCodeList.indexOf(this.ncRecord.siteCode) < 0) {
					this.ncRecord.siteCode = "";
				}
                this.ncRecord.siteCodeList.sort();
                // Trigger TipQaUiSignalComponent's computed dropDownList to re-evaluate
                this.refreshDataSource.update(v => v + 1);
            });
        }
    }

    openNcSupplierFindForm(): void {
        this.supplierFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent): void {
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
        this.dataModified();
        this.ncRecord.ncSupplier = supplierRowData[0].supplierNumber;
        if (supplierRowData[0] && supplierRowData[0].siteCode) {
            this.ncRecord.siteCode = supplierRowData[0].siteCode;
        }
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.supplierEditUpdated();
    }

    changeState(): void {
        this.continueWithoutSaving.set(true);
        if (this.goingToStateWithoutSaving) {
            TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents()).then(() => {
                if (this.ncRecord.ncsn == null) {
                    this.domain.clear();
                }
                this.domain.isNcUpdating.set(false);
                this.dmWhereUsedDataChanged.set(false);
                this.domain.isNcCreating.set(false);
                this.domain.isNcCreateInit.set(false);
                if (this.ncRecord.ncsn) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                }
                setTimeout(() => {
                    this.navigate([this.goingToStateWithoutSaving], {});
                }, 100);
                this.ncRecord = this.ncData.ncRecord = lodash.cloneDeep(this.ncRecordOrig);
            });
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean | Promise<boolean> {
        if (this.ncRecord) {
            switch (eventType) {
                case "stateChange": {
                    if (transitionInfo) {

                        let goingToState = transitionInfo.goingToState;
                        if(!this.checkBeforeGoingToTestInspection(goingToState)) {
                            return false;
                        }

                        //Need to show warning when user wants to navigate to different screen without creating a NC
                        if (!this.isFromNcUIConfig() && (this.domain.isNcUpdating() || (this.domain.isNcCreating() && (this.ncRecord.ncsn == null || this.ncRecord.ncsn == undefined))) && !this.continueWithoutSaving()) {
                            this.goingToStateWithoutSaving = transitionInfo.goingToState;
                            if (transitionInfo.goingToState != transitionInfo.leavingState) {
                                // Return Promise to wait for user confirmation
                                return this.tipSharedService.messageDialogBoxService.show(this.lang().WARN_ON_NAVIGATION, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        this.changeState();
                                        return true; // Allow navigation after cleanup
                                    }
                                    return false; // Block navigation if user cancels
                                });
                            }
                            return false;
                            break;
                        }
                    }
                    super.cleanup();
                    let isFromSfeIp = this.domain.previousState && this.domain.previousState == "/sfeipinspectresult";
                    if (((!transitionInfo.goingToState.includes("/app/nonconformance") && !transitionInfo.goingToState.includes("/app/shopfloorexecution/sfenonconformance"))
                            || transitionInfo.goingToState.includes("/app/nonconformance/nclist") || transitionInfo.goingToState.includes("/app/shopfloorexecution/sfenonconformance/sfenclist"))
                        && this.ncRecord && this.ncRecord.ncsn > 0 && !isFromSfeIp) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        this.domain.stateToReturn = null;
                        this.domain.previousState = null;
                        this.domain.parentncsn = null;
                        this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
                    }
                    //this.domain.lockedByOther = false;
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    break;
                }
                case "tip:download":
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    super.cleanup();
                    if (this.ncRecord && this.ncRecord.ncsn > 0) {
                        this.saveNcDataToDb(true);
                        super.unlockNc(this.ncRecord.ncsn, true);
                        if (this.ncRecord) {
                            this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                        }
                    }
                    break;
            }
        }
        return true;
    }

    insertPartNumber(): void {
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    partInfoFromItemMaster(rec: ItemMasterDTO, modlink: boolean = false, flowableCustomElements?: NcCustomData[]): void {
        //dont fill buyer if coming from RI and buyer is already entered
        if (!modlink || this.isNullOrEmpty(this.ncRecord.ncBuyer)) {
            this.ncRecord.ncBuyer = rec.partBuyer;
        }
        if (!listNullOrEmpty(flowableCustomElements) && this.allowItemMastertoFlowdata) {
            this.flowItemMasterCustomDataToNcRec(flowableCustomElements);
        }
        if ((this.stateParams.fromModule == "IP") && modlink) {
            if (!this.ncRecord.ncPn && rec.partNumber) {
                this.setNcPn(rec.partNumber);
            }
            this.ncRecord.ncPnDesc = this.ncRecord.ncPnDesc ? this.ncRecord.ncPnDesc : rec.partDesc;
            this.ncRecord.planner = this.ncRecord.planner ? this.ncRecord.planner : rec.partPlanner;
            if (!this.ncRecord.workOrder && !this.ncRecord.ncRecNum && !this.ncRecord.ncPo) {
                this.ncRecord.ncPnRev = this.ncRecord.ncPnRev ? this.ncRecord.ncPnRev : rec.partRevision;
            }
            this.ncRecord.ncCommodity = this.ncRecord.ncCommodity ? this.ncRecord.ncCommodity : rec.commRefNum;
            this.ncRecord.ncModelNumber = this.ncRecord.ncModelNumber ? this.ncRecord.ncModelNumber : rec.modelNumber;
            this.ncRecord.ncPartCriticality = this.ncRecord.ncPartCriticality ? this.ncRecord.ncPartCriticality : rec.partCriticalityCode;
            this.ncRecord.partFamily = this.ncRecord.partFamily ? this.ncRecord.partFamily : rec.partFamily;
            this.ncRecord.mslLevel = this.ncRecord.mslLevel ? this.ncRecord.mslLevel : rec.mslLevel;
            this.ncRecord.unitOfMeasure = this.ncRecord.unitOfMeasure ? this.ncRecord.unitOfMeasure : rec.unitOfMeasure;
            this.ncRecord.productGroup = this.ncRecord.productGroup ? this.ncRecord.productGroup : rec.prodGroup;
            this.ncRecord.productSubgroup = this.ncRecord.productSubgroup ? this.ncRecord.productSubgroup : rec.productSubgroup;
            this.ncRecord.ncDrawNum = this.ncRecord.ncDrawNum ? this.ncRecord.ncDrawNum : rec.drawingNumber;
            this.ncRecord.ncPnCost = this.ncRecord.ncPnCost ? this.ncRecord.ncPnCost : rec.partStdCost;
        } else {
            this.setNcPn(rec.partNumber);
            this.ncRecord.ncPnDesc = rec.partDesc;
            this.ncRecord.planner = rec.partPlanner;
            /**
             * Only if there is no workorder or receiver number or PO
             */
            if (!this.ncRecord.workOrder && !this.ncRecord.ncRecNum && !this.ncRecord.ncPo) {
                this.ncRecord.ncPnRev = rec.partRevision;
            }
            this.ncRecord.ncCommodity = rec.commRefNum;
            this.ncRecord.ncModelNumber = rec.modelNumber;
            this.ncRecord.ncPartCriticality = rec.partCriticalityCode;
            this.ncRecord.partFamily = rec.partFamily;
            this.ncRecord.mslLevel = rec.mslLevel;
            this.ncRecord.unitOfMeasure = rec.unitOfMeasure;
            this.ncRecord.productGroup = rec.prodGroup;
            this.ncRecord.productSubgroup = rec.productSubgroup;
            this.ncRecord.ncDrawNum = rec.drawingNumber;
            this.ncRecord.ncPnCost = rec.partStdCost;
        }
        this.setPartExtendedCost();
        this.serialPattern.set(rec.patternNumber? rec.patternNumber : "");
        this.setFactoryCode(rec.factoryCode);
        this.dmWhereUsedDataChanged.set(true);
        this.refreshDataSource.update(v => v + 1);
    }

    setFactoryCode(factoryCode): void {
        if (!this.isNcPopulatedFromRI() && !this.isNcPopulatedFromIP() && this.isNullOrEmpty(this.ncRecord.ncFactoryCode)) {
            this.ncRecord.ncFactoryCode = factoryCode;
            this.locationFactoryWorkCenterChanged();
        }
    }

    flowItemMasterCustomDataToNcRec(flowableCustomElementsData: NcCustomData[]): void {
        flowableCustomElementsData = flowableCustomElementsData.filter(customElement => this.customDataDivArray().includes(customElement.elementId));
        this.assignCustomDataToElement(flowableCustomElementsData, false, "G", true);
    }

    partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent): void {
        if (!listNullOrEmpty(selectedRow) && selectedRow[0]) {
            this.partInfoFromItemMaster(selectedRow[0] as ItemMasterDTO);
        }
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.partNumberChanged();
    }

    insertPoNumber(): void {
        this.poNumberFindForm.loadComponent().then(element => {
            element.showFindForm(this, false);
        });
    }

    poNumberFindFormGridClickOK(selectedRow: PoNumberFindFormEvent): void {
        this.ncRecord.ncPo = selectedRow[0].poNumber;
        this.ncRecord.ncLn = selectedRow[0].poLine;
        this.ncRecord.releaseNum = selectedRow[0].releaseNum;
        this.lookUpPO();
        if(selectedRow[0].partNumber && selectedRow[0].partNumber !== this.ncRecord.ncPn){
            this.setNcPn(selectedRow[0].partNumber);
            this.dmWhereUsedDataChanged.set(true);
        }
        if(selectedRow[0].supplier && selectedRow[0].supplier !== this.ncRecord.ncSupplier){
            this.ncRecord.ncSupplier = selectedRow[0].supplier;
        }
     //   this.ncRecord.ncSiteCode =
        if(selectedRow[0].siteCode){
            this.ncRecord.siteCode = selectedRow[0].siteCode;
            this.updateSiteCode();
        }
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
        this.loadPartNumberDetails(this.ncRecord.ncPn);
        this.updateSupplierAndSiteCodeField(false, selectedRow[0]);
    }

    openToolNumberFindForm() {
        this.assetNumberFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        this.ncRecord.ncToolNum = rows?.selectedRows[0].toolNum;
        this.ncRecord.ncToolDesc = rows?.selectedRows[0].toolNumDesc;
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    lookUpAssetNumber(): void {
        let assetNumber = lodash.get(this, "ncRecord.ncToolNum", null);
        if (!isNullOrEmpty(assetNumber)) {
            let params: FindFormAssetNumberRequestDTO = {
                "toolNum":      assetNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.findAssetNumberList(params).subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (!listNullOrEmpty(data.gtMasterList)) {
                    this.populateAssetRelatedFields(data.gtMasterList[0]);
                } else {
                    this.populateAssetRelatedFields({});
                }
            });
        } else {
            this.populateAssetRelatedFields({});
        }
    }

    populateAssetRelatedFields(assetRecord): void {
        if (this.ncRecord) {
            this.ncRecord.ncToolDesc = assetRecord.toolNumDesc;
            this.dataModified();
        }
    }

    openCommodityFindForm(): void {
        this.commodityFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    commodityFindFormGridClickOK(rows: CommodityFindFormEvent): void {
        this.ncRecord.ncCommodity = rows[0].commRefNum;
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    openModelNumberFindForm(): void {
        this.modelNumberFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    modelNumberFindFormGridClickOK(row: ModelNumberFindFormEvent): void {
        this.ncRecord.ncModelNumber = row[0].modelNumber;
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    openCustomerFindForm(): void {
        this.customerFindForm.loadComponent().then(element => {
            element.showFindForm(null, false);
        });
    }

    customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent): void {
        this.ncRecord.customerNumber = selectedRow[0].customer;
        this.ncRecord.customerName = selectedRow[0].customerName;
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    openNcReceiverFindForm(): void {
        this.receiverFindForm.loadComponent().then(element => {
            element.showFindForm(this, null, false, this.ncRecord.ncSupplier, this.ncRecord.siteCode)
        });
    }

    receiverFindFormGridClickOK(row: ReceiverFindFormEvent): void {
        let selectedRow = row[0];
        if (!this.addNewReceiversFlag) {
            this.ncRecord.ncRecNum = selectedRow.receiverNum;
            this.ncRecord.ncLotQty = selectedRow.lotQty;
            this.setNcPn(selectedRow.partNumber);
            this.dmWhereUsedDataChanged.set(true);
            this.ncRecord.ncPnRev = selectedRow.partRevision;
            this.ncRecord.ncLn = selectedRow.lineNumber;
            this.ncRecord.ncPo = selectedRow.poNumber ? selectedRow.poNumber.toUpperCase() : selectedRow.poNumber;
            this.ncRecord.releaseNum = selectedRow.releaseNum;
            this.ncRecord.ncProject = selectedRow.wdsProject;
            this.ncRecord.ncCommodity = selectedRow.commRefNum;
            this.ncRecord.ncSupplier = selectedRow.supplier;
            this.ncRecord.siteCode = selectedRow.siteCode;
            this.ncRecord.ncModelNumber = selectedRow.modelNumber;
            this.ncRecord.ncPartCriticality = selectedRow.partCriticalityCode;
            this.ncRecord.ncBuyer = selectedRow.partBuyer;
            this.ncRecord.planner = selectedRow.planner;
            this.ncRecord.ncPnDesc = selectedRow.partDesc;
            this.ncRecord.customerNumber = selectedRow.customerNumber;
            populateCustomerName(this.ncRecord, this.angularDataService);
            this.loadedRecNum = this.ncRecord.ncRecNum;
            if (this.ncRecord.ncFactoryCode != selectedRow.factoryCode) {
                this.ncRecord.ncFactoryCode = selectedRow.factoryCode;
                this.locationFactoryWorkCenterChanged();
            }
            this.updateSiteCode();
            // Flow over custom elements from receiver first, then part number if needed
            this.handleFlowableCustomElementFromReceiver(selectedRow);
            this.loadPartNumberDetails(this.ncRecord.ncPn);
            // Trigger OnPush change detection for tip-qa-ui-signal components
            this.refreshDataSource.update(v => v + 1);
            this.dataModified();
        } else {
            this.addNewAssociatedReceivers(selectedRow);
        }
        this.doLockedLotQty();
    }

    lookUpReceiver(): void {
        if (this.ncRecord && this.ncRecord.ncRecNum && this.loadedRecNum !== this.ncRecord.ncRecNum) {
            let params = {
                "receiverNumber":  this.ncRecord.ncRecNum,
                "businessUnit":    this.ncRecord.businessUnit || this.userData.businessUnit,
                "isNotTraceble":   false,
                "isSerialized":    false,
                "isLotControlled": false
            };

            this.tipSharedService.angularDataService.findReceiverList( params ).subscribe( data =>{
                if ( data.message ) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if(data.receiverList && data.receiverList.length > 0) {
                    let receiverData = data.receiverList[0];
                    this.ncRecord.ncRecNum = receiverData.receiverNum;
                    this.ncRecord.ncLotQty = receiverData.lotQty;
                    this.setNcPn(receiverData.partNumber);
                    this.dmWhereUsedDataChanged.set(true);
                    this.ncRecord.ncPnRev = receiverData.partRevision;
                    this.ncRecord.ncLn = receiverData.lineNumber;
                    this.ncRecord.ncPo = receiverData.poNumber ? receiverData.poNumber.toUpperCase() : receiverData.poNumber;
                    this.ncRecord.releaseNum = receiverData.releaseNum;
                    this.ncRecord.ncProject = receiverData.wdsProject;
                    this.ncRecord.ncCommodity = receiverData.commRefNum;
                    this.ncRecord.ncSupplier = receiverData.supplier;
                    this.ncRecord.siteCode = receiverData.siteCode;
                    this.ncRecord.ncModelNumber = receiverData.modelNumber;
                    this.ncRecord.ncPartCriticality = receiverData.partCriticalityCode;
                    this.ncRecord.ncBuyer = receiverData.partBuyer;
                    this.ncRecord.planner = receiverData.planner;
                    this.ncRecord.ncPnDesc = receiverData.partDesc;
                    this.ncRecord.customerNumber = receiverData.customerNumber;
                    populateCustomerName(this.ncRecord, this.angularDataService);
                    if (this.ncRecord.ncFactoryCode != receiverData.factoryCode) {
                        this.ncRecord.ncFactoryCode = receiverData.factoryCode;
                        this.locationFactoryWorkCenterChanged();
                    }
                    this.updateSiteCode();
                    // Flow over custom elements from receiver first, then part number if needed
                    this.handleFlowableCustomElementFromReceiver(receiverData);
                    this.loadPartNumberDetails(this.ncRecord.ncPn);
                    // Lock Supplier/Site Code fields — receiver is a supplier source, same as PO
                    this.setSupplierAndSiteCodeReadOnly();
                }
                this.loadedRecNum = this.ncRecord.ncRecNum;
            } );
        } else if (this.ncRecord && !this.ncRecord.ncRecNum && this.loadedRecNum) {
            // Receiver was cleared - reset tracking and re-evaluate supplier/site code lock state
            this.loadedRecNum = null;
            if (!this.ncRecord.ncPo) {
                // Neither Receiver nor PO populated - clear and unlock supplier/site code
                this.updateSupplierAndSiteCodeField();
            } else {
                // PO is still set - just refresh read-only state (PO keeps fields locked)
                this.setSupplierAndSiteCodeReadOnly();
            }
            this.refreshDataSource.update(v => v + 1);
        }
    }

    openLocationForm(): void {
        this.locationFormFrom = "currentPhysAccountability";
        this.locationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    openWorkOrderFindForm(): void {
        this.addingAssociatedWO = false;
        this.associatedWorkOrders = this.getAssociatedWorkOrderStrings();
        this.workOrderFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    selectWorkOrderFind(selectedRow: WorkOrderFindFormEvent): void {
        if (this.addingAssociatedWO) {
            this.addNewAssociatedWO(selectedRow);
        } else {
            this.ncRecord.workOrder = selectedRow.workOrder;
            this.ncRecord.ncPriority = selectedRow.priorityRating;
            this.ncRecord.dueDate = (selectedRow.schCompleteDate ? frmtDateToDate(selectedRow.schCompleteDate) : null);
            // Trigger OnPush change detection for tip-qa-ui-signal components
            this.refreshDataSource.update(v => v + 1);
            this.workOrderModified();
        }
        this.doLockedLotQty();
    }

    openLoginIdFindForm(): void {
        this.loginIdFormType = "workSuperVisor";
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent): void {
        if (this.loginIdFormType == "workSuperVisor") {
            this.ncRecord.workSupervisor = rows[0].loginId;
        } else if (this.loginIdFormType == "owner") {
            this.ncRecord.owner = rows[0].loginId;
            this.isOwnerValid = true;
        }
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    openLocationFindForm(): void {
        this.locationFormFrom = "iden";
        this.locationFindForm.loadComponent().then(element => {
            let findFormParams = {
                "moduleType":               "NC",
                "contract":                 this.ncRecord.ncContract,
                "useContractToLocation":    this.ncType.useContractToLocation
            };
            element.showFindForm(findFormParams);
        });
    }

    locationFindFormGridClickOK(selectedRow: LocationFindFormEvent): void {
        if (this.locationFormFrom == "iden") {
            this.ncRecord.ncLocation = selectedRow[0].locateCode;
            // Trigger OnPush change detection for tip-qa-ui-signal components
            this.refreshDataSource.update(v => v + 1);
            this.dataModified();
        } else if (this.locationFormFrom == "currentPhysAccountability") {
            this.currentPhysAccountability.ncLocation = selectedRow[0].locateCode;
        }
        this.locationFormFrom = "";
        this.locationFactoryWorkCenterChanged();
    }

    openBinLocationFindForm(): void {
        this.binLocationFindForm.loadComponent().then(element => {
            // Pass location code to filter bin locations based on USE_LOC_TO_BIN_LOC_REL
            element.locationCode = this.ncRecord.ncLocation;
            element.showFindForm();
        });
    }

    binLocFindFormGridClickOK(selectedRows: BinLocationFindFormEvent): void {
        if (selectedRows && selectedRows[0]) {
            this.ncRecord.binLocationCode = selectedRows[0].binLocationCode;
            // Trigger OnPush change detection for tip-qa-ui-signal components
            this.refreshDataSource.update(v => v + 1);
            this.dataModified();
        }
    }

    openProcessCodeFindForm(): void {
        let params = { "name": "ncIdentification" }
        this.processFindForm.loadComponent().then(element => {
            element.showFindForm(params);
        });
    }

    processCodeFindFormGridClickOK(selectedRow: ProcessFindFormEvent): void {
        this.ncRecord.processCode = selectedRow[0].processCode;
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    openProgramFindForm(): void {
        this.programFindForm.loadComponent().then(element => {
            let findFormParams = {
                "moduleType":           "NC",
                "useContractToProgram": this.ncType.useContractToProgram,
                "contract":             this.ncRecord.ncContract,
                "useProjectToProgram":  this.ncType.useProjectToProgram,
                "project":              this.ncRecord.ncProject};
            element.showFindForm(findFormParams);
        });
    }

    programFindFormGridClickOK(selectedRow: ProgramFindFormEvent): void {
        this.ncRecord.ncProgramcode = selectedRow[0].programCode;
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    openOperationFindForm(): void {
        this.operationFindFormParams = {
            "appliesTo":                ["APPLIES_TO_NC"],
            "unsetAll":                 true,
            "useFactoryToOperation":    this.ncType.useFactoryToOperation,
            "filterOpcodeFindForm":     this.ncType.filterOpcodeFindForm,
            "factory":                  this.ncRecord.ncFactoryCode,
            "workOrder":                 this.ncRecord.workOrder
        };
        this.operationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    selectOperationFind(selectedRow: OperationFindFormEvent): void {
        if (selectedRow && selectedRow[0]) {
            if (selectedRow[0].appliesToNc == 'T') {
                this.ncRecord.operationCode = selectedRow[0].operationCode;
                // Trigger OnPush change detection for tip-qa-ui-signal components
                this.refreshDataSource.update(v => v + 1);
                this.dataModified();
            } else {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_NC'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    operationCodeBlurred(): void {
        if (this.ncRecord.operationCode && this.ncType.operValidate && this.ncType.operValidate != 'O') {
            let params: OperationCodeRequestDTO = {
                "operation":    this.ncRecord.operationCode,
                "businessUnit": this.userData.businessUnit
            };
            this.ncIdentificationService.getOperation(params).subscribe(data => {
                if (data && data.operationCode && data.appliesToNc != 'T') {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_NC'), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        super.doFocus("operationCode");
                    });
                }
            });
        }
    }

    openSupPartFindForm(): void {
        this.focusId = 'ncSupPn';
        this.alternateFindForm.loadComponent().then(element => {
            element.showFindForm(false, this.ncRecord.ncPn);
        });
    }

    openMfgPartFindForm(): void {
        this.focusId = 'mfgPartNumber';
        this.alternateFindForm.loadComponent().then(element => {
            element.showFindForm(false, this.ncRecord.ncPn);
        });
    }

    alternatePartGridClickOK(selectedRow: AlternatePartFindFormEvent): void {
        if (this.focusId == 'ncSupPn') {
            this.ncRecord.ncSupPn = selectedRow[0].supplierPartNumber;
            // Trigger OnPush change detection for tip-qa-ui-signal components
            this.refreshDataSource.update(v => v + 1);
            this.dataModified();
        } else if (this.focusId == 'mfgPartNumber') {
            this.ncRecord.mfgPartNumber = selectedRow[0].mfgPartNumber;
            // Trigger OnPush change detection for tip-qa-ui-signal components
            this.refreshDataSource.update(v => v + 1);
            this.dataModified();
        }
    }

    openFactoryFindForm(): void {
        this.factoryFindForm.loadComponent().then(element => {
            element.showFindForm("NC", false, this.ncType.useLocationFactoryRel == "T" ? this.ncRecord.ncLocation : null);
        });
    }

    factoryFindFormGridClickOK(selectedRow: FactoryFindFormEvent): void {
        this.ncRecord.ncFactoryCode = selectedRow[0].factoryCode;
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    openProductGroupFindForm(): void {
        this.productGroupFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    productGroupFindFormGridClickOK(selectedRow: ProductGroupFindFormEvent): void {
        this.ncRecord.productGroup = selectedRow[0].productGroup;
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    openProductSubGroupFindForm(): void {
        this.productSubGroupFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    productSubGroupFindFormGridClickOK(selectedRow: ProductSubGroupFindFormEvent): void {
        this.ncRecord.productSubgroup = selectedRow[0].productSubgroup;
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    openWorkCenterFindForm(): void {
        this.workCenterFindForm.loadComponent().then(element => {
            element.showFindForm(false, this.ncType.useLocationWorkCenterRel == "T" ? this.ncRecord.ncLocation : null);
        });
    }

    workCenterFindFormGridClickOK(selectedRow: WorkCenterFindFormEvent): void {
        this.ncRecord.workCenter = selectedRow[0].workCenter;
        this.ncRecord.workCenterDesc = selectedRow[0].wcDesc;
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    openProjectFindForm(): void {
        let findFormParams = {
            "useProgramToProject":  this.ncType.useProgramToProject,
            "programCode":          this.ncRecord.ncProgramcode
        }
        this.projectFindFormComponent.loadComponent().then(element => {
            element.showFindForm(findFormParams, false);
        });
    }

    projectFindFormGridClickOK(selectedRow: ProjectFindFormEvent): void {
        this.populateProjectRelatedFields(selectedRow[0]);
    }

    lookUpProject(): void {
        let project = lodash.get(this, "ncRecord.ncProject", null);
        if (!this.isNullOrEmpty(project)) {
            let params: FindFormProjectListRequestDTO = {
                "project":      project,
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.getProjectList(params).subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (!listNullOrEmpty(data.projectList)) {
                    this.populateProjectRelatedFields(data.projectList[0]);
                } else {
                    this.populateProjectRelatedFields({});
                }
            });
        } else {
            this.populateProjectRelatedFields({});
        }
    }

    populateProjectRelatedFields(projectRecord: GProject): void {
        if (this.ncRecord) {
            this.ncRecord.ncProject = projectRecord.project;
            this.ncRecord.ncProjectDesc = projectRecord.projectDesc;
            if (projectRecord.contract) {
                this.ncRecord.ncContract = projectRecord.contract;
                this.ncRecord.ncPriority = projectRecord.priorityRating;
            }
            // Trigger OnPush change detection for tip-qa-ui-signal components
            this.refreshDataSource.update(v => v + 1);
            this.dataModified();
        }
    }

    openContractFindForm(): void {
        this.contractFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    contractFindFormGridClickOK(selectedRow: ContractFindFormEvent): void {
        this.ncRecord.ncContract = selectedRow[0].contract;
        if (selectedRow[0].project) {
            this.ncRecord.ncProject = selectedRow[0].project;
            this.ncRecord.ncProjectDesc = selectedRow[0].projectDesc;
        }
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    openStepOrderFindForm(): void {
        this.domain.stepOrderOkClick = this.stepOrderFindFormGridClickOK.bind(this);
        this.domain.stepOrderFindForm.loadComponent().then(element => {
            element.showFindForm(this.ncRecord.workOrder, this.ncRecord.operationCode);
        });
    }

    stepOrderFindFormGridClickOK(selectedRow: StepOrderFindFormEventType): void {
        if (!listNullOrEmpty(selectedRow) && selectedRow[0].workOrder) {
            this.ncRecord.stepOrder = selectedRow[0].stepOrder;
            this.ncRecord.operationCode = selectedRow[0].operationCode;
            this.ncRecord.stepOrderSub = selectedRow[0].stepOrderSub;
            this.stepQty = selectedRow[0].stepQty;
            // Trigger OnPush change detection for tip-qa-ui-signal components
            this.refreshDataSource.update(v => v + 1);
            this.checkNcQuantity();
            this.dataModified();
        }
    }

    drilldownAuthor(): void {
        this.showInfoDrillDown(this.lang().AUTHOR, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.ncRecord.ncInspector,
                businessUnit: this.ncRecord.businessUnit
            });
    }

    drilldownSupervisor(): void {
        this.showInfoDrillDown(this.lang().WORK_SUPERVISOR, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.ncRecord.workSupervisor,
                businessUnit: this.ncRecord.businessUnit
            });
    }

    drilldownBuyer(): void {
        this.showInfoDrillDown(this.lang().PART_BUYER, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.BUYER,
                drilldownValue: this.ncRecord.ncBuyer,
                businessUnit: this.ncRecord.businessUnit
            });
    }

    drilldownPlanner(): void {
        this.showInfoDrillDown(this.lang().PART_PLANNER, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.PLANNER,
                drilldownValue: this.ncRecord.planner,
                businessUnit: this.ncRecord.businessUnit
            });
    }

    phyAccDrilldownCheckedInBy(): void {
        this.showInfoDrillDown(this.lang().CHECKED_OUT_BY, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.currentPhysAccountability.checkedOutBy,
                businessUnit: this.ncRecord.businessUnit
            });
    }

    phyAccDrilldownCheckOutBy(): void {
        this.showInfoDrillDown(this.lang().CHECKED_IN_BY, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.currentPhysAccountability.checkedInBy,
                businessUnit: this.ncRecord.businessUnit
            });
    }

    phyAccDrilldownReleaseBy(): void {
        this.showInfoDrillDown(this.lang().RELEASED_BY, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.currentPhysAccountability.releasedBy,
                businessUnit: this.ncRecord.businessUnit
            });
    }

    openAssociatedReceiverModal(): void {
        if (this.lookUpUIElementById.get("ncRecNum").isAddButtonEnable) {
            if (this.ncRecord && this.ncRecord.ncsn > 0 && this.ncRecord.businessUnit && this.ncRecord.ncRecNum) {
                this.currentAssocReceiver = {};
                this.currentAssocReceiver.receiverNum = null;
                showModal("#associatedReceiverModal");
                this.associatedReceiversGridConfig.set(this.getAssociatedReceiversGridConfig());
                this.getAssociatedReceivers();
            }
        }
    }

    getAssociatedReceivers(): void {
        let params: SaveMultipleReceiverForNcRequestDTO = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.ncRecord.businessUnit
        };
        this.ncIdentificationService.getNcMutipleReceivers(params).subscribe(data => {
            if (data.message) {
                hideModal("#associatedReceiverModal");
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.ncMutipleReceiversList) {
                    this.associatedReceiversGridData.set(data.ncMutipleReceiversList);
                    this.currentAssocReceiver = this.associatedReceiversGridData()[0];
                } else {
                    this.associatedReceiversGridData.set([]);
                }

                this.injectPrimaryReceiverAndSort();

                this.currentAssocReceiver = this.associatedReceiversGridData()[0];
                this.isPrimaryReceiverSelected.set(this.currentAssocReceiver?.receiverNum === this.ncRecord?.ncRecNum);
            }
        });
    }

    getAssociatedReceiversGridConfig(): TipGridConfig<SaveMultipleReceiverForNcRequestDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.associatedReceiversGridContainer);
        gridConfig.columns = this.ncIdentificationService.getAssociatedReceiversGridColumns(this.lang());
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'virtual'};
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            this.selectReceiverRowFromList(e);
        };
        gridConfig.onRowRemoved = (e) => {
            this.saveReceiversData();
            this.selectReceiverRowFromList(e);
            //On grid data update this event is getting fired with null selected data
        };

        gridConfig.onRowClick = (e) => {
            this.currentAssocReceiver = e.data;
            this.isPrimaryReceiverSelected.set(this.currentAssocReceiver?.receiverNum === this.ncRecord?.ncRecNum);
        };

        return gridConfig;
    }

    selectReceiverRowFromList(e): void {
        let dataGrid = this.associatedReceiversGrid()?.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length == 0) {
            e.component.selectRowsByIndexes(0);
            this.currentAssocReceiver = e.component.getSelectedRowsData(0)[0];
        }
    }

    addNewReceivers(): void {
        hideModal("#associatedReceiverModal");
        this.addNewReceiversFlag = true;
        this.receiverFindForm.loadComponent().then(element => {
            element.showFindForm(this, null, false, this.ncRecord.ncSupplier, this.ncRecord.siteCode)
        });
    }

    addNewAssociatedReceivers(selectedRowReceiver: RiRecord): void {
        if (selectedRowReceiver) {
            if (!this.checkForDuplicateReceiverData(selectedRowReceiver)) {
                this.addNewReceiversFlag = false;
                hideModal("#receiverQuery");
                showModal("#associatedReceiverModal");
                let associatedGridRow: RiRecord = {};
                associatedGridRow.ncMultipleReceiversPk = 0;
                associatedGridRow.ncsn = this.ncRecord.ncsn;
                associatedGridRow.addedReceiverQty = null;
                associatedGridRow.receiverNum = selectedRowReceiver.receiverNum;
                associatedGridRow.partNumber = selectedRowReceiver.partNumber;
                associatedGridRow.poNumber = selectedRowReceiver.poNumber;
                associatedGridRow.lineNumber = selectedRowReceiver.lineNumber;
                associatedGridRow.businessUnit = selectedRowReceiver.businessUnit;
                associatedGridRow.releaseNum = selectedRowReceiver.releaseNum;
                associatedGridRow.wdsProject = selectedRowReceiver.wdsProject;
                associatedGridRow.supplier = selectedRowReceiver.supplier;
                associatedGridRow.inspBy = selectedRowReceiver.inspBy;
                associatedGridRow.dateRec = selectedRowReceiver.dateRec;
                associatedGridRow.dateInsp = selectedRowReceiver.dateInsp;
                associatedGridRow.dueDate = selectedRowReceiver.dueDate;
                associatedGridRow.dateCompleted = selectedRowReceiver.dateCompleted;
                associatedGridRow.lotQty = selectedRowReceiver.lotQty;
                associatedGridRow.isSerialized = selectedRowReceiver.isSerialized;
                associatedGridRow.isLotControlled = selectedRowReceiver.isLotControlled;
                associatedGridRow.isLotAndSerialized = selectedRowReceiver.isLotSerial == "T";

                this.newlyAddedReceiverRow = associatedGridRow;
                this.associatedReceiversGridData.set([...this.associatedReceiversGridData(), associatedGridRow]);

                if (this.ncRecord.ncSerials == "F" && this.ncRecord.ncLotControlled == "F") {
                    if (this.ncType.adjustNcQtyToRiQty == "F") {
                        this.addRecQtyToNcMessage.set(this.lang().ADD_QTY_TO_NC);
                        this.recQty.set(0);
                        showModal("#addRecQtyModal");
                    } else {
                        associatedGridRow.addedReceiverQty = associatedGridRow.lotQty;
                        this.saveReceiversData();
                    }
                } else {
                    if (this.ncType.autoAllocateRiSnTrace == "F") {
                        this.openAllocateDeallocateReceiverModal();
                    } else {
                        this.autoAllocateReceiverTracebility();
                    }
                }
            } else {
                showModal("#associatedReceiverModal");
            }
        }
    }

    checkForDuplicateReceiverData(selectedRowReceiver: RiRecord): boolean {
        let duplicateReceiverExist = false;
        for (let i = 0; i < this.associatedReceiversGridData().length; i++) {
            if (this.associatedReceiversGridData()[i].receiverNum == selectedRowReceiver.receiverNum) {
                duplicateReceiverExist = true;
                break;
            }
        }
        return duplicateReceiverExist;
    }

    deleteReceiver(): void {
        let dataGrid = this.associatedReceiversGrid()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows && selectedRows.length > 0) {
            if (selectedRows[0].receiverNum === this.ncRecord.ncRecNum) {
                return;
            }
            let rowKeys = dataGrid.getSelectedRowKeys();
            lodash.forEach(rowKeys, (row) => {
                let rIndex = dataGrid.getRowIndexByKey(row);
                dataGrid.deleteRow(rIndex);
            });
        }
    }

    saveReceiversData(): void {
        let nonconform = lodash.cloneDeep(this.ncRecord);
        this.changeDatesToDbCompatibleFormat(nonconform);
        let ncMultipleReceiverList = [];
        for (let i = 0; i < this.associatedReceiversGridData().length; i++) {
            // Skip the primary receiver — it's the main NC record's receiver, stored on NONCONFORM.RECEIVER_NUM, NOT in NC_MULTIPLE_RECEIVERS
            if (this.associatedReceiversGridData()[i].receiverNum === this.ncRecord.ncRecNum
                && this.associatedReceiversGridData()[i].ncMultipleReceiversPk === 0) {
                continue;
            }
            let ncMutipleReceivers: NcMultipleReceivers = {
                "ncMultipleReceiversPk": this.associatedReceiversGridData()[i].ncMultipleReceiversPk,
                "ncsn":                  this.associatedReceiversGridData()[i].ncsn,
                "receiverNum":           this.associatedReceiversGridData()[i].receiverNum,
                "poNumber":              this.associatedReceiversGridData()[i].poNumber,
                "lineNumber":            this.associatedReceiversGridData()[i].lineNumber,
                "businessUnit":          this.associatedReceiversGridData()[i].businessUnit,
                "addedReceiverQty":      this.associatedReceiversGridData()[i].addedReceiverQty,
                "releaseNum":            this.associatedReceiversGridData()[i].releaseNum,
                "lotQty":                this.associatedReceiversGridData()[i].lotQty
            };
            ncMultipleReceiverList.push(ncMutipleReceivers);
        }
        let params: SaveMultipleReceiverForNcRequestDTO = {
            "ncMultipleReceiverList": ncMultipleReceiverList,
            "ncsn":                   this.ncRecord.ncsn,
            "businessUnit":           this.ncRecord.businessUnit,
            "ncRecord":               nonconform
        };
        this.ncIdentificationService.saveNcMutipleReceivers(params).subscribe(data => {
            this.refreshAssociatedReceiverGridData(data);
        });
    }

    addReceiverQtyToNcClickOk(): void {
        this.recQtyWarningShow.set(false);
        let dataGrid = this.associatedReceiversGrid()?.getGridInstance();
        dataGrid.selectRows([this.newlyAddedReceiverRow], false);
        let selectedRowData = dataGrid.getSelectedRowsData()[0];
        if (this.recQty() > 0 && selectedRowData.lotQty >= this.recQty()) {
            selectedRowData.addedReceiverQty = this.recQty();
            hideModal("#addRecQtyModal");
            this.saveReceiversData();
        } else {
            this.recQtyWarningShow.set(true);
        }
    }

    openAllocateDeallocateReceiverModal(): void {
        if (this.newlyAddedReceiverRow.isLotControlled == "T" || this.newlyAddedReceiverRow.isSerialized == "T" || this.newlyAddedReceiverRow.isLotAndSerialized) {
            this.tracebilityMode = 'RI';
            let params: GetReceiverTracebilityRequestDTO = {
                "businessUnit":       this.newlyAddedReceiverRow.businessUnit,
                "receiverNum":        this.newlyAddedReceiverRow.receiverNum,
                "isLotControlled":    this.newlyAddedReceiverRow.isLotControlled == "T",
                "isSerialized":       this.newlyAddedReceiverRow.isSerialized == "T",
                "isLotAndSerialized": this.newlyAddedReceiverRow.isLotAndSerialized
            };
            this.ncIdentificationService.getReceiverTracebility(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (!listNullOrEmpty(data.receiverTraceabilityList)) {
                        showModal("#allocateDeallocateTraceableGridModal");
                        this.traceGridConfig.set(this.getTraceableGridConfig(this.tracebilityMode, this.traceGridContainer));
                        this.assignGridConfig.set(this.getTraceableGridConfig(this.tracebilityMode, this.assignGridContainer));
                        this.assignGridData.set(data.receiverTraceabilityList);
                        this.traceGridData.set([]);
                    } else {
                        this.assignGridData.set([]);
                        this.traceGridData.set([]);
                        this.associatedReceiversGridData.set(this.associatedReceiversGridData().filter(r => r !== this.newlyAddedReceiverRow));
                        this.tipSharedService.messageDialogBoxService.show(this.lang().TRACEABLE_ELEMENTS_CANNOT_BE_ADDED_WITH_ONLY_PARTIAL_SERIAL_NUMBER_ASSIGNMENT, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
            });
        }
    }
    // for WO serial number modal
    inputSerial(): void {
        var found = false;
        let foundOpts = [];
        for (var i = 0; i < this.selectedSerials().length; i++) {
            if (this.selectedSerials()[i] == this.inputAssignedSerial()) {
                found = true;
                foundOpts.push(this.selectedSerials()[i]);
                this.manageAssignedUnassignedSerials(this.assignGridData(), this.assignGridDataIndexMap, this.traceGridData(), this.traceGridDataIndexMap, foundOpts);
                this.inputAssignedSerial.set("");
                break;
            }
        }
        if (found == false) {
            for (i = 0; i < this.unassignedSerials().length; i++) {
                if (this.unassignedSerials()[i] == $('#inputAssignedSerial').val()) {
                    found = true;
                    foundOpts.push(this.unassignedSerials()[i]);
                    this.manageAssignedUnassignedSerials(this.traceGridData(), this.traceGridDataIndexMap, this.assignGridData(), this.assignGridDataIndexMap, foundOpts);
                    this.inputAssignedSerial.set("");
                    break;
                }
            }
        }
    }

    manageAssignedUnassignedSerials(arrayFrom: GSerialAssign[], arrayFromIndexMap: string[], arrayTo: GSerialAssign[],
            arrayToIndexMap: string[], selectedOpts: string[]): void {
        //var x = "STAHP HERE";
        if (selectedOpts) {
            for (let i = 0; i < selectedOpts.length; i++) {
                let elementIndex = arrayFromIndexMap.indexOf(selectedOpts[i]);
                if (elementIndex > -1) {
                    arrayTo.push(arrayFrom[elementIndex]);
                    arrayFrom.splice(elementIndex, 1);
                    arrayToIndexMap.push(arrayFromIndexMap[elementIndex]);
                    arrayFromIndexMap.splice(elementIndex, 1);
                }
            }
        }
    }

    snTraceMoveRight(): void {
        this.manageAssignedUnassignedSerials(this.traceGridData(), this.traceGridDataIndexMap, this.assignGridData(), this.assignGridDataIndexMap, this.unassignedSerials());
    }

    snTraceMoveRightAll(): void {
        let selectedOpts = this.traceGridData().filter(serial => !serial.isScrapped).map(serial => serial.serialnum);
        this.manageAssignedUnassignedSerials(this.traceGridData(), this.traceGridDataIndexMap, this.assignGridData(), this.assignGridDataIndexMap, selectedOpts);
    }

    snTraceMoveLeft(): void {
        this.manageAssignedUnassignedSerials(this.assignGridData(), this.assignGridDataIndexMap, this.traceGridData(), this.traceGridDataIndexMap, this.selectedSerials());
    }

    snTraceMoveLeftAll(): void {
        let selectedOpts = this.assignGridData().map(serial => serial.serialnum);
        this.manageAssignedUnassignedSerials(this.assignGridData(), this.assignGridDataIndexMap, this.traceGridData(), this.traceGridDataIndexMap, selectedOpts);
    }
    //for WO serial modal

    //for RI modal
    moveTraceToAssign(): void {
        this.moveGridData(this.moveData, this.traceGridData(), this.assignGridData());
    }

    moveAssignToTrace(): void {
        this.moveGridData(this.moveData, this.assignGridData(), this.traceGridData());
    }

    moveGridData(moveData: GSerialAssign, fromGridData: GSerialAssign[], toGridData: GSerialAssign[]): void {
        if (moveData) {
            for (let i = 0; i < moveData.length; i++) {
                toGridData.push(moveData[i]);
                for (let j = 0; j < fromGridData.length; j++) {
                    if (moveData[i] == fromGridData[j]) {
                        fromGridData.splice(j, 1);
                        break;
                    }
                }
            }
        }
    }
    //for RI modal

    getTraceableGridConfig(tracebilityMode: string, gridcontainer: string): TipGridConfig<GSerialAssign> {
        let gridConfig = GridComponent.getGridDefaultConfig(gridcontainer);
        if (tracebilityMode == 'RI') {
            gridConfig.columns = this.ncIdentificationService.getTraceGridColumnsRI(this.lang());
        } else {
            gridConfig.columns = this.ncIdentificationService.getTraceGridColumnsWO(this.lang());
        }

        gridConfig.height = 200;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.selection = {
            "mode": 'multiple',
            "showCheckBoxesMode": 'always'
        };
        gridConfig.onRowClick = (e) => {
            this.setDataToGlobalVar(e);
        };
        gridConfig.onSelectionChanged = (e) => {
            this.setDataToGlobalVar(e);
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };

        gridConfig.showBorders = true;

        return gridConfig;
    }

    setDataToGlobalVar(e) {
        this.moveData = e.component.getSelectedRowsData();
    }

    getSelectNcLetterGridConfig(): TipGridConfig<Ncline> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.selectNcLetterContainer);
        gridConfig.columns = this.ncIdentificationService.getSelectNcLetterGridColumns(this.lang());
        gridConfig.height = 200;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.selection = {
            "mode": 'multiple',
            "showCheckBoxesMode": 'always'
        };

        gridConfig.showBorders = true;

        return gridConfig;
    }

    saveAllocateDeallocateTraceable(): void {
        if (!listNullOrEmpty(this.assignGridData())) {
            if (!listNullOrEmpty(this.ncData.nclines)) {
                showModal("#selectNcLetterModalIdentification");
                this.selectNcLetterGridConfig.set(this.getSelectNcLetterGridConfig());
                this.ncLetterListGridData.set(this.ncData.nclines);
            } else {
                this.saveAssociatedTracebility();
            }
        } else {
            this.warningMessage = this.lang().SELECT_AT_LEAST_ONE_SN;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveAssociatedTracebility(): void {
        if (this.tracebilityMode == 'RI') {
            this.saveReceiverTracebility();
        } else {
            this.saveWorkOrderTracebility();
        }
    }

    saveReceiverTracebility(): void {
        let nonconform = lodash.cloneDeep(this.ncRecord);
        this.changeDatesToDbCompatibleFormat(nonconform);
        let selectedNcLetterLines = [];
        let dataGrid = this.ncLetterListGrid()?.getGridInstance();
        let selectedNcLineRows = dataGrid.getSelectedRowsData();
        if (!listNullOrEmpty(selectedNcLineRows)) {
            for (let i = 0; i < selectedNcLineRows.length; i++) {
                selectedNcLetterLines.push(selectedNcLineRows[i].ncLetter);
            }
        }
        let ncMultipleReceiverList: NcMultipleReceivers[] = [];
        for (let i = 0; i < this.associatedReceiversGridData().length; i++) {
            let addedReceiverQty = null;
            if (this.newlyAddedReceiverRow.receiverNum == this.associatedReceiversGridData()[i].receiverNum) {
                addedReceiverQty = this.assignGridData().length;
            }
            let ncMutipleReceivers: NcMultipleReceivers = {
                "ncMultipleReceiversPk": this.associatedReceiversGridData()[i].ncMultipleReceiversPk,
                "ncsn":                  this.associatedReceiversGridData()[i].ncsn,
                "receiverNum":           this.associatedReceiversGridData()[i].receiverNum,
                "poNumber":              this.associatedReceiversGridData()[i].poNumber,
                "lineNumber":            this.associatedReceiversGridData()[i].lineNumber,
                "businessUnit":          this.associatedReceiversGridData()[i].businessUnit,
                "addedReceiverQty":      this.associatedReceiversGridData()[i].addedReceiverQty ? this.associatedReceiversGridData()[i].addedReceiverQty : addedReceiverQty,
                "releaseNum":            this.associatedReceiversGridData()[i].releaseNum,
                "lotQty":                this.associatedReceiversGridData()[i].lotQty
            };
            ncMultipleReceiverList.push(ncMutipleReceivers);
        }
        let params: SaveReceiverTracebilityForNcRequestDTO = {
            "isAutoAllocate":           false,
            "ncsn":                     this.ncRecord.ncsn,
            "modLinkFrom":              this.ncRecord.modLinkFrom,
            "businessUnit":             this.ncRecord.businessUnit,
            "ncMultipleReceiverList":   ncMultipleReceiverList,
            "receiverTraceabilityList": this.assignGridData(),
            "selectedNcLetterLines":    selectedNcLetterLines,
            "ncRecord":                 nonconform,
            "newAssociatedReceiverLotQty":   this.newlyAddedReceiverRow?.lotQty
        };
        this.ncIdentificationService.saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate(params).subscribe(data => {
            this.refreshAssociatedReceiverGridData(data);
        });
    }

    autoAllocateReceiverTracebility(): void {
        if (this.newlyAddedReceiverRow.isLotControlled == "T" || this.newlyAddedReceiverRow.isSerialized == "T" || this.newlyAddedReceiverRow.isLotAndSerialized) {
            let nonconform = lodash.cloneDeep(this.ncRecord);
            this.changeDatesToDbCompatibleFormat(nonconform);
            let ncMultipleReceiverList: NcMultipleReceivers[] = [];
            for (let i = 0; i < this.associatedReceiversGridData().length; i++) {
                let ncMutipleReceivers: NcMultipleReceivers = {
                    "ncMultipleReceiversPk": this.associatedReceiversGridData()[i].ncMultipleReceiversPk,
                    "ncsn":                  this.associatedReceiversGridData()[i].ncsn,
                    "receiverNum":           this.associatedReceiversGridData()[i].receiverNum,
                    "poNumber":              this.associatedReceiversGridData()[i].poNumber,
                    "lineNumber":            this.associatedReceiversGridData()[i].lineNumber,
                    "businessUnit":          this.associatedReceiversGridData()[i].businessUnit,
                    "addedReceiverQty":      this.associatedReceiversGridData()[i].addedReceiverQty,
                    "releaseNum":            this.associatedReceiversGridData()[i].releaseNum,
                    "lotQty":                this.associatedReceiversGridData()[i].lotQty
                };
                ncMultipleReceiverList.push(ncMutipleReceivers);
            }
            let params: GetReceiverTracebilityRequestDTO = {
                "businessUnit":           this.newlyAddedReceiverRow.businessUnit,
                "receiverNum":            this.newlyAddedReceiverRow.receiverNum,
                "isLotControlled":        this.newlyAddedReceiverRow.isLotControlled == "T",
                "isSerialized":           this.newlyAddedReceiverRow.isSerialized == "T",
                "isLotAndSerialized":     this.newlyAddedReceiverRow.isLotAndSerialized == "T",
                "ncsn":                   this.ncRecord.ncsn,
                "modLinkFrom":            this.ncRecord.modLinkFrom,
                "ncMultipleReceiverList": ncMultipleReceiverList,
                "ncRecord":               nonconform,
                "newAssociatedReceiverLotQty":   this.newlyAddedReceiverRow?.lotQty
            };
            this.ncIdentificationService.autoAllocateReceiverTracebility(params).subscribe(data => {
                this.refreshAssociatedReceiverGridData(data);
            });
        }
    }

    refreshAssociatedReceiverGridData(data: GetNcMultipleReceiverResponseDTO): void {
        if (data.message) {
            this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            if (data.ncMutipleReceiversList) {
                this.associatedReceiversGridData.set(data.ncMutipleReceiversList);
            } else {
                this.associatedReceiversGridData.set([]);
            }

            this.injectPrimaryReceiverAndSort(data.ncRecord);

            this.isNcUpdating = true;
            this.getNcRecordInfo(data.ncRecord, true);
        }
    }

    // Multiple WorkOrders
    openAssociatedWorkOrdersForm(): void {
        //let self = this;
        if (!isNullOrEmpty(this.ncRecord.workOrder) && !this.domain.isNcCreating()) {
            this.cleanupAssocWO();
            showModal('#associatedWorkOrders');
            this.getAssociatedWo();
        }
    }

    getAssociatedWo(): void {
        if (this.ncRecord && this.ncRecord.ncsn) {
            let params = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.ncIdentificationService.getAssociatedWorkOrders(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.associatedWoListGridConfig.set(this.getAssociatedWoGridConfig());
                    this.addingAssociatedWO = true;
                    this.associatedWoListGridData.set(data.workOrderList ? data.workOrderList : []);

                    // Include main work order in grid if not already present
                    if (this.ncRecord.workOrder && !isNullOrEmpty(this.ncRecord.workOrder) && this.workOrder) {
                        const mainWoExists = this.associatedWoListGridData().some(wo => wo.workOrder === this.ncRecord.workOrder);
                        if (!mainWoExists) {
                            // Calculate NC qty for main work order (total minus associated WOs)
                            let mainWoNcQty = this.ncRecord.ncQtyNc || 0;
                            this.associatedWoListGridData().forEach(wo => {
                                if (wo.addedWoQty) {
                                    mainWoNcQty -= wo.addedWoQty;
                                }
                            });

                            // Create grid entry for main work order
                            let mainWoRecord: NcAssocWorkOrder = {
                                "workOrder":         this.workOrder.workOrder,
                                "partNumber":        this.workOrder.partNumber,
                                "partRevision":      this.workOrder.partRevision,
                                "orderQty":          this.workOrder.orderQty,
                                "project":           this.workOrder.project,
                                "planner":           this.workOrder.planner,
                                "subjobNum":         this.workOrder.subjobNum,
                                "customerId":        this.workOrder.customerId,
                                "acctClassCode":     this.workOrder.acctClassCode,
                                "workOrderType":     this.workOrder.workOrderType,
                                "woOffset":          this.workOrder.woOffset,
                                "woPriority":        this.workOrder.woPriority,
                                "workSupervisor":    this.workOrder.workSupervisor,
                                "businessUnit":      this.workOrder.businessUnit,
                                "addedWoQty":        mainWoNcQty > 0 ? mainWoNcQty : 0,
                                "adddate":           this.workOrder.adddate ? dateToFrmtDateDetailed(this.workOrder.adddate) : null,
                                "jobdate":           this.workOrder.jobdate ? dateToFrmtDateDetailed(this.workOrder.jobdate) : null,
                                "schCompleteDate":   this.workOrder.schCompleteDate ? dateToFrmtDateDetailed(this.workOrder.schCompleteDate) : null
                            };

                            // Add main work order at the beginning
                            this.associatedWoListGridData().unshift(mainWoRecord);
                        }
                    }

                    // Ensure default work order is always first
                    this.sortAssociatedWorkOrders();

                    this.assocWoCount.set(this.associatedWoListGridData().length);
                    this.assocWoIndex = 0;
                    this.repaintGrid = true;
                    // lock workorder field
                    if (this.lookUpUIElementById) {
                        if (!listNullOrEmpty(this.associatedWoListGridData())) {
                            this.lookUpUIElementById.get("workOrder").isReadOnly = true;
                        } else {
                            if (!this.isStatusViewOnly()) {
                                this.lookUpUIElementById.get("workOrder").isReadOnly = false;
                            }
                        }
                    }

                    // Recalculate lot qty based on all loaded work orders
                    this.checkNcQuantity();
                }
            });
        }
    }

    navigateAssocWo(indexMove: number): void {
        if (indexMove == 0) {
            this.selectWOGridRow(0);
        } else if (indexMove >= this.assocWoCount() - 1) {
            this.selectWOGridRow(this.assocWoCount() - 1);
        } else {
            this.assocWoIndex = this.assocWoIndex + indexMove;
            this.selectWOGridRow(this.assocWoIndex);
        }
    }

    selectWOGridRow(index: number) {
        if (index > -1) {
            this.assocWoIndex = index;
            this.associatedWoListGrid()?.getGridInstance().selectRowsByIndexes([ this.assocWoIndex ]);
            this.currentAssocWo = this.associatedWoListGrid()?.getGridInstance().getSelectedRowsData()[0];
        }
    }

    allowPrevAssocWO(): boolean {
        return (this.assocWoCount() > 0 && this.assocWoIndex > 0);
    }
    allowNextAssocWO() {
        return (this.assocWoCount() > 0 && this.assocWoIndex < (this.assocWoCount() - 1));
    }

    /**
     ** This function was added under TWJ-3629
     * --------------------------------------------------
     * This function creates a list of workOrders
     * from the original work order that exists on the Identification Work Order field
     * and any work order that have already been associated to the NC that already exist in the Associated Work Order List.
     * This list is then passed to the WorOrderFindForm to filter out these WorkOrders.
     */
    getAssociatedWorkOrderStrings(): string[] {
        let ascteWO = [];
        if(this.ncRecord.workOrder){
            ascteWO.push(this.ncRecord.workOrder);
        }
        if(this.associatedWoListGridData()){
            for (let data of this.associatedWoListGridData()){
                ascteWO.push(data.workOrder);
            }
        }
        return ascteWO;
    }

    addAssocWO() {
        this.addingAssociatedWO = true;
        this.associatedWorkOrders = this.getAssociatedWorkOrderStrings();

        // Pass excludingWorkOrders to filter out work orders already associated with this NC
        // This prevents users from selecting the same work order multiple times
        const findFormParams = {
            requiresSerial: this.ncRecord.ncSerials == 'T',
            excludingWorkOrders: this.associatedWorkOrders
        };

        this.workOrderFindForm.loadComponent().then(element => {
            element.showFindForm(false, false, this.ncRecord.ncSerials == 'T' ? "S" : "", null, this.ncRecord.ncPn, undefined, findFormParams);
        });
    }

    addNewAssociatedWO(workOrder: SfeWorkOrderDTO): void {
        let alreadyExists = (workOrder.workOrder == this.ncRecord.workOrder);
        this.associatedWoListGridData().forEach((element) => {
            if (element.workOrder == workOrder.workOrder) {
                alreadyExists = true;
            }
        });

        if (!alreadyExists) {
            this.assocWo = workOrder;
            this.woQtyToAdd = workOrder.orderQty;
            this.woQtyMax.set(workOrder.orderQty);
            this.isAssocWoDeleting.set(false);
            this.ncQtyToAddOrRemove.set(null);

            if (this.ncRecord.ncSerials == "F") {
                showModal('#assocWoQty');
            } else {
                this.assocWoQtyAccept();
            }
        }
    }

    assocWoQtyAccept(): void {
        if ((this.ncRecord.ncSerials == "F") && (this.ncQtyToAddOrRemove() == undefined || this.ncQtyToAddOrRemove() == null)) {
            this.warningMessage = this.lang().NCQT_GREATER_THAN_ZERO;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if (this.isAssocWoDeleting()) {
            // Modify the local data to reflect the change
            this.deleteAssocWO();
            this.isAssocWoDeleting.set(false);
            // Send the updated workOrderList to server
            this.updateAssociatedWO(null, null);
        } else {
            if (this.ncRecord.ncSerials == "F") {
                this.appendAssocWO(this.assocWo);
                this.updateAssociatedWO(null, null);
            } else {
                if (this.ncType.autoAllocateWoSn == "F") {
                    this.openAllocateDeallocateWorkOrderModal(this.assocWo.workOrder, true);
                } else {
                    this.autoAllocateWorkOrderTracebility(this.assocWo.workOrder);
                }
            }
        }
        hideModal('#assocWoQty');
    }

    appendAssocWO(workOrder: NcAssocWorkOrder): void {
        let element: NcAssocWorkOrder = {
            "workOrder":      workOrder.workOrder,
            "partNumber":     workOrder.partNumber,
            "partRevision":   workOrder.partRevision,
            "orderQty":       workOrder.orderQty,
            "project":        workOrder.project,
            "planner":        workOrder.planner,
            "subjobNum":      workOrder.subjobNum,
            "customerId":     workOrder.customerId,
            "acctClassCode":  workOrder.acctClassCode,
            "workOrderType":  workOrder.workOrderType,
            "woOffset":       workOrder.woOffset,
            "woPriority":     workOrder.woPriority,
            "workSupervisor": workOrder.workSupervisor,
            "businessUnit":   workOrder.businessUnit,
            "addedWoQty":     this.ncQtyToAddOrRemove() || this.woQtyToAdd, // Use user-entered NC qty, fallback to lot qty for serialized parts
        };

        if (workOrder.adddate) {
            element.adddate = dateToFrmtDateDetailed(workOrder.adddate);
        } else {
            element.adddate = null;
        }
        if (workOrder.jobdate) {
            element.jobdate = dateToFrmtDateDetailed(workOrder.jobdate);
        } else {
            element.jobdate = null;
        }
        if (workOrder.schCompleteDate) {
            element.schCompleteDate = dateToFrmtDateDetailed(workOrder.schCompleteDate);
        } else {
            element.schCompleteDate = null;
        }

        this.associatedWoListGridData.update(arr => [...arr, element]);

        // Sort to keep default work order (from identification tab) as first row
        this.sortAssociatedWorkOrders();

        this.assocWoCount.set(this.associatedWoListGridData().length);
        this.navigateAssocWo(this.assocWoCount());
    }

    sortAssociatedWorkOrders(): void {
        // Sort array to ensure default work order (from identification tab) is always first
        if (this.ncRecord && this.ncRecord.workOrder && this.associatedWoListGridData()) {
            const defaultWo = this.ncRecord.workOrder;
            this.associatedWoListGridData().sort((a, b) => {
                // Default WO comes first
                if (a.workOrder === defaultWo) return -1;
                if (b.workOrder === defaultWo) return 1;
                // Keep other work orders in their existing order
                return 0;
            });
        }
    }

    injectPrimaryReceiverAndSort(updatedNcRecord?: any): void {
        if (this.ncRecord.ncRecNum) {
            const primaryExists = this.associatedReceiversGridData().some(r => r.receiverNum === this.ncRecord.ncRecNum);
            if (!primaryExists) {
                let ncRecord = updatedNcRecord || this.ncRecord;
                let mainRecNcQty = ncRecord.ncQtyNc || 0;
                let mainRecLotQty = ncRecord.ncLotQty || this.ncRecord.ncLotQty || 0;
                this.associatedReceiversGridData().forEach(rec => {
                    if (rec.addedReceiverQty) { mainRecNcQty -= rec.addedReceiverQty; }
                    if (rec.lotQty) { mainRecLotQty -= rec.lotQty; }
                });
                let primaryRow: any = {
                    "ncMultipleReceiversPk": 0,
                    "ncsn":                  this.ncRecord.ncsn,
                    "receiverNum":           this.ncRecord.ncRecNum,
                    "partNumber":            this.ncRecord.ncPn,
                    "poNumber":              this.ncRecord.ncPo,
                    "lineNumber":            this.ncRecord.ncLn,
                    "businessUnit":          this.ncRecord.businessUnit,
                    "releaseNum":            this.ncRecord.releaseNum,
                    "wdsProject":            this.ncRecord.ncProject,
                    "supplier":              this.ncRecord.ncSupplier,
                    "lotQty":                mainRecLotQty > 0 ? mainRecLotQty : 0,
                    "addedReceiverQty":      mainRecNcQty > 0 ? mainRecNcQty : 0
                };
                this.associatedReceiversGridData.update(data => [primaryRow, ...data]);
            }
        }
        this.sortAssociatedReceivers();
        if (this.lookUpUIElementById) {
            if (!listNullOrEmpty(this.associatedReceiversGridData())) {
                this.lookUpUIElementById.get("ncRecNum").isReadOnly = true;
            } else {
                if (!this.isStatusViewOnly()) {
                    this.lookUpUIElementById.get("ncRecNum").isReadOnly = false;
                }
            }
        }
    }

    sortAssociatedReceivers(): void {
        // Sort array to ensure primary receiver (from identification tab) is always first
        if (this.ncRecord && this.ncRecord.ncRecNum && this.associatedReceiversGridData()) {
            const primaryRecNum = this.ncRecord.ncRecNum;
            this.associatedReceiversGridData.update(data => [...data].sort((a, b) => {
                if (a.receiverNum === primaryRecNum) return -1;
                if (b.receiverNum === primaryRecNum) return 1;
                return 0;
            }));
        }
    }

    showModalForDeleteAssocWO(): void {
        this.isAssocWoDeleting.set(true);
        let dataGrid = this.associatedWoListGrid()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        this.assocWo = selectedRows[0]; // Set the work order being deleted/reduced
        this.ncQtyToAddOrRemove.set(null);
        this.woQtyMax.set(selectedRows[0].addedWoQty || 0); // Max is the current NC qty assigned to this WO
        // Old code - incorrect calculation for deletion
        // this.ncQtyToAddOrRemove = this.ncRecord.ncQtyNc;
        // this.woQtyMax = this.ncRecord.ncLotQty - selectedRows[0].orderQty;

        if (this.ncRecord.ncSerials == "F") {
            showModal('#assocWoQty');
            document.getElementById('ncIdentification23').focus();
        } else {
            // Fix: For serialized work orders, set qty to remove as the full added qty
            // This ensures the work order is completely removed since serialized WOs can't be partially removed
            this.ncQtyToAddOrRemove.set(selectedRows[0].addedWoQty || 0);
            this.assocWoQtyAccept();
        }
    }

    deleteAssocWO(): void {
        let dataGrid = this.associatedWoListGrid()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows && selectedRows.length > 0) {
            let selectedRow = selectedRows[0];
            let currentQty = selectedRow.addedWoQty || 0;
            let qtyToRemove = this.ncQtyToAddOrRemove() || 0;
            let newQty = currentQty - qtyToRemove;

            if (newQty <= 0) {
                // Delete the entire row if qty becomes 0 or negative
                // Find and remove from the actual data array
                let indexToRemove = this.associatedWoListGridData().findIndex(wo => wo.workOrder === selectedRow.workOrder);
                if (indexToRemove > -1) {
                    this.associatedWoListGridData.update(arr => arr.filter((_, i) => i !== indexToRemove));
                }
            } else {
                // Update the addedWoQty in the actual data array
                let actualRow = this.associatedWoListGridData().find(wo => wo.workOrder === selectedRow.workOrder);
                if (actualRow) {
                    actualRow.addedWoQty = newQty;
                }
            }

            // Force grid to refresh and pick up the changes
            dataGrid.refresh();
        }
        // Old code - completely deleted row without decrementing
        // if (selectedRows) {
        //     let rowKeys = dataGrid.getSelectedRowKeys();
        //     let self = this;
        //     lodash.forEach(rowKeys, (row) => {
        //         let rIndex = dataGrid.getRowIndexByKey(row);
        //         dataGrid.deleteRow(rIndex);
        //     });
        // }
    }

    cleanupAssocWO(): void {
        this.associatedWoListGridData.set([]);
        this.addingAssociatedWO = false;
        this.focusId = "";
        this.assocWoIndex = -1;
        this.assocWoCount.set(0);
        this.currentAssocWo = null;
    }

    changeDatesToDbCompatibleFormat(ncRecord: Nonconform): void {
        if (ncRecord.ncDateCreat) {
            ncRecord.ncDateCreat = dateToFrmtDateDetailed(ncRecord.ncDateCreat);
        } else {
            ncRecord.ncDateCreat = $('#ncDateCreat').val() ? $('#ncDateCreat').val() as string : null;
        }
        if (ncRecord.dueDate) {
            ncRecord.dueDate = dateToFrmtDate(ncRecord.dueDate);
        } else {
            ncRecord.dueDate = $('#dueDate').val() ? $('#dueDate').val() as string : null;
        }
    }

    openAllocateDeallocateWorkOrderModal(workOrder: string, defaultAssigned: boolean): void {
        this.tracebilityMode = 'WO';
        let params: FindFormSerialAssignRequestDTO = {
            "partNumber":   this.ncRecord.ncPn,
            "workOrder":    workOrder,
            "businessUnit": this.userData.businessUnit,
            "operationCode": this.ncRecord.operationCode,
            "stepOrder":     this.ncRecord.stepOrder,
            "stepOrderSub":  this.ncRecord.stepOrderSub
        };

        this.tipSharedService.angularDataService.findSerialAssignList(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (!this.validateWorkOrderSerialAllocation(data)) {
                return;
            } else {
                this.traceGridConfig.set(this.getTraceableGridConfig(this.tracebilityMode, this.traceGridContainer));
                this.assignGridConfig.set(this.getTraceableGridConfig(this.tracebilityMode, this.assignGridContainer));
                if (defaultAssigned) {
                    //Keep scrapped serial at left side
                    this.traceGridData.set([]);
                    this.traceGridData.set(data.serialAssignList.filter((x) => {
                        return x.isScrapped == true;
                    }));
                    this.traceGridDataIndexMap = this.traceGridData().map((x) => {
                        return x.serialnum;
                    });
                    //Keep rest serials to the right
                    this.assignGridData.set(data.serialAssignList.filter((x) => {
                        return x.isScrapped == false;
                    }));
                    this.assignGridDataIndexMap = this.assignGridData().map((x) => {
                        return x.serialnum;
                    });
                    showModal("#allocateDeallocateTraceableModal");
                } else {
                    this.traceGridData.set(data.serialAssignList);
                    this.traceGridDataIndexMap = this.traceGridData().map((x) => {
                        return x.serialnum;
                    });
                    this.assignGridData.set([]);
                    //Autoselect serial if only 1 is available
                    if (this.traceGridData() && this.traceGridData().length == 1 && this.traceGridData()[0].isScrapped == false && this.assignGridData().length == 0) {
                        this.assignGridData.set(data.serialAssignList);
                        this.assignGridDataIndexMap = this.assignGridData().map((x) => {
                            return x.serialnum;
                        });
                        this.traceGridData.set([]);
                        this.traceGridDataIndexMap = [];
                        this.saveAllocateDeallocateTraceable();
                    } else {
                        showModal("#allocateDeallocateTraceableModal");
                    }
                }
            }
        });
    }

    saveWorkOrderTracebility(): void {
        let selectedNcLetterLines = [];
        let dataGrid = this.ncLetterListGrid()?.getGridInstance();
        let selectedNcLineRows = dataGrid.getSelectedRowsData();
        if (!listNullOrEmpty(selectedNcLineRows)) {
            for (let i = 0; i < selectedNcLineRows.length; i++) {
                selectedNcLetterLines.push(selectedNcLineRows[i].ncLetter);
            }

            // Filtering out duplicate Letters
            selectedNcLetterLines = Array.from(new Set(selectedNcLetterLines));
        }

        let serialNumbers = [];
        if (!listNullOrEmpty(this.assignGridData())) {
            for (let i = 0; i < this.assignGridData().length; i++) {
                serialNumbers.push(this.assignGridData()[i].serialnum);
            }
        }

        this.woQtyToAdd = this.assignGridData().length;
        if ( this.assocWo ) {
            this.assocWo.addedWoQty = this.woQtyToAdd;
            this.appendAssocWO(this.assocWo);
        }
        this.updateAssociatedWO(selectedNcLetterLines, serialNumbers);
    }

    autoAllocateWorkOrderTracebility(workOrder: string): void {
        let params: FindFormSerialAssignRequestDTO = {
            "partNumber":   this.ncRecord.ncPn,
            "workOrder":    workOrder,
            "businessUnit": this.userData.businessUnit,
            "operationCode": this.ncRecord.operationCode,
            "stepOrder":     this.ncRecord.stepOrder,
            "stepOrderSub":  this.ncRecord.stepOrderSub
        };

        this.tipSharedService.angularDataService.findSerialAssignList(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (!this.validateWorkOrderSerialAllocation(data)) {
                return;
            } else {
                let serials = data.serialAssignList;
                let serialNumbers = [];
                for (let i = 0; i < serials.length; i++) {
                    serialNumbers.push(serials[i].serialnum);
                }
                let selectedNcLetterLines = [];
                if (!listNullOrEmpty(this.ncData.nclines)) {
                    selectedNcLetterLines.push(this.ncData.nclines[0].ncLetter);
                }
                this.appendAssocWO(this.assocWo);
                this.updateAssociatedWO(selectedNcLetterLines, serialNumbers);
            }
        });
    }

    addLinkedSerials(serialNumbers: string[]): void {
        let qty = serialNumbers.length;
        this.ncRecord.ncQtyNc = qty;
        this.setPartExtendedCost();
        this.serialsAlreadyAssigned.set((qty > 0));
        this.isTraceBySerial.set(true);
        for (let i = 0; i < serialNumbers.length; i++) {
            this.createAndUpdateNcSerialMasterList(serialNumbers[i], null, null, null, 1, 0);
        }
    }

    updateAssociatedWO(selectedNcLetterLines: string[], serialNumbers: string[]): void {
        selectedNcLetterLines = selectedNcLetterLines ? Array.from(new Set(selectedNcLetterLines)) : [];
        serialNumbers = serialNumbers || [];

        let params: NcAssocWorkOrdersListRequestDTO = {
            "ncsn":                           this.ncRecord.ncsn,
            "businessUnit":                   this.userData.businessUnit,
            "associatedWorkOrder":             this.assocWo.workOrder,
            "workOrderList":                  this.associatedWoListGridData(),
            "selectedNcLetterLines":          selectedNcLetterLines,
            "traceabilityList":               serialNumbers,
            "isSerialized":                   (this.ncRecord.ncSerials == 'T'),
            "ncQtyToAddOrRemove":             this.ncQtyToAddOrRemove(),
            "workOrder":                      this.ncRecord.workOrder
        };

        this.ncIdentificationService.updateAssociatedWorkOrders(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // Create a new array reference to trigger Angular change detection
                this.associatedWoListGridData.set([...(data.workOrderList || [])]);

                // Ensure default work order is always first
                this.sortAssociatedWorkOrders();

                // Lock/unlock work order field based on associated work orders
                if (this.lookUpUIElementById) {
                    if (!listNullOrEmpty(this.associatedWoListGridData())) {
                        this.lookUpUIElementById.get("workOrder").isReadOnly = true;
                    } else {
                        if (!this.isStatusViewOnly()) {
                            this.lookUpUIElementById.get("workOrder").isReadOnly = false;
                        }
                    }
                }

                // Recalculate NC lot qty based on updated work order list
                this.checkNcQuantity();

                // Force grid to refresh with new data
                if (this.associatedWoListGrid()) {
                    const gridInstance = this.associatedWoListGrid()?.getGridInstance();
                    if (gridInstance) {
                        gridInstance.refresh();
                    }
                }

                // OLD CODE - Commented out because getNcRecord returns incomplete workOrderList
                // The updateAssociatedWorkOrders response already has complete data with all fields
                // Calling getNcRecord was causing issues and is unnecessary for work order updates
                /*

                // WORKAROUND: Delay getNcRecord call to allow server transaction to commit
                // This is a CLIENT-SIDE FIX for a SERVER-SIDE ISSUE where getNcRecord returns stale data
                // TODO: Fix on server - ensure transaction commits before returning OR invalidate cache
                setTimeout(() => {
                    console.log('DEBUG 4: Inside setTimeout, before getNcRecord:', JSON.stringify(this.associatedWoListGridData));
                    let reqParams: NonconformanceGetRequestDTO = {
                        "ncnumber":       this.ncRecord.ncnumber,
                        "loginId":        this.userData.loginId,
                        "businessUnit":   this.userData.businessUnit,
                        "ncsn":           this.ncRecord.ncsn,
                        "siteCode":       this.ncRecord.siteCode,
                        "supplierNumber": this.ncRecord.ncSupplier,
                        "securityGroups": this.userData.securityGroups
                    };
                    this.ncIdentificationService.getNcRecord(reqParams).subscribe(ncData => {
                    if (ncData.message) {
                        this.tipSharedService.messageDialogBoxService.show(ncData.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.dataLoading.set(true);
                        console.log('DEBUG 5: getNcRecord response received:', ncData);
                        console.log('DEBUG 6: Before setNcData:', JSON.stringify(this.associatedWoListGridData));
                        if (ncData) {
                            this.domain.setNcData(ncData);
                            console.log('DEBUG 7: After setNcData:', JSON.stringify(this.associatedWoListGridData));
                            this.ncData = this.domain.getNcData();
                            console.log('DEBUG 8: After getNcData:', JSON.stringify(this.associatedWoListGridData));
                            this.ncRecord = ncData.ncRecord;
                            this.serialMasterList = ncData.serialMaster;
                            this.setHoldRelData();
                            console.log('DEBUG 9: After setHoldRelData:', JSON.stringify(this.associatedWoListGridData));
                            this.updateWithNcRecord(this.ncRecord);
                            console.log('DEBUG 10: After updateWithNcRecord:', JSON.stringify(this.associatedWoListGridData));
                            this.updateViews();
                            console.log('DEBUG 11: After updateViews:', JSON.stringify(this.associatedWoListGridData));

                            // Recalculate lot qty after work order is added/updated
                            this.checkNcQuantity();
                            console.log('DEBUG 12: After checkNcQuantity:', JSON.stringify(this.associatedWoListGridData));
                        }
                        setTimeout(() => {
                            this.dataLoading.set(false);
                            console.log('DEBUG 13: FINAL - End of flow:', JSON.stringify(this.associatedWoListGridData));
                        }, 250);
                    }
                    });
                }, 500); // 500ms delay to allow server transaction to commit
                */
            }
        });
    }

    disableNcQtyFld(): void {
        if (this.ncRecord && this.ncRecord.ncsn > 0 &&
                (this.ncRecord.ncSerials == "T" ||
                    (this.ncRecord.ncStatus == "NEW"
                    && this.ncRecord.modLinkFrom
                    && this.ncRecord.modLinkFrom != "INT"
                    && this.ncRecord.modLinkFrom != "NC")
                )
        ) {
            this.lookUpUIElementById.get("ncQtyNc").isReadOnly = true;
        }
    }

    openManufacturerFindForm(): void {
        this.manufacturerFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    manufacturerFindFormGridClickOK(selectedRow: ManufacturerFindFormEvent): void {
        this.ncRecord.manufacturer = selectedRow[0].manufacturer;
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    displayErrorMessage(message: string): void {
        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    openNcTypeChangeModal(): void {
        this.domain.ncTypeListModalOkClick = (selectedRows) => this.changeDocumentType(selectedRows);
        this.domain.ncTypeListModal.loadComponent().then(element => {
            let ncTypeListModalParams: NcTypeListParams = {
                "modLinkFrom": !isNullOrEmptyString(this.ncRecord.modLinkFrom) ? this.ncRecord.modLinkFrom : "NC",
                "typeSrClass": this.domain.isShopFloorNc() ? "P" : "",
                "modalTitle": "SELECT_ANOTHER_NC_TYPE_TO_APPLY",
                "filterCurrentNcType": true,
                "isAppliedToShopFloor": false
            }
            element.showModal(ncTypeListModalParams);
        });
    }

    changeDocumentType(selectedRows: NcTypeRecResponseDTO[], confirm?:boolean): void {
        if ( confirm && !listNullOrEmpty(selectedRows)) {
                let ncType: NcTypeExtDTO = selectedRows[0];
                this.domain.setNcType( ncType );
                this.domain.ncTypeObject.set(ncType);
                this.domain.ncTypeModified.set(true);
                this.ncRecord.ncnumber = this.ncRecord.ncnumber.replace(this.ncRecord.ncType, ncType.typeCode);
                this.ncRecord.ncType = ncType.typeCode;
                this.ncRecord.ncTypeRev = ncType.typeRev;
                this.ncType = this.domain.getNcType();
                super.setHeaderInfo(this.ncRecord);
                this.dataModified();
                this.loadUILayoutIdentification();
        } else {
            this.warningMessage = this.lang().NC_TYPE_CHANGE_WARNING;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.changeDocumentType(selectedRows, true);
                    }
                });
        }
    }

    findPartNumberDetails(): void {
        //angular.element( '#fpnumResult' ).trigger( 'click' );
        if (this.loadedPn !== this.ncRecord.ncPn) {
            if (this.ncRecord.ncPn) {
                let params: ItemMasterRequestDTO = {
                    "partNumber":                  this.ncRecord.ncPn ? ( this.ncRecord.ncPn ).toUpperCase() : this.ncRecord.ncPn,
                    "businessUnit":                this.userData.businessUnit,
                    "fetchFlowableCustomElements": true
                };
                this.ncIdentificationService.getItemMaster(params).subscribe(data =>{
                    if (data.itemMaster) {
                        this.partInfoFromItemMaster(data.itemMaster, null, data.flowableCustomElements);
                    } else {
                        this.partInfoFromItemMaster({partNumber: this.ncRecord.ncPn});
                    }
                } );
            } else {
                this.partInfoFromItemMaster({});
            }
        } else if(!this.allowItemMastertoFlowdata) {
            this.allowItemMastertoFlowdata = true;
        }
    }

    setNcPn(value: string): void {
        this.ncRecord.ncPn = value;
        if (value) {
            this.findPartNumberDetails();
        }
        this.loadedPn = this.ncRecord.ncPn;
    }

    holdNc(): void {
        this.warningMessage = this.lang().YES_NO_SELECTED_NC_HOLD;
        this.showHoldWarning();
    }

    showHoldWarning(release: boolean = false): void {
        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (release) {
                        this.yesReleaseHoldNc();
                    } else {
                        this.yesHoldNc();
                    }
                }
            });
    }

    yesHoldNc(): void {
        let ncHoldRelParams: NcHoldRel = {};
        ncHoldRelParams.ncsn = this.ncRecord.ncsn;
        ncHoldRelParams.isOnHold = 'T';
        ncHoldRelParams.whoModified = this.userData.loginId;
        ncHoldRelParams.businessUnit = this.userData.businessUnit;
        this.getCurrentDBTime().then(result => {
            let currentDate = new Date(result);
            ncHoldRelParams.dateModified = dateToFrmtDateDetailsWithMilliSeconds(currentDate);
            this.holdOrrelNc(ncHoldRelParams);
        });
    }

    releaseHoldNc(): void {
        this.warningMessage = this.lang().YES_NO_SELECTED_RELEASE_NC_HOLD;
        this.showHoldWarning(true);
    }

    yesReleaseHoldNc(): void {
        let ncHoldRelParams: NcHoldRel = {};
        ncHoldRelParams.ncsn = this.ncRecord.ncsn;
        ncHoldRelParams.isOnHold = 'F';
        ncHoldRelParams.whoModified = this.userData.loginId;
        ncHoldRelParams.businessUnit = this.userData.businessUnit;
        this.getCurrentDBTime().then(result => {
            let currentDate = new Date(result);
            ncHoldRelParams.dateModified = dateToFrmtDateDetailsWithMilliSeconds(currentDate);
            this.holdOrrelNc(ncHoldRelParams);
        });
    }

    holdOrrelNc(req: NcHoldRel): void {
        let params: NcHoldOrReleaseRequestDTO = {};
        params.ncHoldRel = req;
        this.ncIdentificationService.holdOrRelNc(params)
            .subscribe(data => {
                let message = data.message;
                if (message) {
                    this.handleValidationErrors(message);
                } else {
                    this.isNcUpdating = true;
                    this.domain.isNcUpdating.set(true);
                    this.domain.isNcHoldOrRelUpdating.set(true);
                    this.saveNcDataToDb();
                }
            });
    }

    changeWorkCenter(): void {
        this.dataModified();
        if (this.ncRecord.workCenter && this.ncRecord.workCenter != "" && this.ncRecord.workCenter != null) {
            let params: WorkCenterListRequestDTO = {
                "workCenter":   this.ncRecord.workCenter,
                "businessUnit": this.userData.businessUnit
            };
            this.ncIdentificationService.findWorkCenterList(params).subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (!listNullOrEmpty(data.workCenterList)) {
                        this.ncRecord.workCenterDesc = data.workCenterList[0].wcDesc;
                    } else {
                        this.ncRecord.workCenterDesc = "";
                    }
                    this.refreshDataSource.update(v => v + 1);
                }
            });
        } else {
            this.ncRecord.workCenterDesc = "";
        }
    }

    // Handle creating NC from other mods

    handleIncomingDataFromOtherModule(): void {
        switch (this.stateParams.fromModule) {
            case "RI":
            case "SN":
            case "GT_PROCESS":
            case "GT_REPAIR":
            case "DM":
            case "IP":
            case "CH":
                this.initializeDataToCreateNcFromOtherModule();
                break;
            default:
                break;
        }
    }

    handleCreatedNcRecordFromOtherMods(): void {
        switch (this.stateParams.fromModule) {
            case "RI":
                this.handleCreatedNcRecordFromRiDmCh(this.ncRecord, this.stateParams.fromModule);
                break;
            case "GT_PROCESS":
            case "GT_REPAIR":
                this.handleCreatedNcRecordFromGTRepair(this.ncRecord);
                break;
            case "DM":
                this.handleCreatedNcRecordFromRiDmCh(this.ncRecord, this.stateParams.fromModule);
                break;
            case "SN":
                this.handleCreatedNcRecordFromSNTraceableElemTrans(this.ncRecord);
                break;
            case "CH":
                this.handleCreatedNcRecordFromRiDmCh(this.ncRecord, this.stateParams.fromModule);
                break;
            default:
                break;
        }
    }

    initializeDataToCreateNcFromOtherModule(): void {
        this.domain.isNcCreating.set(true);
        this.domain.isNcCreateInit.set(true);
        this.domain.isNcUpdating.set(false);
        this.dmWhereUsedDataChanged.set(false);
        this.domain.ncTypeModified.set(false);
        if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncsn) {
            this.unlockNc(this.domain.getNcData().ncRecord.ncsn);
        }
        if (this.domain.getPwAdmin().allowViewWdPriorToWcl == 'F') {
            $('#ncDisposition').hide();
        }
        this.domain.setSelectedListRow(null);
        this.domain.clear();
        this.domain.setNcType(this.stateParams.ncType);
        this.domain.ncTypeObject.set(this.stateParams.ncType);
    }

    assignDataFromOtherModToNc(): void {
        switch (this.stateParams.fromModule) {
            case "RI":
            case "GT_PROCESS":
            case "GT_REPAIR":
            case "SN":
            case "DM":
            case "IP":
            case "CH":
                this.setDataFromOtherModToNc();
                break;
            default:
                break;
        }
    }

    setDataFromOtherModToNc(): void {
        this.ncRecord = this.stateParams.ncDataInfo.ncRecordParams.nonconformance;
        this.isTraceBySerial.set(this.stateParams.ncDataInfo.ncRecordParams.isSerialized);
        this.isTraceByLotDateHeat.set(this.stateParams.ncDataInfo.ncRecordParams.isLotControlled);
        this.serialMasterList = this.stateParams.ncDataInfo.ncRecordParams.serialMaster;
        this.loadCustomDataFromOtherModule = true;
        this.saveCustomDataFromOtherModule.set(true);
        this.loadPartNumberDetails(this.ncRecord.ncPn, true);

        // Bug 2707500: For WO-based IP NCs, source the Part Standard Cost from the Work Order
        // (Legacy parity) rather than the Item Master. IP suppresses workOrderModified() and locks
        // the Work Order field, so the WO cost is never picked up like it is for the other modules;
        // fetch it explicitly here so it overrides the Item Master value set by
        // loadPartNumberDetails/partInfoFromItemMaster. Feature-flag gated until GA.
        if (this.featureFlagService.isEnabled(FeatureFlagKeys.NC_IP_COST_FROM_WORK_ORDER)
                && this.stateParams.fromModule == "IP" && this.ncRecord.workOrder) {
            this.setNcPnCostFromWorkOrder(this.ncRecord.workOrder);
        }

        if (this.stateParams.fromModule == "GT_REPAIR" && this.ncRecord.ncToolNum ) {
            this.getGtMasterRecord(this.ncRecord.ncToolNum);
        }

        if (this.stateParams.fromModule == "RI" && (this.isTraceBySerial() || this.isTraceByLotDateHeat())) {
            this.traceByLotGridData.set([]);
            this.traceBySerialGridData.set([]);
            const newLotData = [];
            const newSerialData = [];
            for (let i = 0; i < this.serialMasterList.length; i++) {
                let element: TraceableElementDTO = {
                    "serialNumber": this.serialMasterList[i].serialNumber,
                    "lotCode":      this.serialMasterList[i].lotCode  || null,
                    "dateCode":     this.serialMasterList[i].dateCode || null,
                    "heatCode":     this.serialMasterList[i].heatCode || null,
                    "quantity":     this.serialMasterList[i].quantity || 1,
                    "transactSn":   0
                };
                newLotData.push(element);
                newSerialData.push(element);
            }
            this.traceByLotGridData.set(newLotData);
            this.traceBySerialGridData.set(newSerialData);
        }

        if (this.stateParams.fromModule == "SN" && (this.isTraceBySerial())) {
            this.traceBySerialGridData.set([]);
            const newSerialData = [];
            for (let i = 0; i < this.serialMasterList.length; i++) {
                let element: TraceableElementDTO = {
                    "serialNumber": this.serialMasterList[i].serialNumber,
                    "lotCode":      this.serialMasterList[i].lotCode  || null,
                    "dateCode":     this.serialMasterList[i].dateCode || null,
                    "heatCode":     this.serialMasterList[i].heatCode || null,
                    "quantity":     this.serialMasterList[i].quantity || 1,
                    "transactSn":   0
                };
                newSerialData.push(element);
            }
            this.traceBySerialGridData.set(newSerialData);
        }
    }

    async handleCreatedNcRecordFromRiDmCh(ncRecord: Nonconform, fromModule: string): Promise<void> {
        let letterFieldName = this.stateParams.ncDataInfo.letterFieldName;
        let selectLinesNotSerialNumbers = this.stateParams.ncDataInfo.selectLinesNotSerialNumbers;
        let selectedLetters = this.stateParams.ncDataInfo.selectedLetters;
        let parentLines: LinkedNcCreationLineLetterType[] = this.stateParams.ncDataInfo.parentLines;
        let promiseList: Promise<Ncline>[] = [];
        for (let j = 0; j < parentLines.length; j++) {
            if (selectLinesNotSerialNumbers ||
               (selectedLetters[0] && parentLines[j][letterFieldName] == selectedLetters[0][letterFieldName])) {
                promiseList.push(this.getNcLineItem(ncRecord.ncsn, j, this.userData.businessUnit, parentLines[j]));
            }
        }
        let ncLineList = await Promise.all(promiseList);
        if (!listNullOrEmpty(ncLineList)) {
            let param_B = {
                "ncLineList":   ncLineList,
                "ncsn":         ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            this.ncIdentificationService.saveNcDiscrepancy(param_B)
                .subscribe(data1 => {
                    let message = data1.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                        }
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (fromModule == "RI") {
                            this.createLinkedNcFromRICallback(ncRecord);
                        } else if (fromModule == "CH") {
                            this.createLinkedNcFromCHCallback(ncRecord, selectedLetters);
                        }
                    }
                });
        } else {
            if (fromModule == "RI") {
                this.createLinkedNcFromRICallback(ncRecord);
            } else if (fromModule == "CH") {
                this.createLinkedNcFromCHCallback(ncRecord, selectedLetters);
            }
        }
    }

    async handleCreatedNcRecordFromGTRepair(ncRecord: Nonconform): Promise<void> {
        let letterFieldName = this.stateParams.ncDataInfo.letterFieldName;
        let selectLinesNotSerialNumbers = this.stateParams.ncDataInfo.selectLinesNotSerialNumbers;
        let selectedLetters = this.stateParams.ncDataInfo.selectedLetters;
        let parentLines: LinkedNcCreationLineLetterType[] = lodash.get(this.stateParams, "ncDataInfo.parentLines", []);
        let promiseList: Promise<Ncline>[] = [];
        for (let j = 0; j < parentLines.length; j++) {
            if (selectLinesNotSerialNumbers ||
               (selectedLetters[0] && parentLines[j][letterFieldName] == selectedLetters[0][letterFieldName])) {
                promiseList.push(this.getNcLineItem(ncRecord.ncsn, j, this.userData.businessUnit,
                    parentLines[j], parentLines[j].defectQty));
            }
        }
        let ncLineList = await Promise.all(promiseList);
        if (!listNullOrEmpty(ncLineList)) {
            let param_B: NclineListDTO = {
                "ncLineList":   ncLineList,
                "ncsn":         ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            return firstValueFrom(this.nonconformanceService.saveNcDiscrepancy(param_B))
                .then(data1 => {
                    let message = data1.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                        }
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.createLinkedNcFromGTRepairCallback();
                    }
                });
        } else {
            this.createLinkedNcFromGTRepairCallback();
        }
    }

    async handleCreatedNcRecordFromSNTraceableElemTrans(ncRecord: Nonconform): Promise<void> {
        let parentLines: LinkedNcCreationLineLetterType[] = lodash.get(this.stateParams, "ncDataInfo.ncRecordParams.ncLineList", []);

        let promiseList: Promise<Ncline>[] = [];
        for (let j = 0; j < parentLines.length; j++) {
            promiseList.push(this.getNcLineItem(ncRecord.ncsn, j, this.userData.businessUnit,
                parentLines[j], parentLines[j].defectQty));
        }
        let ncLineList = await Promise.all(promiseList);
        if (!listNullOrEmpty(ncLineList)) {
            let param_B: NclineListDTO = {
                "ncLineList":   ncLineList,
                "ncsn":         ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            return firstValueFrom(this.nonconformanceService.saveNcDiscrepancy(param_B))
                .then(data1 => {
                    let message = data1.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                        }
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.createLinkedNcFromSNTraceableElemTransCallback();
                        // parentScope.createLinkedNcCallback(ncRecord, this.selectedLetters);
                    }
                });
        } else {
            this.createLinkedNcFromSNTraceableElemTransCallback();
        }
    }

    async getNcLineItem(ncsn: number, currentNumber: number, businessUnit: string,
            parentLine: LinkedNcCreationLineLetterType, defectQty?: number): Promise<Ncline> {
        let ncLineItem: Ncline = {
            "attachmentGrp":              parentLine.attachmentGrp || 0,
            "attachmentGrpInvestigation": 0,
            "businessUnit":               businessUnit,
            "canumber":                   "",
            "causeCode":                  this.ncType.forceCcPre || "",
            "childDocNcsn":               0,
            "defectCode":                 parentLine.defectCode || '',
            "defectLocation":             parentLine.defectLocation || '',
            "defectQty":                  defectQty ?? 0,
            "detailTaskPlanReq":          "F",
            "dispPn":                     "",
            "dispPnSn":                   "",
            "disposition":                this.ncType.forceDisPre || "",
            "investigationMtsn":          0,
            "isAttachmentRevised":        "F",
            "isInvestAttachmentRevised":  "F",
            "isInvestTextRevised":        parentLine.ncInvestigation ? 'T' : 'F',
            "isLetterDeleted":            "F",
            "isPopupRevised":             "F",
            "isTextRevised":              parentLine.ncDesc ? 'T' : 'F',
            "lineQty":                    0,
            "loginid":                    null,
            "modLinkFrom":                null,
            "modLinkSn":                  0,
            "ncDesc":                     parentLine.ncDesc || '',
            "ncInvestigation":            parentLine.ncInvestigation || '',
            "ncLetter":                   this.getLetterFromNumber(currentNumber),
            "ncLetterOrd":                0,
            "nclineMtsn":                 0,
            "ncsn":                       ncsn,
            "ndate":                      null,
            "popupComplete":              "F",
            "processCode":                this.ncType.forceProcessPre || parentLine.processCode || '',
            "referenceDesignator":        null,
            "revision":                   1
        };
        if (!ncLineItem.ncDesc && !ncLineItem.attachmentGrp && this.ncType.discrepancyDesc) {
            await this.handleDefaultDiscrepancyDesc(ncLineItem);
        }
        return ncLineItem;
    }

    getLetterFromNumber(currentNumber: number): string {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    async handleDefaultDiscrepancyDesc(ncLineItem: Ncline): Promise<void> {
        const params: StandardDispositionListRequestDTO = {
            "shortDesc":    this.ncType.discrepancyDesc,
            "businessUnit": this.userData.businessUnit
        };
        const data = await firstValueFrom(this.angularDataService.getStandardDispositionList(params));
        if (data.message) {
            this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (data.dispositionRecordList?.length) {
            await Promise.all([
                this.getStandardDispMemoText(ncLineItem, data.dispositionRecordList[0]),
                this.copyStandardDispAttachments(ncLineItem, data.dispositionRecordList[0])
            ]);
        }
    }

    async getStandardDispMemoText(ncLineItem: Ncline, dispositionData: GStandardDisp): Promise<void> {
        if (!dispositionData.standDispMtsn) {
            return;
        }
        const params: MemoRequestDTO = {
            "moduleType":   'NC',
            "rStatus":      'A',
            "mtsn":         dispositionData.standDispMtsn,
            "businessUnit": dispositionData.businessUnit
        };
        const data = await firstValueFrom(this.nonconformanceService.getMemoText(params));
        if (data.message) {
            this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            ncLineItem.ncDesc = data.text;
            ncLineItem.isTextRevised = 'T';
        }
    }

    async copyStandardDispAttachments(ncLineItem: Ncline, dispositionData: GStandardDisp): Promise<void> {
        if (!dispositionData.attachmentGrp && !dispositionData.attachmentGrpTemplate) {
            return;
        }
        const copyAttachmentsDTO: AttachmentCopyRequestDTO = {
            copyFromAttachmentDTO: {
                moduleType:            'NC',
                rStatus:               'A',
                businessUnit:          dispositionData.businessUnit,
                attachmentGrp:         dispositionData.attachmentGrp,
                attachmentGrpTemplate: dispositionData.attachmentGrpTemplate
            },
            copyToAttachmentDTO:   {
                moduleType:   'NC',
                businessUnit: this.userData.businessUnit
            }
        };
        ncLineItem.attachmentGrp = await firstValueFrom(this.angularDataService.copyAttachments(copyAttachmentsDTO));
        ncLineItem.isAttachmentRevised = 'T';
    }

    createLinkedNcFromRICallback(ncRecord: Nonconform): void {
        let selectedFailedCriteria = this.stateParams.ncDataInfo.selectedFailedCriteria;
        for (let criterion of selectedFailedCriteria) {
            criterion.childNcsn = ncRecord.ncsn;
        }
        this.saveMultiRow(selectedFailedCriteria);
        this.saveRiTransactForTraceable();
        this.getNcRecordInfoAfterDescrpCreation();
    }

    createLinkedNcFromSNTraceableElemTransCallback(): void {
        this.getNcRecordInfoAfterDescrpCreation();
    }

    createLinkedNcFromGTRepairCallback(): void {
        this.getNcRecordInfoAfterDescrpCreation();
    }

    createLinkedNcFromCHCallback(ncRecord: Nonconform, selectedLetters: LinkedNcCreationLetterTypeForCh[]): void {
        for (let letter of selectedLetters) {
            letter.ncsn = ncRecord.ncsn;
            letter.ncStatus= ncRecord.ncStatus;
        }
        if (this.isTraceBySerial()) {
            let params: ChSerialEvaluationListResponseDTO = {
                "chSerialEvaluationList": selectedLetters
            };
            this.ncIdentificationService.updateChSerialEvaluation(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            let params: ChEvaluationListDTO = {
                "chEvaluation": selectedLetters,
                "chsn":         this.ncRecord.modLinkSn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            this.ncIdentificationService.saveChEvaluation(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
        this.getNcRecordInfoAfterDescrpCreation();
    }

    navigateToParentDoc(): void {
        if (this.ncRecord && this.ncRecord.modLinkSn && this.ncRecord.modLinkFrom) {
            switch (this.ncRecord.modLinkFrom) {
                case "NC":
                    this.navigateToChildNc();
                    break;
                case "RI"://Or any other module
                    //TODO
                    break;
                default:
                    break;
            }
        }
    }

    navigateToChildNc(): void {
        if (this.ncRecord.modLinkSn) {
            this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": this.ncRecord.modLinkSn });
        }
    }

    saveRiTransactForTraceable(): void {
        // let serialNumberArray = this.stateParams.ncDataInfo.ncRecordParams.serialMaster.map(row=> row.serialNumber);
        let tranactList = this.stateParams.ncDataInfo.transactionList;
        if (!listNullOrEmpty(tranactList)) {
            for (let transRec of  tranactList) {
                transRec.riNcsn = this.ncRecord.ncsn;
            }
            let parentRecord = this.stateParams.ncDataInfo.parentRecord;
            let updateRiTransactList = {
                "transactList": tranactList,
                "businessUnit": parentRecord.businessUnit,
                "risn":         parentRecord.risn
            };
            this.ncIdentificationService.saveRiTransactListFromNC(updateRiTransactList).subscribe(() => {});
        }
    }

    saveMultiRow(rowData: RICriteriaRecordDTO[]): Promise<boolean> {
        let parentRecord = this.stateParams.ncDataInfo.parentRecord;

        if (!rowData || rowData.length == 0) {
            return Promise.resolve(false);
        }

        let saveInspectionRowRequestDTO: RIInspectSaveRequestDTO = {
            "risn":                 parentRecord.risn,
            "businessUnit":         parentRecord.businessUnit,
            "riCriteriaRecords":    [],
            "userAcceptedWarnings": [],
            "disableValidation":    true,
            "inspOrigin":           lodash.get(this, "stateParams.ncDataInfo.inspOrigin", null)
        };
        let saveChecks = {
            "isNewCriteriaRow":             false,
            "isNewMeasurement":             false,
            "isTextRevised":                false,
            "isBlankInstRevised":           false,
            "isSuppressedCriteriaClearing": false
        };
        for (let i = 0; i < rowData.length; i++) {
            if (rowData[i]) {
                if (!rowData[i].isNewCriteriaRow) {
                    rowData[i].isNewCriteriaRow = false;
                }
                if (!rowData[i].isNewMeasurement) {
                    rowData[i].isNewMeasurement = false;
                }
                if (!rowData[i].isTextRevised) {
                    rowData[i].isTextRevised = false;
                }
                if (!rowData[i].isBlankInstRevised) {
                    rowData[i].isBlankInstRevised = false;
                }
                if (!rowData[i].isSuppressedCriteriaClearing) {
                    rowData[i].isSuppressedCriteriaClearing = false;
                }
            }
        }
        for (let i = 0; i < rowData.length; i++) {
            if (rowData[i]) {

                // rowData[i] = lodash.merge({}, saveChecks, rowData[i]); //set some defaults.
                saveInspectionRowRequestDTO.riCriteriaRecords.push(lodash.merge({}, saveChecks, rowData[i]));
            }
            //$log.info('this.rowDelta', this.rowDelta); //could be useful
        }

        return firstValueFrom(this.ncIdentificationService.riSaveRiCriteriaList(saveInspectionRowRequestDTO)).then(data => {
            let result = data;
            if (!result.message) {
                return true;
            }
        });
    }

    getNcRecordInfoAfterDescrpCreation(ncNumber?: string, ncsn?: number): Promise<void> {
        let reqParams: NonconformanceGetRequestDTO = {
            "ncnumber":       ncNumber ? ncNumber : this.ncRecord.ncnumber,
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "ncsn":           ncsn ? ncsn : this.ncRecord.ncsn,
            "siteCode":       this.ncRecord.siteCode,
            "supplierNumber": this.ncRecord.ncSupplier,
            "securityGroups": this.userData.securityGroups
        };

        return firstValueFrom(this.ncIdentificationService.getNcRecord(reqParams))
            .then(ncData => {
                if (ncData.message) {
                    this.tipSharedService.messageDialogBoxService.show(ncData.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //let self = this;
                    if (this.ncRecord.ncsn || ncsn) {
                        this.domain.setNcData(ncData);
                        this.ncRecord = ncData.ncRecord;
                        this.ncData = this.domain.getNcData();
                    }
                    this.checkDuplicateSerialsInOtherNC();
                }
            });
    }

    supplierDrillDownOpen(): void {
        this.showInfoDrilldownFrom(this.ncRecord.ncSupplier, this.lang().SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.ncRecord.siteCode);
    }

    partNumberDrillDownOpen(): void {
        this.showInfoDrilldownFrom(this.ncRecord.ncPn, this.lang().PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    drillDownOwner(): void {
        this.showInfoDrilldownFrom(this.ncRecord.owner, this.lang().OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    showInfoDrilldownFrom(fieldData: string, caption: string, type: InfoDrillDownType, fieldData2?: string): void {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            this.showInfoDrillDown(caption, params);
        }
    }

    showHideQtySection(): void {
        setTimeout(()=>{
            this.isQtySectionVisible.set(!listNullOrEmpty(this.quantityView()));
        });
    }

    isPriorityReadOnly(): boolean {
        let result = false;
        if (this.isShopFloorNcViewOnly() || this.getIsStatusViewOnly()) {
            result = true;
        } else if (this.ncRecord && this.ncType) {
            if (this.ncPwAdmin && this.ncPwAdmin.allowMaintainPriority == "T" ) {
                result = true;
            }
            let allStatusList = ["WA", "WCL", "WCA", "WD", "WPD", "SPR", "CLS"];
            if (this.checkEditableAccess(this.ncType.editNcPriorityWoReverse, allStatusList) == "T") {
                result = true;
            }
        } else {
            result = true;
        }
        return result;
    }

    isDueDateReadOnly(): boolean {
        if (this.isShopFloorNcViewOnly() || this.getIsStatusViewOnly()) {
            return true;
        } else if (this.ncRecord && this.ncType) {
            if (this.ncType.editDateDueWoReverse == "F" && this.ncRecord.ncStatus != "NEW" && this.ncRecord.ncStatus != "SPR" && this.ncRecord.ncStatus != "WPD") {
                return true;
            } else if (this.ncType.editDateDueWoReverse == "T" && this.ncRecord.ncStatus != "CLS" && this.ncRecord.ncStatus != "NEW" && this.ncPwAdmin.alwEditWoRev == "F") {
                return true;
            } else if (this.ncType.editDateDueWoReverse == "T" && this.ncRecord.ncStatus == "CLS" && this.ncPwAdmin.alwEditWoRevCls == "F") {
                return true;
            } else {
                return false;
            }
        } else {
            return true;
        }
    }

    isFieldReadOnly(field: string): boolean {
        if (this.isShopFloorNcViewOnly() || this.getIsStatusViewOnly()) {
            return true;
        } else if (this.ncRecord && this.ncType && this.ncPwAdmin) {
            if (this.ncRecord.ncStatus === 'NEW') return false;
            let pwadminFlag = this.ncRecord.ncStatus == 'CLS' ? this.ncPwAdmin.alwEditWoRevCls : this.ncPwAdmin.alwEditWoRev;
            return this.domain.isNcCreating() ? false : !(pwadminFlag == 'T' && this.ncType[field] == 'T');
        } else {
            return true;
        }
    }

    openOwnerFindForm(): void {
        this.loginIdFormType = "owner";
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    isNcPopulatedFromRI(): boolean {
        return this.ncRecord.modLinkFrom == "RI" && !this.isNullOrEmpty(this.ncRecord.modLinkSn);
    }

    isNcPopulatedFromIP(): boolean {
        return this.ncRecord.modLinkFrom == "IP" && !this.isNullOrEmpty(this.ncRecord.modLinkSn);
    }

    getNcSerialListGridConfigs(): TipGridConfig<NcSerialList> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncSerialListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.ncIdentificationService.getNcSerialListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        return gridConfig;
    }

    getRouting() {
        let params = {
            "workOrder":     this.ncRecord.workOrder,
            "operationCode": this.ncRecord.operationCode,
            "stepOrder":     this.ncRecord.stepOrder,
            "stepOrderSub":  this.ncRecord.stepOrderSub,
            "businessUnit":  this.userData.businessUnit
        };
        return firstValueFrom(this.ncIdentificationService.getWorkOrderOperationStepsListFindForm(params)).then(data => {
            if (data.message) {
                return data.message;
            } else {
                this.ncRecord.operationCode = data.operationCode;
                this.ncRecord.stepOrder = data.stepOrder;
                this.ncRecord.stepOrderSub = data.stepOrderSub;
                this.stepQty = data.stepQty;
                return null;
            }
        });
    }

    stepOrderModified() {
        if(!this.ncRecord.stepOrder || !isNumericString(this.ncRecord.stepOrder)) {
            return;
        }

        this.isValidStepOrder(false).then(isValid => {
            if(isValid) {
                this.getRouting().then(() => this.checkNcQuantity());
            } else {
                this.focusId = "stepOrder";
                this.doFocus();
            }
        })
    }

    subStepOrderModified() {
        if(!this.ncRecord.stepOrderSub || !isNumericString(this.ncRecord.stepOrderSub)) {
            return;
        }

        this.isValidStepOrder(true).then(isValid => {
            if(isValid) {
                this.getRouting().then(() => this.checkNcQuantity());
            } else {
                this.focusId = "stepOrderSub";
                this.doFocus();
            }
        })
    }

    isValidStepOrder(isSubStepOrder: boolean = false): Promise<boolean> {
        if(!this.ncRecord.workOrder) {
            let warningMessage = this.getVariMessage("PLEASE_ENTER_VALID_WORK_ORDER_BEFORE_CONTINUING");
            return this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                return false;
            });
        }

        let params : GetGWorkOrderOperationStepsListRequestDTO = {
            workOrder:             this.ncRecord.workOrder,
            operationCode:         this.ncRecord.operationCode,
            businessUnit:          this.userData.businessUnit,
            fromWorkOrderHoldStep: false
        };

        return firstValueFrom(this.angularDataService.findWorkOrderOperationStepsListFormView(params)).then(data =>{
            if (data?.message) {
                let warningMessage = this.getVariMessage(data.message);
                return this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    return false;
                })
            } else {
                let code = null;
                if(data?.operationCodeList.length > 0) {
                    code = data.operationCodeList.find(oc => isSubStepOrder ? oc.stepOrderSub === +this.ncRecord.stepOrderSub : oc.stepOrder === +this.ncRecord.stepOrder);
                }

                if(code) {
                    this.ncRecord.operationCode = code.operationCode;
                    this.ncRecord.stepOrder = code.stepOrder;
                    this.ncRecord.stepOrderSub = code.stepOrderSub;
                    return true;
                } else {
                    let warningMessage = this.getVariMessage("NO_ROUTING_EXISTS_FOR_WORK_ORDER_STEP");
                    return this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        return false;
                    })
                }
            }
        });
    }

    locationFactoryWorkCenterChanged(): void {
        let locateCode: string = this.physicalAccountabilityModalOpened() ? this.currentPhysAccountability.ncLocation : this.ncRecord.ncLocation;
        if (this.ncType.useLocationFactoryRel == "T" && !isNullOrEmptyString(this.ncRecord.ncFactoryCode) && !isNullOrEmptyString(locateCode)) {
            let params: LocationCodeListRequestDTO = {
                locateCode:     locateCode,
                businessUnit:   this.userData.businessUnit
            }
            this.ncIdentificationService.getLocationFactoryRelList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let relations: LocationFactoryRelDTO[] = data.locationFactoryRelList ? data.locationFactoryRelList : [];
                    let exist: boolean = relations.some(rel => rel.factoryCode == this.ncRecord.ncFactoryCode);
                    if (!exist) {
                        this.ncRecord.ncFactoryCode = "";
                        this.refreshDataSource.update(v => v + 1);
                        this.showMessageBox("FACTORY_INVALID_AGAINST_LOCATION", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
            });
        }
        if (this.ncType.useLocationWorkCenterRel == "T" && !isNullOrEmptyString(this.ncRecord.workCenter) && !isNullOrEmptyString(locateCode)) {
            let params: LocationCodeListRequestDTO = {
                locateCode:     locateCode,
                businessUnit:   this.userData.businessUnit
            }
            this.ncIdentificationService.getLocationWorkCenterRelList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let relations: LocationWorkCenterRelDTO[] = data.locationWorkCenterRelList ? data.locationWorkCenterRelList : [];
                    let exist: boolean = relations.some(rel => rel.workCenter == this.ncRecord.workCenter);
                    if (!exist) {
                        this.ncRecord.workCenter = "";
                        this.refreshDataSource.update(v => v + 1);
                        this.showMessageBox("WORK_CENTER_INVAILD_AGAINST_LOCATION", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
            });
        }

        // Check for bin location auto-population when location code changes
        this.checkLocationToBinLocationAutoPopulation(locateCode);
    }

    private checkLocationToBinLocationAutoPopulation(locateCode: string): void {
        // Only check if location code is provided
        if (!isNullOrEmptyString(locateCode)) {
            // Get related bin locations for this location code to check auto-population
            let binLocationParams = {
                locationCode: locateCode,
                binLocationCode: '',
                binLocationCodeDesc: ''
            };

            this.angularDataService.findBinLocList(binLocationParams).subscribe(binData => {
                if (binData && binData.list) {
                    // If exactly one bin location is related, auto-populate it
                    if (binData.list.length === 1) {
                        this.ncRecord.binLocationCode = binData.list[0].binLocationCode;
                        this.dataModified();
                    } else if (binData.list.length === 0) {
                        // If no related bin locations found, clear bin location field
                        this.ncRecord.binLocationCode = '';
                        this.dataModified();
                    }
                    // If multiple bin locations exist, leave bin location field as-is for user selection
                }
            });
        } else {
            // If location code is cleared, clear bin location as well
            if (!isNullOrEmptyString(this.ncRecord.binLocationCode)) {
                this.ncRecord.binLocationCode = '';
                this.dataModified();
            }
        }
    }

    goToNCSelectedFromPartSerialCombModal(row?: any) {
       let data = row.data;
       if (data.ncsn) {
            this.domain.fromPartSerialModal.set(true);
            this.domain.partSerialModalParentNc = this.ncRecord.ncsn;
            this.domain.parentStateToReturn = this.domain.stateToReturn;
            this.domain.modLinkNc = this.domain.getNcData().ncRecord.modLinkFrom;
            hideModal('#NcSerialList');
            if (!this.domain.isShopFloorNc()) {
                this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": data.ncsn });
            } else {
                this.navigate(['/app/shopfloorexecution/sfenonconformance/sfencidentification'], { "ncsn": data.ncsn });
            }
       }

    }

    partNumberChanged() : void {
        this.dataModified();
        this.dmWhereUsedDataChanged.set(true);
    }

    workOrderMatchedWithNCTraceability(): Promise<boolean> {
        if (!isNullOrEmpty(this.ncRecord.workOrder)) {
            let params = {
                "workOrder":    this.ncRecord.workOrder,
                "businessUnit": this.userData.businessUnit};

            return firstValueFrom(this.tipSharedService.angularDataService.findSerialAssignList(params)).then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    let workOrderIsSerialized = data.serialAssignList.length > 0 ? true : false;
                    if (this.serialMasterList && this.serialMasterList.length > 0 && this.serialMasterList.some(item => item.isSerialNumberTraceable)) {
                        return workOrderIsSerialized ? true : false;
                    }
                    return workOrderIsSerialized ? false : true;
                }
            });
        } else {
            return Promise.resolve(true);
        }
    }

    itemMasterMatchedWithNCTraceability(): boolean {
        if (this.partInfo && this.partInfo.isValid) {
            let itemMasterIsSerialized: boolean = this.itemMasterRequiresTraceability();
            if (this.serialMasterList && this.serialMasterList.length > 0) {
                return itemMasterIsSerialized ? true : false;
            }
            return itemMasterIsSerialized ? false : true;
        } else {
            return true;
        }
    }

    itemMasterRequiresTraceability(): boolean {
        if (this.partInfo && this.partInfo.isValid) {
            return this.partInfo.traceByLotCode == 'T' ||
                   this.partInfo.traceByDateCode == 'T' ||
                   this.partInfo.traceByHeatCode == 'T' ||
                   this.partInfo.traceBySerialNumber == 'T';
        }
        return false;
    }

    receiverMatchedWithNCTraceability(): Promise<boolean> {
        if (!isNullOrEmpty(this.ncRecord.ncRecNum)) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "receiverNum": this.ncRecord.ncRecNum,
                "isSerialized": true,
                "isLotControlled": true,
                "isLotAndSerialized": true
            };
            return firstValueFrom(this.tipSharedService.angularDataService.getReceiverTracebility(params)).then(response => {
                let data = response.body;
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    let receiverHasTraceability = data.receiverTraceabilityList && data.receiverTraceabilityList.length > 0;
                    if (this.serialMasterList && this.serialMasterList.length > 0) {
                        return receiverHasTraceability ? true : false;
                    }
                    return receiverHasTraceability ? false : true;
                }
            });
        } else {
            return Promise.resolve(true);
        }
    }

    /**
     * Bug 2668145: NC records generated from GT Process do not carry an item-master tie
     * (tool/gage records aren't part numbers), so the item-master traceability check would
     * always fail and block the user from returning to GT or completing calibration.
     */
    private isFromGtProcess(): boolean {
        return this.stateParams.fromModule === 'GT_PROCESS';
    }

    checkWoPnMatchedWithNCTraceability(): Promise<void> {
        if (this.domain.getNcType().invokeTraceControl == 'N') {
            return Promise.resolve();
        }

        return this.workOrderMatchedWithNCTraceability().then(woMatched => {
            if (!woMatched) {
                return this.handleTraceabilityMismatch("work order's");
            }

            return this.receiverMatchedWithNCTraceability().then(receiverMatched => {
                if (!receiverMatched) {
                    return this.handleTraceabilityMismatch("receiver's");
                }

                if (!this.isFromGtProcess() && !this.itemMasterMatchedWithNCTraceability()) {
                    return this.handleTraceabilityMismatch("item master's");
                }

                return Promise.resolve();
            });
        });
    }

    handleTraceabilityMismatch(parameter): Promise<void> {
        if (this.domain.getNcType().invokeTraceControl == 'M') {
            let warningMessage = this.getVariMessage("NCTYPE_INVOKE_TRACE_CONTROL_SOFT");
            warningMessage = warningMessage.replace("%1%", parameter);
            return this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    return Promise.resolve();
                } else {
                    return Promise.reject();
                }
            });
        } else {
            let warningMessage = this.getVariMessage("NCTYPE_INVOKE_TRACE_CONTROL_HARD");
            warningMessage = warningMessage.replace("%1%", parameter);
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return Promise.reject();
        }
    }

    setPartExtendedCost(): void {
        if (this.ncRecord.ncQtyNc && this.ncRecord.ncPnCost) {
            this.ncRecord.partExtendedCost = this.roundDecimal(this.ncRecord.ncPnCost * this.ncRecord.ncQtyNc);
        } else {
            this.ncRecord.partExtendedCost = null;
        }
    }

    preventStopCallback(e: TipUiSortableEvent) {
        return this.isGtToolFieldsNotActivated(e);
    }

    preventUpdateCallback(e: TipUiSortableEvent) {
        if (this.isGtToolFieldsNotActivated(e)) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("ASSET_NUMBER_AND_DESCRIPTION_ARE_NOT_APPLICABLE_TO_NC_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    isGtToolFieldsNotActivated(e: TipUiSortableEvent) {
        return (['ncToolNum', 'ncToolDesc', 'gtCommRefNum'].includes(e.model?.id) && this.ncType.activateGtFieldSection == 'F');
    }

    openProcedureCodeFindForm() {
        this.procedureCodeFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    procedureCodeFindFormGridClickOK(selectedRow: ProcedureCodeFindFormEvent) {
        this.ncRecord.gtCommRefNum = selectedRow[0].commRefNum;
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    setSupplierAndSiteCodeReadOnly(isFirstCall: boolean = false, isInvalidPoForSupplierRestricted: boolean = false) {
		this.isSupplierAndSiteCodeReadOnly(isFirstCall, isInvalidPoForSupplierRestricted).then(isFieldReadOnly => {
			if (this.lookUpUIElementById?.has("ncSupplier")) {
				this.lookUpUIElementById.get("ncSupplier").isReadOnly = (isFieldReadOnly || this.ncType.lockSupplierFld == 'T');
			}
			if (this.lookUpUIElementById?.has("siteCode")) {
				this.lookUpUIElementById.get("siteCode").isReadOnly = (isFieldReadOnly || this.ncType.lockSiteCode == 'T') ;
			}
		});

    }

	validatePoValues(): boolean {
        return (this.ncRecord?.ncPo && this.ncRecord.ncLn != null && this.ncRecord.releaseNum != null);
    }

	isPoValuesUpdated(): boolean {
        return (this.ncRecord?.ncPo != this.originalPONumber || this.ncRecord.ncLn != this.originalPOLineNumber || this.ncRecord.releaseNum != this.originalReleaseNumber);
    }

	lookUpPODetailsBeforeUpdate() {
        this.originalPONumber = this.ncRecord.ncPo;
        this.originalPOLineNumber = this.ncRecord.ncLn;
        this.originalReleaseNumber = this.ncRecord.releaseNum;
    }

    isValidSupplierAndPoNumberCombination(isInvalidPoForSupplierRestricted: boolean = false): boolean {
        if(this.domain.supplierRestrictionObj.supplierRestricted) {
            return !isInvalidPoForSupplierRestricted;
        }
        return !isNullOrEmptyZeroAsNotNull(this.ncRecord.ncSupplier);
    }

    isSupplierAndSiteCodeReadOnly(needValidationCheck: boolean = false, isInvalidPoForSupplierRestricted: boolean =false): Promise<boolean> {
		if(!needValidationCheck) {
			return Promise.resolve((this.validatePoValues() && this.isValidSupplierAndPoNumberCombination(isInvalidPoForSupplierRestricted)) ||
			this.readOnlyBasedOnSupplier("ncSupplier") || this.getIsStatusViewOnly());
		} else {
			return this.isValidPo().then(isValidPoNumber => {
				if((this.validatePoValues() && isValidPoNumber) ||
				this.readOnlyBasedOnSupplier("ncSupplier") || this.getIsStatusViewOnly() ) {
					return true;
				} else {
					return false;
				}
			})
		}
	}

    isValidPo(): Promise<boolean> {
		// Validate required fields before making API call
		if (!this.userData?.businessUnit || !this.ncRecord?.ncPo || this.ncRecord.ncLn == null || this.ncRecord.releaseNum == null) {
			return Promise.resolve(false);
		}

		let params = {
			"businessUnit": this.userData.businessUnit,
			"poNumber":     (this.ncRecord.ncPo).toUpperCase(),
			"poLine":       this.ncRecord.ncLn,
			"releaseNum":   this.ncRecord.releaseNum
		};
		let isValidPoNumber = true;
		return firstValueFrom(this.ncIdentificationService.validatePO(params))
			.then(data => {
				if(isNullOrEmptyZeroAsNotNull(data.supplier)) {
					isValidPoNumber = false;
				}
				return isValidPoNumber;
			})
			.catch(error => {
				// Handle API errors to prevent unhandled promise rejections
				console.error('Error validating PO:', error);
				return false;
			});
	}

    updateSupplierAndSiteCodeField(isFirstCall: boolean = false, data?: any) {
		let isInvalidPoForSupplierRestricted: boolean = false;
        let ncSupplier = "";
        if(!isNullOrEmptyZeroAsNotNull(data?.ncSupplier)) {
            ncSupplier = data?.ncSupplier;
        } else if(!isNullOrEmptyZeroAsNotNull(data?.supplier)) {
            ncSupplier = data?.supplier;
        }
        if((!isNullOrEmptyZeroAsNotNull(ncSupplier) && this.domain.supplierRestrictionObj.supplierRestricted) || !this.domain.supplierRestrictionObj.supplierRestricted) {
            this.ncRecord.ncSupplier = ncSupplier;
            this.ncRecord.siteCode = !isNullOrEmptyZeroAsNotNull(data?.siteCode) ? data?.siteCode : "";;
        } else {
            this.ncRecord.ncSupplier = this.userData.restrictSupplier;
            this.ncRecord.siteCode = this.userData.restrictSupplierSite;
            isInvalidPoForSupplierRestricted = true;
        }
		this.setSupplierAndSiteCodeReadOnly(isFirstCall, isInvalidPoForSupplierRestricted);
	}

    handleHierarchicalCustomElementFlowOverFromRI(): void {
        // Step 1: First populate custom elements from RI that have flow-over enabled and have values
        let riCustomElementsData = [];
        if (this.stateParams.ncDataInfo && this.stateParams.ncDataInfo.ncRecordParams && !listNullOrEmpty(this.stateParams.ncDataInfo.ncRecordParams.customElementsData)) {
            riCustomElementsData = this.stateParams.ncDataInfo.ncRecordParams.customElementsData;
            let moduleNameforMemoText = this.stateParams.ncDataInfo.ncRecordParams.fromModuleName ? this.stateParams.ncDataInfo.ncRecordParams.fromModuleName : "NC";
            this.assignCustomDataToElement(riCustomElementsData, false, moduleNameforMemoText, this.loadCustomDataFromOtherModule);
        }

        // Step 2: For remaining custom elements, check if they have flow-over enabled from part number
        if (this.ncRecord && this.ncRecord.ncPn) {
            this.handleFlowableCustomElementFromItemMasterForNC(this.ncRecord.ncPn, riCustomElementsData);
        }
    }

    handleFlowableCustomElementFromItemMasterForNC(partNumber: string, riCustomElementsData: any[]): void {
        if (!partNumber) {
            return;
        }

        let itemMasterRequestDTO: ItemMasterRequestDTO = {
            partNumber: partNumber,
            businessUnit: this.userData.businessUnit
        };

        this.tipSharedService.angularDataService.getItemMaster(itemMasterRequestDTO).subscribe(data => {
            if (data && data.body && data.body.itemMaster && !listNullOrEmpty(data.body.itemMaster.customDataFromDbo)) {
                this.flowItemMasterCustomDataToNcRecHierarchical(data.body.itemMaster.customDataFromDbo, riCustomElementsData);
            }
        });
    }

    flowItemMasterCustomDataToNcRecHierarchical(itemMasterCustomData: any[], riCustomElementsData: any[]): void {
        if (listNullOrEmpty(itemMasterCustomData)) {
            return;
        }

        // Create a set of element IDs that were already populated from RI
        let riElementIds = new Set();
        if (!listNullOrEmpty(riCustomElementsData)) {
            riCustomElementsData.forEach(riElement => {
                if (riElement.elementId && (riElement.textValue || riElement.numberValue || riElement.dateValue || riElement.textMtsn)) {
                    riElementIds.add(riElement.elementId);
                }
            });
        }

        // Filter item master data to only include elements that:
        // 1. Have flow-over enabled (flowOver == 'T')
        // 2. Were not already populated from RI
        // 3. Have values to flow over
        let flowableCustomElementsData = itemMasterCustomData.filter(element => {
            return element.flowOver == 'T' &&
                   !riElementIds.has(element.elementId) &&
                   (element.textValue || element.numberValue || element.dateValue);
        });

        if (!listNullOrEmpty(flowableCustomElementsData)) {
            this.assignCustomDataToElement(flowableCustomElementsData, false, "G", true);
        }
    }

    handleFlowableCustomElementFromReceiver(receiverData: any): void {
        if (!receiverData || !receiverData.risn) {
            return;
        }

        // Get custom elements from the receiver (RI record)
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (let key of this.lookUpUIElementById.keys()) {
                if (this.lookUpUIElementById.get(key).isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById.get(key).elementId);
                }
            }
        }

        if (elementIdList.length > 0) {
            let params = {
                "elementId": elementIdList,
                "risn": receiverData.risn,
                "screenName": "receivingInspectionIdentification",
                "businessUnit": receiverData.businessUnit || this.userData.businessUnit
            };

            this.tipSharedService.angularDataService.getSavedCustomElementDataForRi(params).subscribe(data => {
                if (!data.message && data.body && data.body.customElementsData && data.body.customElementsData.length > 0) {
                    // Flow over custom elements from the receiver (RI record)
                    this.assignCustomDataToElement(data.body.customElementsData, false, "RI", true);
                }
            });
        }
    }

    /**
     * Determines if the Physical Accountability button should be disabled
     * @returns true if button should be disabled based on user access, NC creation state, or NC status
     */
    disablePhysicalAccountabilityButton(): boolean {
        return !this.domain.userHasEditAccess() ||
               this.domain.isNcCreating() ||
               this.domain.isNcCreateInit() ||
               this.ncRecord?.ncStatus == 'VD' ||
               !this.domain.relatedNcTypeAllowsEdit();
    }

    openPopup(popupVal: number): void {
        let additionalParams: PopupAdditionalParamsType = {};
        let letter: string = 'A';
        let lineNumber: number =  this.getLineIfPopupDisplaysMultiTabs(popupVal);
        if (lineNumber == -1) {
            lineNumber = null;
        }
        this.openNcPopup(popupVal, !this.canEditPopup(), this.ncRecord, this.isPopupRequiredIdn(), letter, lineNumber, additionalParams);
    }

    isPopupDetailsDisabled(): boolean {
        return !this.ncType?.typeIdnPopup
            || this.isFromNcUIConfig()
            || !this.domain.relatedNcTypeAllowsEdit()
            || !this.ncRecord || !this.ncRecord.ncsn;
    }

    canEditPopup(): boolean {
        return !this.isStatusViewOnly()
            && (this.canEditPopupInStatus(this.ncRecord.ncStatus) || this.canEditPopupWithoutrevesing(this.ncRecord.ncStatus));
    }

    canEditPopupInStatus(status: string): boolean {
        return status === 'NEW';
    }

    canEditPopupWithoutrevesing(status: string): boolean {
        return this.ncType.editPopupWoReverseId === 'T'
            && this.doesPwAdminAllowEditWithoutRevese(status);
    }

    popupDataOkclicked(): void {
        if (this.isPopupRequiredIdn()) {
            let ncRecord = this.ncData.ncRecord;
            ncRecord.popupComplete = 'T';
            this.domain.isNcUpdating.set(true);
            this.saveData();
        }
    }

    /**
     * Validates if the work order has all serial numbers allocated.
     * Checks if serialAssignList.length is less than woQtyToAdd.
     * If validation fails, shows a warning message and returns false.
     * @param data - Response data from findSerialAssignList
     * @returns true if validation passes, false if validation fails
     */
    validateWorkOrderSerialAllocation(data: any): boolean {
        if (data && data.serialAssignList && data.serialAssignList.length < this.woQtyToAdd) {
            this.tipSharedService.messageDialogBoxService.show(
                this.getVariMessage("WORK_ORDER_SERIAL_NUMBERS_NOT_ALL_ALLOCATED"),
                this.enums.MESSAGE_DIALOG_BOX.OK
            );
            return false;
        }
        return true;
    }
}
