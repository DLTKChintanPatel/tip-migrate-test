import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, viewChild, viewChildren, effect, signal, computed} from "@angular/core";
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { ExtendedNonconformanceDTO, ExtendedStringCodes, GCauseCodesExtended, GDefectCodesExtended, GDispCodesExtended, NcLineItem, NcTaskPlanExtended, NonconformanceCommonController } from "../nonconformanceCommon.controller";
import NonconformanceService from "../nonconformance.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NcTypeSetupDomain } from "../ncAdministration/ncTypeSetup/ncTypeSetup.domain";
import NonconformanceDomain from "../nonconformance.domain";
import { NcDispositionService } from "./ncDisposition.service";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { DefectCodeResponseDTO } from "src/sm_client/app/common/dataservice/dto/defectCodeResponseDTO.model";
import { DispositionCodeResponseDTO } from "src/sm_client/app/common/dataservice/dto/dispositionCodeResponseDTO.model";
import * as lodash from 'lodash';
import { TipGridColumn, TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {getAdditionalDmWhereUsedData, sortByLetter} from "src/sm_client/app/utils/tipUtils";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { NcTypeTaskPlanTemplate } from "src/sm_client/app/common/dataservice/domain/ncTypeTaskPlanTemplate.model";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { dateToFrmtDate, dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { NclineDListDTO } from "src/sm_client/app/common/dataservice/dto/nclineDListDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { NcTaskPlanTemplateResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanTemplateResponseDTO.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { NcTaskPlanTemplateLower } from "src/sm_client/app/common/dataservice/domain/ncTaskPlanTemplateLower.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { NcTaskPlanUpdateDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanUpdateDTO.model";
import { NcTaskPlanDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanDTO.model";
import { NcTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model";
import { SnBomLower } from "src/sm_client/app/common/dataservice/domain/snBomLower.model";
import { TcBOMDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcBOMDrilldownRequestDTO.model";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { Ncline } from "src/sm_client/app/common/dataservice/domain/ncline.model";
import { NclineC } from "src/sm_client/app/common/dataservice/domain/nclineC.model";
import { StandardDispositionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/standardDispositionListRequestDTO.model";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { NcLetterAndLineRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncLetterAndLineRequestDTO.model";
import { NcLineDTO } from "src/sm_client/app/common/dataservice/dto/ncLineDTO.model";
import { NclineD } from "src/sm_client/app/common/dataservice/domain/nclineD.model";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { ValidatePartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/validatePartNumberRequestDTO.model";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { TipQaUiSignalComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import { SimpleCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/simpleCodeRequestDTO.model";
import { NcDispositionManagerSaveRequestDto } from "src/sm_client/app/common/dataservice/dto/ncDispositionManagerSaveRequestDTO.model";
import { NcSerialMaster } from "src/sm_client/app/common/dataservice/domain/ncSerialMaster.model";
import { NonconformanceDispositionManagerDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceDispositionManagerDTO.model";
import { DispositionManagerRequestDTO } from "src/sm_client/app/common/dataservice/dto/dispositionManagerRequestDTO.model";
import { NcSerialCls } from "src/sm_client/app/common/dataservice/domain/ncSerialCls.model";
import { NcSerialDispListDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialDispListDTO.model";
import { NcSerialDisp } from "src/sm_client/app/common/dataservice/domain/ncSerialDisp.model";
import { NcSerialCreateDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialCreateDTO.model";
import { StandardDispDTO } from "src/sm_client/app/common/dataservice/dto/standardDispDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { UpdateTraceSplitRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateTraceSplitRequestDTO.model";
import { TraceableElementDTO } from "src/sm_client/app/common/dataservice/dto/traceableElementDTO.model";
import { NcTraceableHistoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTraceableHistoryRequestDTO.model";
import { NcTraceableHistObj } from "src/sm_client/app/common/dataservice/dto/ncTraceableHistObj.model";
import { NcClsLetterRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncClsLetterRequestDTO.model";
import { getSnFromNumber } from "src/sm_client/app/utils/stringUtils";
import Query from "devextreme/data/query"
import { NcTypeExtDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { GRID_CONTAINERS_GENERIC_NAMES, TIP_POPUP_CODE_TYPES, TIP_POPUP_IDS } from "src/sm_client/app/components/common/enums-angular";
import { PopupAdditionalParamsType } from "src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.component";
import { NcTypeListModal, NcTypeListParams } from "src/sm_client/app/components/common/ncTypeListModal/ncTypeListModal.component";
import { NcTypeRecResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeRecResponseDTO.model";

interface NcSerialDisposition extends NcSerialMaster {
    serialNumber?: string;
    ncLetter?: string;
}

interface ExtendedNcDispositionManager extends NonconformanceDispositionManagerDTO {
    actionCompleteBool?: boolean;
    actionCompleteIsEditable?: boolean;
    actionCompleteOriginal?: string;
    updateDateActionCompleted?: boolean;
    inspectionCompleteBool?: boolean;
    inspectionCompleteIsEditable?: boolean;
    inspectionCompleteOriginal?: string;
    updateDateInspected?: boolean;
}

@Component({
    selector: 'nc-disposition',
    templateUrl: './ncDisposition.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent,
        ReassigneeFindFormComponent,
        TipUiSortableComponent,
        PartNumberFindFormComponent,
        DataSegmentFindFormComponent,
        TipZoomMemoFormComponent,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        DxCheckBoxModule,
        GridComponent
    ]
})
export class NcDispositionComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    elementComponentList = viewChildren<TipQaUiSignalComponent>(TipQaUiSignalComponent);
	serialAssignGrid = viewChild.required<GridComponent>('serialAssignGrid');
	dispositionManagerGrid = viewChild.required<GridComponent>('dispositionManagerGrid');
	loginIdGrid = viewChild.required<GridComponent>('loginIdGrid');
	traceGrid = viewChild.required<GridComponent>('traceGrid');
	assignGrid = viewChild.required<GridComponent>('assignGrid');
	standardDispoGrid = viewChild.required<GridComponent>('standardDispoGrid');
	dispositionManagerAuditGrid = viewChild.required<GridComponent>('dispositionManagerAuditGrid');
	llBomListGrid = viewChild.required<GridComponent>('llBomListGrid');
	taskPlanTemplateUpperGrid = viewChild.required<GridComponent>('taskPlanTemplateUpperGrid');
	taskPlanTemplateLowerGrid = viewChild.required<GridComponent>('taskPlanTemplateLowerGrid');
	ncTraceableHistoryGrid = viewChild.required<GridComponent>('ncTraceableHistoryGrid');
	ncTraceableHistoryGridHelper: GridHelper;
	llBomListGridHelper: GridHelper;

    ncDescriptionAttachment = viewChild.required<TipAttachmentBarComponent>("ncDescriptionAttachment");
    actionNeededAttachment = viewChild.required<TipAttachmentBarComponent>("actionNeededAttachment");
    actionTakenAttachment = viewChild.required<TipAttachmentBarComponent>("actionTakenAttachment");
    standardDispoAttachment = viewChild.required<TipAttachmentBarComponent>("standardDispoAttachment");
    addLetterNcDescriptionAttachment = viewChild.required<TipAttachmentBarComponent>("addLetterNcDescriptionAttachment");
    actionNeededAuditAttach = viewChild.required<TipAttachmentBarComponent>("actionNeededAuditAttach");
    actionTakenAuditAttachment = viewChild.required<TipAttachmentBarComponent>("actionTakenAuditAttachment");
    closureAttachment = viewChild.required<TipAttachmentBarComponent>("closureAttachment");
    ncTaskPlanTemplateAttachment = viewChild.required<TipAttachmentBarComponent>("ncTaskPlanTemplateAttachment");
	dispositionAttachSettings: TipAttachmentSettings;
	standardDispoAttachSettings: TipAttachmentSettings;
	investigationAttachSettings: TipAttachmentSettings;
	ncDescriptionAttachSettings: TipAttachmentSettings;
	actionNeededAttachSettings: TipAttachmentSettings;
	actionTakenAttachSettings: TipAttachmentSettings;
	addLetterNcDescriptionAttachSettings: TipAttachmentSettings;
	actionNeededAuditAttachSettings: TipAttachmentSettings;
	actionTakenAuditAttachSettings: TipAttachmentSettings;
	closureAttachmentSettings: TipAttachmentSettings;
	ncTaskTemplateCodeAttachSettings: TipAttachmentSettings;
    ncDescAttachmentSettings: TipAttachmentSettings;

    ncDescriptionComments = viewChild.required<DxHtmlEditorComponent>("ncDescriptionComments");
    actionNeededComments = viewChild.required<DxHtmlEditorComponent>("actionNeededComments");
    actionTakenComments = viewChild.required<DxHtmlEditorComponent>("actionTakenComments");
    standardDispoComments = viewChild.required<DxHtmlEditorComponent>("standardDispoComments");
    addLetterNcDescriptionComments = viewChild.required<DxHtmlEditorComponent>("addLetterNcDescriptionComments");
    actionNeededAuditComments = viewChild.required<DxHtmlEditorComponent>("actionNeededAuditComments");
    actionTakenAuditComments = viewChild.required<DxHtmlEditorComponent>("actionTakenAuditComments");
    closureComments = viewChild.required<DxHtmlEditorComponent>("closureComments");
    ncTaskTemplateComments = viewChild.required<DxHtmlEditorComponent>("ncTaskTemplateComments");

    adminUiDrawer = viewChild<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);
    zoomMemoForm = viewChild.required<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    addedNewLine: boolean;

    dataSegmentFindFormRef = viewChild(DataSegmentFindFormComponent);

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
	partNumberFindFormRef = viewChild<PartNumberFindFormComponent>("partNumberFindFormDisp");

    reassignFindFormRef = viewChild(ReassigneeFindFormComponent);


    sortableOptionsGeneralView: TipUiSortableOptions;
    sortableOptionsSubAssyView: TipUiSortableOptions;
    sortableOptionsPopupView: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    sortableOptionsChildView: TipUiSortableOptions;
	// ✨ Signal-based UI view arrays following Query Component Pattern (CRITICAL for OnPush)
	generalView = signal<TipQaUiElement[]>([]);
	standardView = signal<TipQaUiElement[]>([]);
	subAssyView = signal<TipQaUiElement[]>([]);
	childView = signal<TipQaUiElement[]>([]);

	stateName: string;
	// ✨ Boolean flags as signals (UI state management)
	processClick = signal<boolean>(false);
	isCreateApprovalGroup = signal<boolean>(false);
	llBomListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
	llBomListGenericName: string;
	standardDispoGridContainer: string = 'standardDispoGridContainer';
	serialAssignGridContainer: string = 'serialAssignGridContainer';
	traceGridContainer: string = 'traceGridContainer';
	assignGridContainer: string = 'assignGridContainer';
	loginIdContainer: string = 'loginIdContainer';
	dispositionManagerGridContainer: string = 'dispositionManagerGridContainer';
	dispositionManagerAuditGridContainer: string = 'dispositionManagerAuditGridContainer';
	// ✨ Boolean flags as signals
	internalUser: boolean;
	screenPerm = signal<boolean>(false);
	serialAssignGridData = signal<NcSerialDisposition[]>([]);
	traceGridData = signal<NcSerialDisposition[]>([]);
	assignGridData = signal<NcSerialDisposition[]>([]);
	serialAssignGridConfig = signal<TipGridConfig<NcSerialDisposition>>(null);
	traceGridConfig = signal<TipGridConfig<NcSerialDisposition>>(null);
	assignGridConfig = signal<TipGridConfig<NcSerialDisposition>>(null);
	userClickedOkayForNcInvestWarning: number[] = [];
	currentLetterScope: {currentNumber?: number; letterHighest?: string; highestLine?: string; lineNumber?: number } = {"currentNumber": 0, "letterHighest": ""};
	ncLineItem: NcLineItem = {};
	// ✨ Boolean flags as signals
	isFirstLoad = signal<boolean>(false);
	taskPlanEnable = signal<boolean>(false);
	isStandardTextUsed = signal<boolean>(false);
    detailTaskPlanReqChanged = false;
	hasDependency = signal<boolean>(true);
	dispositionManagerIsIncomplete = signal<boolean>(true);
	ncDescriptionMemoIsReadOnly = signal<boolean>(true);
	actionNeededMemoIsReadOnly = signal<boolean>(true);
	actionTakenMemoIsReadOnly = signal<boolean>(true);
	cannotDelete = signal<boolean>(true);
	useDispositionManager = signal<boolean>(false);
	usePreviousDispositionRecord = signal<boolean>(false);
	isMutipleReceiverAttachedWithNC = signal<boolean>(false);
	textLoadedSet: Set<number> = new Set();
	investTextLoadedSet: Set<number> = new Set();
	// MIGRATION: StateParams replaced with any type for Angular Router compatibility
	stateParams: any;
	fromWOStatus = signal<boolean>(false);
	ipStateData: any
	currentNumber: number;
	ncsn: number;
	previousDisposition: string = "";
	previousActionNeededMemo: string = "";
	previousActionTakenMemo: string = "";
	previousOriginalActionNeededMemo: string = "";
	previousOriginalActionTakenMemo: string = "";
	taskCodeMessage: string;
	isMultipleWorkOrderAttachedWithNC = signal<boolean>(false);
	isMultiWorkWithZeroSplit = signal<boolean>(false);
	isQtyReadOnly = signal<boolean>(false);
	isPrefillComment = signal<boolean>(false);
	taskTemplateModalOpened = signal<boolean>(false);
	acceptedWarning = signal<boolean>(false);
	finishedLoadingDefDispDesc = signal<boolean>(true);
	defectCodes: DefectCodeResponseDTO[] = [{"defectCode": '', "defLongDesc": ''}];
	defectCode: DefectCodeResponseDTO = {};
	dispositionCodes: DispositionCodeResponseDTO[] = [];
	ncTraceableHistoryGridContainer: string;
	ncTraceableHistoryGenericName: string;
	dataLoading = signal<boolean>(false);
	ncTypeTaskPlanTemplates: NcTypeTaskPlanTemplate[];
	serialNumber: string;
	ncStdDisElement: TipQaUiElement;
	addApprovalGrp = signal<boolean>(false);
	letterList: string[];
	navigateBtnClick = signal<boolean>(false);
	checkForTaskPlan = signal<boolean>(false);
    ncDomainData: ExtendedNonconformanceDTO;
    canEditThisStatus = signal<boolean>(false);
    canEditWithoutReverse = signal<boolean>(false);
    isNcNonTraceable = signal<boolean>(false);
    originalActionNeededMemo: string;
    originalActionTakenMemo: string;
    actionNeededMemo = signal<string>('');
    actionTakenMemo = signal<string>('');
    currentLineIndex: number;
    onProcess = signal<boolean>(false);
    origIdx: number;
    forceProcessChildNc = signal<boolean>(false);
    showOverWriteTaskPlan = signal<boolean>(false);
    forceNavigate = signal<boolean>(false);
    taskPlanTemplates = signal<NcTaskPlanTemplateResponseDTO[]>([]);
    taskPlanTemplateUpperGridConfig = signal<TipGridConfig<NcTaskPlanTemplateResponseDTO>>(null);
    taskPlanTemplateLowerGridConfig = signal<TipGridConfig<NcTaskPlanTemplateLower>>(null);
    taskPlanTemplateLower = signal<NcTaskPlanTemplateLower[]>([]);
    taskPlanTemplateUpperGridContainer: string;
    taskPlanTemplateLowerGridContainer: string;
    ncTaskTemplateCodeText = signal<string>('');
    ncTaskPlanGridData: NcTaskPlanDTO[];
    llBomListGridData = signal<SnBomLower[]>([]);
    llBomListGridConfig = signal<TipGridConfig<SnBomLower>>(null);
    selectLlBomResolve: (value: SnBomLower[] | PromiseLike<SnBomLower[]>) => void
    llBomModalOkEnabled = signal<boolean>(false);
    originalNcDescriptionMemo: string;
    ncDescription = signal<string>('');
    originalncDescriptionMemo: string;
    nextStatusAssignee: string;
    loginIdGridData = signal<GApprGroupsToLoginRel[]>([]);
    loginIdGridConfig = signal<TipGridConfig<GApprGroupsToLoginRel>>(null);
    doValidateDispositionCodes = signal<boolean>(false);
    assignToTemp: string;
    selectedLetter = signal<string>(null);
    isStatusViewOnly = signal<boolean>(false);
    autoAssignSerial = signal<boolean>(false);
    canDelete = signal<boolean>(false);
    saveCancelQtyDisable = signal<boolean>(true);
    isSplitDisabled = signal<boolean>(false);
    ncDispositionManagerData = signal<ExtendedNcDispositionManager[]>([]);
    dispositionManagerGridConfig = signal<TipGridConfig<ExtendedNcDispositionManager>>(null);
    dispositionManagerAuditGridConfig = signal<TipGridConfig<ExtendedNcDispositionManager>>(null);
    selectedDisposition: ExtendedNcDispositionManager;
    dispositionCode = signal<string>(null);
    previousNcDescriptionAttachmentGrp: number;
    previousActionNeededAttachmentGrp: number;
    previousActionTakenAttachmentGrp: number;
    disableDisposition = signal<boolean>(false);
    currentRowIsReadOnly = signal<boolean>(false);
    actionNeededMemoTextAudit = signal<string>('');
    actionTakenMemoTextAudit = signal<string>('');
    defectQty = signal<number>(null);
    addLetterNcDescription = signal<string>('');
    letterHighest: string;
    tempHighestLetter: string;
    ncLetters: NcLineDTO[];
    ncLetter = signal<string>(null);
    taskCode = signal<string>(null);
    ncLetterLine: number;
    ncDispositionData: NcDispositionManagerSaveRequestDto;
    descriptionMtsn: number;
    descriptionAttachGrp: number;
    ncDispositionManagerAuditData: NonconformanceDispositionManagerDTO[];
    moveData: NcSerialDisposition[];
    ncSerialMasterListBasedOnLetterForAssign: NcSerialMaster[];
    ncSerialMasterListBasedOnLetterForTrace: NcSerialMaster[];
    ncSerialClsList: NcSerialCls[];
    moveDataTransSn: number[];
    originalSerialAssignGridData: NcSerialDisposition[];
    standardDispoGridData = signal<StandardDispDTO[]>([]);
    standardDispoGridConfig = signal<TipGridConfig<StandardDispDTO>>(null);
    standardDispoModalValue = signal<string>('');
	standardDispAttachTemplate: number;
    continueWithoutSaving = signal<boolean>(false);
    zoomElement: TipQaUiElement;
    splitQty = signal<number>(null);
    ncTraceableHistoryFilterPart = signal<boolean>(false);
    ncTraceableHistoryFilterDisp = signal<boolean>(false);
    ncTraceableHistoryData = signal<NcTraceableHistObj[]>([]);
    ncTraceableHistoryGridConfig = signal<TipGridConfig<NcTraceableHistObj>>(null);
    closureCommentsModel = signal<string>('');
    thisContext: any;
    dispositionManagerIndex: number;
    splittedWarningMsgs: string[];
    prevClsAttachGrp: number;
    ncLineItemCauseCodesList: GCauseCodesExtended[];
    isNcNewLineAdded = signal<boolean>(false);
    processChildNcPending = signal<boolean>(false);

	constructor(public domain: NonconformanceDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public ncTypeSetupDomain: NcTypeSetupDomain, public nonconformanceService: NonconformanceService, private ncDispositionService: NcDispositionService, router: Router) {
        super('ncDisposition', domain, tipSharedService, notificationService, nonconformanceService, router);
        // Setup effects for lazy-loaded components
        effect(() => {
            const comp = this.dataSegmentFindFormRef();
            if (comp) this.dataSegmentFindForm.componentSetter(comp);
        });
        effect(() => {
            const comp = this.partNumberFindFormRef();
            if (comp) this.partNumberFindForm.componentSetter(comp);
        });
        effect(() => {
            const comp = this.reassignFindFormRef();
            if (comp) this.reassignFindForm.componentSetter(comp);
        });

        this.internalUser = this.userData.restrictSupplier == null ? true : false;
        this.screenPerm.set(this.userData.menuAccessMap.NCtsDisposition349 && this.userData.menuAccessMap.NCtsDisposition349.accessType == 'E');
        this.isFromNcUIConfig.set(false);
        this.domain.defaultContacts.set([]);
        this.textLoadedSet = new Set();
        this.investTextLoadedSet = new Set();

        this.domain.isNcUpdating.set(false);
        this.domain.dispositionManagerDispositionChanged.set(false);

        this.taskCodeMessage = this.lang().SELECTION_SETS_FLAGS_ON_GRID;
        this.ncRecord = {};
        this.ncType = {};
        this.ncPwAdmin = {};
        this.domain.updateNcType = this.updateNcType.bind(this);
        this.thisContext = this;
        this.llBomListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LL_BOM_DISP_LIST_GRID_CONTAINER;
        this.taskPlanTemplateUpperGridContainer = 'taskPlanTemplateUpperGridContainer';
        this.taskPlanTemplateLowerGridContainer = 'taskPlanTemplateLowerGridContainer';
        this.ncTraceableHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.NC_TRACEABLE_HISTORY_GRID_CONTAINER;
        this.ncTraceableHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.NC_TRACEABLE_HISTORY_GRID_GENERIC_NAME;
	}

	ngOnInit(): void {
		super.onInit();
        this.siState = this.domain.getSiStateData();
		this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
		this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.fromWOStatus.set(this.stateParams.linkFromWO);
        this.ipStateData = this.stateParams.ipStateData;
        this.currentNumber = this.stateParams.currentNumber;
        this.ncsn = this.stateParams.ncsn;
        this.domain.stateToReturn = this.domain.stateToReturn ? this.domain.stateToReturn : this.stateParams.stateToReturn;

        if (this.stateName.includes('nctypesetupuiconfig')) {
            this.isFromNcUIConfig.set(true);
            this.domain.clear();
            this.domain.setNcType(this.ncTypeSetupDomain.ncType);
            this.domain.ncTypeObject.set(this.ncTypeSetupDomain.ncType);
        }

        this.getDefectCodes().then(data => {
            if (data && data.length) {
                for (let i = 0; i < data.length; i++) {
                    this.defectCodes.push(data[i]);
                }
            }
            this.defectCode = lodash.cloneDeep(this.defectCodes[0]);
        });

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly(true);
        });

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            this.setReadOnlyFlagForSupplierRestrictedUser().then(() => {
                this.dataLoading.set(true);
                this.ncData = this.domain.getNcData();
                this.ncRecord = this.ncData.ncRecord;
                this.ncDataCopy = lodash.cloneDeep(this.ncData);
                this.updateNcLineItem();
                this.textLoadedSet.clear();
                this.investTextLoadedSet.clear();
                this.updateViews();
                this.determineCanEditThisStatus();
                this.enableDisableFields();
                setTimeout(() => {
                    this.dataLoading.set(false);
                }, 250);
            });
        });

		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "RECORD_CHANGED", () => {
            //Called from UI config tab of NC Type Setup
            this.navigateWithReload(this.router.url, {});
        });

		this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.navigateWithReload(this.router.url, {});
        });

		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        });

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_SAVE", () => {
            if (!this.useDispositionManager()) {
                this.saveData(false, true, false, true).catch(() => {
                });
            } else {
                this.saveDataForDispositionManager();
            }
        });

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_PROCESS", () => {
            this.process();
        });

		this.subscribeToEventQueueService(this.domain, "NC_MODIFY_KEY_DATA_UPDATED", () => {
            this.getAllocatedBasedOnLetter();
        });

		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

		this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'ESCAPE_PRESSED_MODAL_CLOSED', () => {
            if (this.taskTemplateModalOpened()) {
                this.taskTemplateModalOpened.set(false);
                this.moveToTaskPlan();
            }
        });

        this.subscribeToEventQueueService(this.domain, "POP_UP_DATA_OK_CLICKED", () => {
            this.popupDataOkclicked();
        });

        this.subscribeToEventQueueService(this.domain, "POP_UP_DATA_CANCEL_CLICKED", () => {
            this.popupDataCancelclicked();
        });

        if (this.stateParams.reverse) {
            this.handleReverse();
        }

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.navigateWithReload(this.router.url, {});
        });
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {
		this.llBomListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.llBomListGridContainer, this.llBomListGenericName, this.llBomListGrid().getGridInstance());
		this.ncTraceableHistoryGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.ncTraceableHistoryGridContainer, this.ncTraceableHistoryGenericName, this.ncTraceableHistoryGrid().getGridInstance());
        this.setEditorConfigForTemplateSelect();
        this.setEditorConfigForStandardDisp();
        this.setEditorConfigForAddLetterNcDescription();
        this.setEditorConfigForActionNeededMemoAudit();
        this.setEditorConfigForActionTakenMemoAudit();
        this.setEditorConfig();
        if (this.stateName.includes('nctypesetupuiconfig')) {
            this.setLanguageFromUiConfiguration();
        }

        if (this.isFromNcUIConfig() && this.userData.isWebAdmin) {
            this.adminUiDrawer()?.handleAdminUIPaneOpenClose("NCDispositionId", false);
        }

        this.setIsStatusViewOnly(false);
        this.ensureDomainNcDataLoaded().then(() => {
            this.loadData();
        });

        this.updateProcessEnabled();

        if (!isObjectNullOrEmpty(this.lang())) {
            this.serialAssignGridConfig.set(this.getSerialAssignGridConfig());
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.serialAssignGridConfig.set(this.getSerialAssignGridConfig());
            });
        }
	}

	setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "ncTypeSetupDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }

        GridHelper.updateGridColumns(this.serialAssignGrid(), this.ncDispositionService.getSerialAssignGridColumns(this.lang()));
    }

    updateProcessEnabled(): void {
        this.domain.setProcessEnabled(!this.dispositionManagerIsIncomplete() && this.domain.userHasEditAccess()
                && this.ncRecord.ncStatus == 'WD' && this.screenPerm() && this.ncPwAdmin.allowProcDis == 'T' && this.domain.relatedNcTypeAllowsEdit()
                && !this.domain.readOnlyForSupplierRestrictedUser());
    }

    updateNcLineItem(): void {
        let currentNumber = ( !isNullOrUndefined(this.currentNumber) && this.currentNumber > -1) ?
            this.currentNumber :
            (this.domain.currentSelectedLetter) ?
                this.getCurrentSelectedLetterIndex() : 0;
        this.setNcLIneItem(this.getNCLineDisposition(currentNumber));
        this.populateCodes();
    }

    loadData(): void {
        let isFromChildNc: boolean = !objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData) &&
                this.domain.getNcData().ncRecord.ncsn == this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncsn;
        if (this.ncsn && !isFromChildNc) {
            let request: NonconformanceGetRequestDTO = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           this.ncsn,
                "isNcViewOnly":   false,
                "securityGroups": this.userData.securityGroups};
            this.nonconformanceService.getNcRecord(request)
                .subscribe(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setNcData(data);
                        this.ncData = this.domain.getNcData();
                        this.ncDataCopy = lodash.cloneDeep(this.ncData);
                        this.ncData.nclines = sortByLetter(this.ncData.nclines, item => item.ncLetter);
                        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
                        this.domain.setNcType(this.ncType);
                        this.domain.ncTypeObject.set(this.ncType);
                        this.ncRecord = this.ncData.ncRecord;
                        this.updateNcLineItem();
                        this.textLoadedSet.clear();
                        this.investTextLoadedSet.clear();
                        this.updateViews();
                        this.updateWithNcRecord(this.ncRecord); // TESTING THIS
                    }
                });
        }

        // No need to check where it came from, ncList always loads current record
        this.dataLoading.set(true);
        this.ncData = this.domain.getNcData();
        this.ncDataCopy = lodash.cloneDeep(this.ncData);
        this.ncRecord = this.ncData.ncRecord;
        this.getNcTypeTaskPlanTemplates().then(ncTypeTaskPlanTemplates => {
            this.ncTypeTaskPlanTemplates = ncTypeTaskPlanTemplates;
        });
        // }
        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        this.ncPwAdmin = this.domain.getPwAdmin();
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts();
        }
        if(isFromChildNc) {
            this.handleChildNcCreation();
        }
        if (this.ncRecord) {
            this.useDispositionManager.set(this.ncType.activateDispositionManager === 'T' && this.ncRecord.ncSerials !== 'F' && this.ncRecord.ncQtyNc === 1);

            if(!isFromChildNc) {
                this.updateNcLineItem();
            }

            // BEGIN FROM DISPOSITION MANAGER
            if (this.useDispositionManager()) {
                this.serialNumber = this.ncData.serialMaster[0].serialNumber;
                let nonconformanceGetRequestDto: NonconformanceGetRequestDTO = {};
                nonconformanceGetRequestDto.businessUnit = this.userData.businessUnit;
                nonconformanceGetRequestDto.loginId = this.userData.loginId;
                nonconformanceGetRequestDto.ncsn = this.ncRecord.ncsn;
                this.getDispositionManagerData(nonconformanceGetRequestDto);
                this.getDispositionCodes(this.ncData.ncTypeObject.useDisToTypRel).then(data => {
                    if (data && data.length) {
                        for (let i = 0; i < data.length; i++) {
                            this.dispositionCodes.push(data[i]);
                        }
                    }
                });
                setTimeout(() => {
                    this.setEditorConfigForNcDesc();
                    this.setEditorConfigForActionNeededMemo();
                    this.setEditorConfigForActionTakenMemo();
                }, 0);
            } else {
                this.dispositionManagerIsIncomplete.set(false);
            }
            // END FROM DISPOSITION MANAGER;

            this.updateWithNcRecord(this.ncRecord);
            // Bug Fix 2650168: This ensures Disposition tab is editable after reverse from WA to WD
            this.determineCanEditThisStatus();
            this.enableDisableFields();
        }

        if ((this.ncRecord && this.ncRecord.ncsn) || this.isFromNcUIConfig()) {
            this.activate();
        }

        if (this.ncRecord && this.ncRecord.ncsn > 0) {
            let multipleReceiversParams = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.ncDispositionService.getNcMutipleReceivers(multipleReceiversParams).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (!listNullOrEmpty(data.ncMutipleReceiversList)) {
                        this.isMutipleReceiverAttachedWithNC.set(true);
                    } else {
                        this.isMutipleReceiverAttachedWithNC.set(false);
                    }
                }
            });

            let associatedWorkOrdersParams = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit
            };

            this.ncDispositionService.getAssociatedWorkOrders(associatedWorkOrdersParams).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);

                } else {
                    if (!listNullOrEmpty(data.workOrderList)) {
                        this.isMultipleWorkOrderAttachedWithNC.set(true);
                    } else {
                        this.isMultipleWorkOrderAttachedWithNC.set(false);
                    }
                }
            });
        }

        if (this.ncLineItem.lineNumber > 0) {
            this.isPrefillComment.set(true);
        }

        this.ncStdDisElement = {
            "id":         "tancstddis",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardDispoModalValue"
        };
        setTimeout(() => {
            if(isFromChildNc) {
                this.domain.childNcNotSaved.set(false);        
                this.updateChildNcFieldsVisibility();
                this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = lodash.cloneDeep(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.parentNcData);
            }
            this.dataLoading.set(false);
        }, 250);
    }

    activate(): void {
        super.activate();
        this.generateLetterList();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadNCDispositionData();
        this.addApprovalGrp.set(false);
        this.refreshDataSource.update(v => v + 1);
    }

    handleChildNcCreation(): void {
        this.ncLineItem = lodash.cloneDeep(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineItem);
        this.ncLineItemOrig = lodash.cloneDeep(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineItemOrig);
        this.domain.currentSelectedLetter = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLetter;
        this.domain.currentSelectedLine = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.lineNumber;
        if(this.domain.childNcNotSaved()) {
            let message = this.lang()["FAILURE_CHAIN_REQUIRED"];
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.domain.isNcUpdating.set(true);
        } else {
            this.saveDispositionData(false).then(() => {
                this.checkAutoDisplayPopup();
            });
        }
        this.currentNumber = this.ncData.nclinesD.findIndex(line => line.ncLetter == this.ncLineItem.ncLetter && line.lineNumber === this.ncLineItem.lineNumber);
        this.currentLetterScope.currentNumber = this.currentNumber;
        this.currentLetterScope.highestLine = this.ncLineItem.letterAndLine;
        this.currentLetterScope.letterHighest = this.ncData.nclinesD[this.ncData.nclinesD.length - 1].ncLetter;
        this.currentLetterScope.lineNumber = this.domain.currentSelectedLine;
        this.updateNcLineItem();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions(): void {
        this.sortableOptionsNCDrawer = {
            "receive":     () => {
                this.receiving.set(true);
            },
            "stop": () => {
                this.updateNcType();
            },
            "update": () => {
                uiLayoutUtils.checkValidationType(this.NCDrawerView(), this.receiving(), this.updateNcType.bind(this));
            }
        };
		this.sortableOptionsGeneralView = this.getSortableOptionsProperties(this.generalView(), this.updateNcType.bind(this));
        this.sortableOptionsSubAssyView = this.getSortableOptionsProperties(this.subAssyView(), this.updateNcType.bind(this));
        this.sortableOptionsStandardView = this.getSortableOptionsProperties(this.standardView(), this.updateNcType.bind(this));
        this.sortableOptionsChildView = this.getSortableOptionsProperties(this.childView(), this.updateNcType.bind(this));
        this.sortableOptionsPopupView = this.getSortableOptionsProperties(this.popupView(), this.updateNcType.bind(this));

        if (!this.userData.isWebAdmin || !this.isFromNcUIConfig() || this.userData.menuAccessMap.NCfrmNcType372.accessType != "E") {
            this.sortableOptionsNCDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
            this.sortableOptionsSubAssyView = {
                "disabled": true
            };
            this.sortableOptionsStandardView = {
                "disabled": true
            };
            this.sortableOptionsPopupView = {
                "disabled": true
            };
            this.sortableOptionsChildView = {
                "disabled": true
            };
        }
    }

    initAttachmentBars(): void {
        this.dispositionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.standardDispoAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.investigationAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.ncDescAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        // BEGIN FROM DISPOSITION MANAGER
        this.ncDescriptionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.actionNeededAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.actionTakenAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.addLetterNcDescriptionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.actionNeededAuditAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.actionTakenAuditAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.closureAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.ncTaskTemplateCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        // END FROM DISPOSITION MANAGER

        this.setupAttachBars(this.dispositionAttachSettings);
        this.setupAttachBars(this.standardDispoAttachSettings);
        this.setupAttachBars(this.investigationAttachSettings);
        this.setupAttachBars(this.ncDescAttachmentSettings);

        // BEGIN FROM DISPOSITION MANAGER
        this.setupAttachBars(this.ncDescriptionAttachSettings);
        this.setupAttachBars(this.actionNeededAttachSettings);
        this.setupAttachBars(this.actionTakenAttachSettings);
        this.setupAttachBars(this.addLetterNcDescriptionAttachSettings);
        this.setupAttachBars(this.actionNeededAuditAttachSettings);
        this.setupAttachBars(this.actionTakenAuditAttachSettings);
        this.setupAttachBars(this.closureAttachmentSettings);
        this.setupAttachBars(this.ncTaskTemplateCodeAttachSettings);
        // END FROM DISPOSITION MANAGER
    }

    generateLetterList(): void {
        if (!this.isFromNcUIConfig() && this.ncRecord) {
            this.letterList = sortByLetter(this.ncData.nclines, item => item.ncLetter).map(item => item.ncLetter);
        }
    }

    setEmptyDataSourceIfNullAndDefaultValues(generalView: TipQaUiElement[], subAssyView: TipQaUiElement[],  standardView: TipQaUiElement[],
            NCDrawerView: TipQaUiElement[], childView: TipQaUiElement[], popupView: TipQaUiElement[]): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(generalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(subAssyView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(standardView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(NCDrawerView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(childView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(popupView);
    }

    enableDisableTaskPlanButton(): void {
        if (!super.objectIsEmpty(this.ncLineItem) && this.ncLineItem.detailTaskPlanReq == 'T' && !(this.ncType.applyTaskPlanToEntireNc == 'T' && this.ncLineItem.letterAndLine !== "A1")) {
            this.taskPlanEnable.set(true);
            this.ncLineItem.deleteTaskPlans = false;
            this.dataModified();
        } else {
            if (this.ncLineItem.detailTaskPlanReq == 'F' && this.ncLineItemOrig.detailTaskPlanReq == 'T') {
                let warningMessage = this.lang().WARN_CLEAR_TASK_PLANS;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.taskPlanEnable.set(false);
                            this.ncLineItem.deleteTaskPlans = true;
                            this.dataModified();
                        } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            this.ncLineItem.detailTaskPlanReq = "T";
                        }
                    });
            } else {
                if(this.ncType.applyTaskPlanToEntireNc == 'T' && this.ncLineItem.letterAndLine !== "A1") {
                    this.ncLineItem.detailTaskPlanReq = "F";
                }
                this.taskPlanEnable.set(false);
                this.dataModified();
            }
        }
    }

    dataModified(): void {
        if (this.ncRecord.ncsn && !this.dataLoading() && !this.navigateBtnClick()) {
            this.domain.isNcUpdating.set(true);
            this.lockNcRecord(this.ncRecord.ncsn);
        }
        setTimeout(() => {
            this.navigateBtnClick.set(false);
        }, 200);
        this.refreshDataSource.update(v => v + 1);
    }

    changeDisposition() {
        if (this.ncType.ncShowDisDesc == 'T' && this.ncLineItem.disposition != '') {
            this.getDispCodeDesc();
        }
        this.checkForTaskPlan.set(true);
        this.dataModified();
        if (this.ncLineItem.detailTaskPlanReq == 'F' || this.isNCDescriptionTaskPlanTextRequired(this.ncLineItem.detailTaskPlanReq, this.ncLineItem.disposition, this.ncTypeTaskPlanTemplates) ) {
            if (this.checkDispositionCodeTaskPlanRelExists(this.ncLineItem.disposition, this.ncTypeTaskPlanTemplates) == 'T') {
                this.ncLineItem.detailTaskPlanReq = 'T';
                this.enableDisableTaskPlanButton();
                this.ncLineItem.dispDescription = this.getNcDescText();
                this.ncLineItem.isTextRevised = 'T';
                this.detailTaskPlanReqChanged = true;
            }
        } else if (this.detailTaskPlanReqChanged) {
            this.ncLineItem.detailTaskPlanReq = 'F';
            this.enableDisableTaskPlanButton();
            if (this.ncLineItem.dispDescription && (this.ncLineItem.dispDescription.includes(this.lang().NC_DESCRIPTION_TASK_PLAN))) {
                let formattedTaskPlanText = '<p>' + this.lang().NC_DESCRIPTION_TASK_PLAN + '</p>';
                if (this.ncLineItem.dispDescription.includes(formattedTaskPlanText)) {
                    this.ncLineItem.dispDescription = this.ncLineItem.dispDescription.replace(formattedTaskPlanText, '');
                } else {
                    this.ncLineItem.dispDescription = this.ncLineItem.dispDescription.replace(this.lang().NC_DESCRIPTION_TASK_PLAN, '');
                }
                this.ncLineItem.dispDescription = this.ncLineItem.dispDescription.replace('<p><br></p>', '');
                this.ncLineItem.isTextRevised = 'T';
            }
            this.detailTaskPlanReqChanged = false;
        }
    }

	drilldownRevisedBy(): void {
        this.showInfoDrillDown(this.lang().REVISED_BY, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.ncLineItem.loginid,
                businessUnit: this.ncRecord.businessUnit
            });
    }

    defaultUiFields(): void {
        this.NCDrawerView.set([
            {
                "id":                      "ncDesc",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "NC_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "ncDesc",
                "attachmentSettings":      this.ncDescAttachmentSettings,
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoFormDisposition.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NC_DESC",
                "width":                   "col-xs-12 col-sm-6 col-md-6 col-lg-6",
                "stylingMode":             "filled"
            }
        ]);
        this.popupView.set([]);
        this.generalView.set([
            {
                "id":             "letterAndLine",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource":     this.ncLineItem,
                "dataSourceName": "ncLineItem",
                "bindValue":      "letterAndLine",
                "helpdoc_key":    "LETTER"
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource":     this.currentLetterScope,
                "dataSourceName": "currentLetterScope",
                "bindValue":      "highestLine",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":                      "loginId",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "loginid",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownRevisedBy.bind(this),
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "ndate",
                "elementType":    "datetime",
                "showSeconds":    true,
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource":     this.ncLineItem,
                "dataSourceName": "ncLineItem",
                "bindValue":      "ndate",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                "lineQty",
                "elementType":       "number",
                "displayLabelID":    "QUANTITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSource":        this.ncLineItem,
                "dataSourceName":    "ncLineItem",
                "bindValue":         "lineQty",
                "drawRedBorder":     false,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "QUANTITY"
            },
            {
                "id":                      "costOfQuality",
                "elementType":             "number",
                "displayLabelID":          "COST_OF_QUALITY",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "costOfQuality",
                "drawRedBorder":           false,
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   this.ncType.activateDispositionManager === 'F',
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "numMaxValue":             99999999,
                "numMinValue":             0,
                "maxlength":               8,
                "helpdoc_key":             "COST_OF_QUALITY"
            },
            {
                "id":                      "subtierSupplier",
                "elementType":             "dropdown",
                "displayLabelID":          "SUBTIER_SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "subtierSupplier",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "subtierSupplierList",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       true,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUB_TIER_SUPPLIER"
            },
            {
                "id":                      "disposition",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "DISPOSITION_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "dispositions",
                "bindValue":               "disposition",
                "codePropertyName":        "disCode",
                "descriptionPropertyName": "disLongDesc",
                "ngChangeEvent":           this.changeDisposition.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "DISPOSITION_CODE"
            },
            {
                "id":                      "causeCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CAUSE_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "ncCauseCodes",
                "bindValue":               "causeCode",
                "codePropertyName":        "causeCode",
                "descriptionPropertyName": "causeLongDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "CAUSE_CODE"
            },
            {
                "id":                "detailTaskPlanReq",
                "elementType":       "checkbox",
                "displayLabelID":    "TASK_PLAN_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        false,
                "width":             'col-xs-12 col-sm-6 col-md-6',
                "dataSource":        this.ncLineItem,
                "dataSourceName":    "ncLineItem",
                "ngChangeEvent":     this.enableDisableTaskPlanButton.bind(this),
                "bindValue":         "detailTaskPlanReq",
                "helpdoc_key":       "DETAIL_TASK_PLANNING_REQUIRED_FOR_THIS_LINE_ITEM"
            },
            {
                "id":                "customerReportable",
                "elementType":       "checkbox",
                "displayLabelID":    "CUSTOMER_REPORTABLE",
                "isVisible":         true,
                "isReadOnly":        false,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSource":        this.ncLineItem,
                "dataSourceName":    "ncLineItem",
                "ngChangeEvent":     this.dataModified.bind(this),
                "bindValue":         "customerReportable",
                "helpdoc_key":       "CUSTOMER_REPORTABLE"
            }

        ]);

        this.subAssyView.set([
            {
                "id":                      "dispPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "ngBlurEvent":             this.validatePartNum.bind(this),
                "bindValue":               "dispPn",
                "ngClickEvent":            this.insertPartNumber.bind(this),
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngEnterEvent":            this.handleNcLineItemPartNumberBarcode.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_NUMBER"
            },
            {
                "id":                "dispPnSn",
                "elementType":       "input",
                "displayLabelID":    "SERIAL_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSource":        this.ncLineItem,
                "dataSourceName":    "ncLineItem",
                "bindValue":         "dispPnSn",
                "ngChangeEvent":     this.dataModified.bind(this),
                "ngEnterEvent":      this.handleNcLineItemSerialNumberBarcode.bind(this),
                "isLockIconVisible": false,
                "helpdoc_key":       "SERIAL_NUMBERS_NC"
            },
            {
                "id":                    "referenceDesignator",
                "elementType":           "input",
                "displayLabelID":        "REFERENCE_NUMBER",
                "isVisible":             true,
                "isReadOnly":            false,
                "dataSource":            this.ncLineItem,
                "dataSourceName":        "ncLineItem",
                "cssClass":              'uppercase',
                "bindValue":             "referenceDesignator",
                "ngChangeEvent":         this.dataModified.bind(this),
                "isRequiredIconVisible": false,
                "helpdoc_key":           "REFERENCE_DESIGNATOR"
            }
    ]);

        this.standardView.set([
            {
                "id":                      "dispDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "INSTRUCTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "dispDescription",
                "attachmentSettings":      this.dispositionAttachSettings,
                "attachmentSaveEvent":     this.saveDispositionAttachments.bind(this),
                "ngChangeEvent":           this.updateDispositionText.bind(this),
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoFormDisposition.bind(this),
                "helpdoc_key":             "INSTRUCTIONS"
            },
            {
                "id":                      "ncInvestigation",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "INVESTIGATION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "ncInvestigation",
                "attachmentSettings":      this.investigationAttachSettings,
                "attachmentSaveEvent":     this.saveInvestigationAttachments.bind(this),
                "ngChangeEvent":           this.updateInvestigationText.bind(this),
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoFormDisposition.bind(this),
                "helpdoc_key":             "INVESTIGATION"
            },
            {
                "id":             "splitToNcnumber",
                "elementType":    "input",
                "displayLabelID": "SPLIT_TO_NCNUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "dataSource":     this.ncLineItem,
                "dataSourceName": "ncLineItem",
                "bindValue":      "splitToNcnumber",
                "helpdoc_key":    "SPLIT_FROM_NC_NUMBER"
            }
    ]);

        this.childView.set([
            {
                "id":             "childNcStatus",
                "elementType":    "input",
                "displayLabelID": "STATUS",
                "isVisible":      this.shouldShowChildNcFields(),
                "isReadOnly":     true,
                "isRequired":     false,
                "dataSource":     this.ncLineItem.childNc,
                "dataSourceName": "ncLineItem.childNc",
                "bindValue":      "ncStatus",
                "helpdoc_key":    "NC_STATUS"
            },
            {
                "id":             "ncWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "isVisible":      this.shouldShowChildNcFields(),
                "isReadOnly":     true,
                "isRequired":     false,
                "dataSource":     this.ncLineItem.childNc,
                "dataSourceName": "ncLineItem.childNc",
                "bindValue":      "ncWhoResp",
                "helpdoc_key":    "ASSIGNED_TO"
            },
            {
                "id":                    "childNcsn",
                "elementType":           "input",
                "displayLabelID":        "CHILD_NC",
                "isVisible":             this.shouldShowChildNcFields(),
                "isReadOnly":            true,
                "isRequired":            false,
                "dataSource":            this.ncLineItem,
                "dataSourceName":        "ncLineItem",
                "bindValue":             "childDocNcsn",
                "externalLinkEvent":     this.navigateToChildNc.bind(this, [this.stateName]),
                "helpdoc_key":           "NC_CHILD_NUMBER"
            }
    ]);

        if (this.isFromNcUIConfig() && this.ncTypeSetupDomain) {
            [ ...this.generalView(),
                ...this.subAssyView(),
                ...this.standardView(),
                ...this.childView()
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.ncTypeSetupDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
						element.dataSource = {};
                    }
                });
        }
    }

    loadNCDispositionData(): void {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the Nc Dispsotion information to the UI: Fields, grids and the Nc Dispsotion Objective attachment bar. */
    bindDataToScreen(): void {
        if (!this.isFromNcUIConfig()) {
            if (this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T') {
                this.loadSerialAssignGridWithData();
            }
            this.updateWithNcRecord(this.ncRecord);
            this.sortLines();
            if (!listNullOrEmpty(this.ncData.nclinesD)) {
                this.currentLetterScope.highestLine = this.ncData.nclinesD[this.ncData.nclinesD.length - 1].letterAndLine;
                this.currentLetterScope.lineNumber = this.ncData.nclinesD[this.ncData.nclinesD.length - 1].lineNumber;
                if(objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData)) {
                    let currentNumber = 0;
                    if (this.currentNumber && this.currentNumber > -1) {
                        this.setNcLIneItem(this.getNCLineDisposition(this.currentNumber));
                    } else {
                        if (this.domain.currentSelectedLetter) {
                            currentNumber = this.getCurrentSelectedLetterIndex();
                        }
                        this.setNcLIneItem(this.getNCLineDisposition(currentNumber));
                    }
                    this.ncLineItemOrig = lodash.cloneDeep(this.ncLineItem);
                }
                this.checkModifyNclineD();
                this.getAllocatedBasedOnLetter();
            } else {
                this.ncLineItem = {};
                this.currentLetterScope.highestLine = '';
                this.currentLetterScope.lineNumber = 0;
            }
            this.populateCodes();
        }
        this.loadUILayoutDisposition();
    }

    getCurrentSelectedLetterIndex(): number {
        let index = 0;
        let letterLineList = this.ncData.nclinesD.map(elem => elem.letterAndLine);
        if (!this.domain.currentSelectedLine || this.domain.currentSelectedLine < 0) {
            this.domain.currentSelectedLine = 1;
        }
        index = letterLineList.indexOf(this.domain.currentSelectedLetter + this.domain.currentSelectedLine.toString());
        return index;
    }

    populateCodes(): void {
        this.ncDomainData = this.domain.getNcData();
        if (!super.objectIsEmpty(this.ncLineItem)) {
            this.ncLineItem.ncCauseCodes = [];
            if (this.ncData.ncCauseCodes) {
                let causeCodeData = this.ncData.ncCauseCodes.filter(row => row.ncTrace === "T");
                this.ncLineItem.ncCauseCodes  = lodash.cloneDeep(causeCodeData);
                this.ncLineItem.ncCauseCodes.sort((a, b) => (a.causeCode > b.causeCode) ? 1 : -1);
                this.ncLineItem.ncCauseCodes.unshift({"causeCode": ""});
            }

            this.addDeletedItemToListIfSelected(this.ncLineItem, 'ncCauseCodes', 'causeCode', ['causeCode']);
            let selectedCauseCode: GCauseCodesExtended = this.ncLineItem.ncCauseCodes.find(x => x.causeCode == this.ncLineItem.causeCode);
            if (selectedCauseCode && isNullOrUndefined(selectedCauseCode.causeLongDesc)) {
                selectedCauseCode.causeLongDesc = this.ncData.allNcCauseCodes?.find(x => x.causeCode == this.ncLineItem.causeCode)?.causeLongDesc;
            }
            this.ncLineItemCauseCodesList = this.ncLineItem.ncCauseCodes;

            this.ncLineItem.dispositions = [];
            if (this.ncData.ncPreDispCodes) {
                this.ncLineItem.dispositions = lodash.cloneDeep(this.ncData.ncPreDispCodes);
                this.ncLineItem.dispositions.sort((a, b) => (a.disCode > b.disCode) ? 1 : -1);
                this.ncLineItem.dispositions.unshift({"disCode": ""});
            }

            this.addDeletedItemToListIfSelected(this.ncLineItem, 'dispositions', 'disposition', ['disCode']);
            let selectedDispCode: GDispCodesExtended = this.ncLineItem.dispositions.find(x => x.disCode == this.ncLineItem.disposition);
            if (selectedDispCode && isNullOrUndefined(selectedDispCode.disLongDesc)) {
                selectedDispCode.disLongDesc = this.ncData.allNcDispCodes?.find(x => x.disCode == this.ncLineItem.disposition)?.disLongDesc;
            }

            this.ncLineItem.subtierSupplierList = [];
            if (this.ncDomainData && this.ncDomainData.subtierSuppliers) {
                let subtierSupplierData : ExtendedStringCodes[] = [];
                let obj : ExtendedStringCodes = {};
                obj.id = obj.name = "";
                subtierSupplierData.push(obj);
                for (let i = 0; i < this.ncDomainData.subtierSuppliers.length; i++) {
                    let newObj : ExtendedStringCodes = {};
                    newObj.id = newObj.name = this.ncDomainData.subtierSuppliers[i];
                    subtierSupplierData.push(newObj);
                }
                this.ncLineItem.subtierSupplierList = lodash.cloneDeep(subtierSupplierData);
                this.ncLineItem.subtierSupplierList.sort((a, b) => (a.name > b.name) ? 1 : -1);
            }

            this.addDeletedItemToListIfSelected(this.ncLineItem, 'subtierSupplierList', 'subtierSupplier', ['name', 'id'])

            // Trigger OnPush change detection after populating dropdown data
            this.refreshDataSource.update(v => v + 1);
        }
    }

    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string, editWoRevValue?: string): void {
        if (readOnlyValue == 'T' || this.getIsStatusViewOnly() || this.domain.readOnlyForSupplierRestrictedUser()) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = !(this.canEditThisStatus() || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse()));
        }
        if(this.lookUpUIElementById.get(element).attachmentSettings){
            this.lookUpUIElementById.get(element).attachmentSettings.isViewOnly = this.lookUpUIElementById.get(element).isReadOnly;
        }
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.userHasViewAccessNcType();
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById.get(element).validationType = validateValue;

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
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
                this.lookUpUIElementById.delete(element);
                elmentToMove.isVisible = true;
                this.generalView().filter((el) => {
                    return el.id != element;
                });
                this.subAssyView().filter((el) => {
                    return el.id != element;
                });
                this.standardView().filter((el) => {
                    return el.id != element;
                });
                this.childView().filter((el) => {
                    return el.id != element;
                });
                this.popupView.set(this.popupView().filter((el) => el.id != element));
                this.NCDrawerView.set([...this.NCDrawerView(), elmentToMove]);
                this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
            }
        }
    }

    enableDisableFields(): void {
        if (this.lookUpUIElementById) {
            this.setElementState("costOfQuality", "F", "O", this.ncType.forceCostOfQuality);
            this.setElementState("disposition", this.hasChildNc() ? 'T' : 'F', "O", this.ncType.fillDisWd, this.ncType.editDispOnDispTab);
            this.setElementState("causeCode", "F", "O", this.ncType.fillCcWd, this.ncType.editCauseOnDispTab);
            this.setElementState("subtierSupplier", "F", this.ncType.subtierSupplierValidate, "F");
            this.setElementState("dispDescription", "F", "O", "F", this.ncType.editDispInstOnDispTab);
            const subAssyAppliesOnDis = this.ncType.validateOnSubassyAppliesTo !== 'C';
            this.setElementState("dispPn", this.ncType.lockDispPnFld, subAssyAppliesOnDis ? this.ncType.dispPnValidate : 'D', "F");
            this.setElementState("dispPnSn", this.ncType.lockDispSnFld, subAssyAppliesOnDis ? this.ncType.dispSnValidate : 'D', "F");
            this.setElementState("referenceDesignator", "F", subAssyAppliesOnDis ? this.ncType.dispRefDesigValidate : 'D', this.ncType.requireRefDesig);
            this.setElementState("customerReportable", "F", "O", "F", this.ncType.editReportableOnDispTab);
            if (this.ncRecord) {
                this.isNcNonTraceable.set(this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F');
                if (!this.isMultiWorkWithZeroSplit()) {
                    this.setElementState("lineQty", !this.isNcNonTraceable() ? 'T' : 'F', "O", "F");
                }
            }

            let validate = "O";
            validate = (this.ncType.activateDis == 'T' || this.ncType.activateDispositionManager == 'T') ? "O" : (this.isFromNcUIConfig() ? "O" : "D");
            this.setElementState("detailTaskPlanReq", (this.ncPwAdmin.allowEditTaskPlanReq == 'F') || (this.ncType.applyTaskPlanToEntireNc == 'T' && this.ncLineItem.letterAndLine !== "A1")? "T" : "F", validate, "F");
            let readOnly = (this.ncPwAdmin.allowEditInvestigation == "1") ? "T" : "F";
            validate = (this.ncPwAdmin.allowEditInvestigation == "1" || this.ncPwAdmin.allowEditInvestigation == "2") ? "O" : "D";
            this.setElementState("ncInvestigation", readOnly, validate, (this.ncType.mustEnterInvestigation == "P") ? "T" : "F", this.ncType.editInvestOnDispTab);
            this.investigationAttachSettings.isViewOnly = readOnly === 'T' || this.ncData?.nclinesD?.length == 0;
            for (let i = 0; i < this.NCDrawerView().length; i++) {
                //this flag is needed to skip the validation of those which are moved to drawer
                this.lookUpUIElementById.get(this.NCDrawerView()[i].id).isHidden = true;
            }
        } else {
            setTimeout(() => this.enableDisableFields(), 0);
        }

        if (this.ncRecord) {
            this.updateProcessEnabled();
        } else {
            this.domain.setProcessEnabled(false);
        }
        // Trigger UI refresh for OnPush change detection
        this.refreshDataSource.update(v => v + 1);
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateNcType(): void {
        this.updateCustomElementValidations();
        this.ncType.forceCostOfQuality = this.lookUpUIElementById.get("costOfQuality").forceRequired ? "T" : "F";
        this.ncType.subtierSupplierValidate = this.lookUpUIElementById.get("subtierSupplier").validationType;
        this.ncType.dispPnValidate = this.lookUpUIElementById.get("dispPn").validationType;
        this.ncType.lockDispPnFld = this.lookUpUIElementById.get("dispPn").isLocked ? "T" : "F";
        this.ncType.dispSnValidate = this.lookUpUIElementById.get("dispPnSn").validationType;
        this.ncType.lockDispSnFld = this.lookUpUIElementById.get("dispPnSn").isLocked ? "T" : "F";
        this.ncType.dispRefDesigValidate = this.lookUpUIElementById.get("referenceDesignator").validationType;
        this.ncType.forceReferenceDesig = this.lookUpUIElementById.get("referenceDesignator").forceRequired ? "T" : "F";
        this.ncTypeSetupDomain.createNewDisable = true;
        this.ncTypeSetupDomain.deleteDisable = true;
        this.ncTypeSetupDomain.saveDataDisable = false;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup(): void {
        this.combinedArrayOfAllSection.set([ this.generalView(), this.subAssyView(), this.standardView(), this.NCDrawerView(), this.childView(), this.popupView() ]);
        uiLayoutUtils.activateTypeCodeSetup(this.combinedArrayOfAllSection());
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent(): void {
        this.combinedArrayOfAllSection.set([ this.generalView(), this.subAssyView(), this.standardView(), this.NCDrawerView(), this.childView(), this.popupView() ]);
        uiLayoutUtils.assignTypeCodeChangeEvent(this.combinedArrayOfAllSection(), this.updateNcType.bind(this));
    }

    openTaskPlanning(): void {
        if(this.domain.isNcUpdating()) {
            this.saveData().then(() => {
                if (!this.taskTemplateModalOpened()) {
                    this.moveToTaskPlan();
                }
            }).catch(() => {});
        } else {
            if (!this.taskTemplateModalOpened()) {
                this.moveToTaskPlan();
            }
        }
    }

    moveToTaskPlan(): void {
        let params = {
            "currentLetter":    this.ncLineItem.ncLetter,
            "fromState":        this.stateName,
            "recordIsViewOnly": !(this.domain.userHasEditAccess() && this.screenPerm() && this.domain.relatedNcTypeAllowsEdit()) || this.domain.lockedByOther(),
            "lineNumber":       this.ncLineItem.lineNumber,
            "currentNumber":    this.currentLetterScope.currentNumber,
            "currentDisp":      this.ncLineItem.disposition
        };
        super.navigateToPage('nctaskplan', params);
    }

    process(): void {
        if(!this.isPopupComplete(this.ncType.frcCmpltDisPop, this.ncDomainData.nclinesD, this.ncType.typeDisPopup == TIP_POPUP_IDS.NC_DISP_POPUP_7 ? this.getVariMessage('REQUIRED_FIELDS_NOT_POPULATED_FOR_POPUP') : null, this.ncType.typeDisPopup)) {
            return;
        }
        if (!this.useDispositionManager()) {
            this.processClick.set(true);
            this.validateNclinesData(true).then(result => {
                this.saveData().then(() => {
                    if (this.validateQty()) {
                        this.processToNextNcStatus();
                    }
                }).catch(() => {
                });
            });
        } else {
            if (this.domain.isNcUpdating() || this.originalActionNeededMemo !== this.actionNeededMemo() || this.originalActionTakenMemo !== this.actionTakenMemo()) {
                this.saveDispositionManager(this.dispositionManagerAuditGrid().getGridInstance().getSelectedRowsData()[0]).then(data => {
                    this.processToNextNcStatus();
                });
            } else {
                let docRevision = this.getDocRevision(this.ncLineItem, this.ncData.nclinesD);
                this.saveCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber, null, docRevision).then(() => {
                    this.processToNextNcStatus();
                });
            }
        }
    }

    clickWarningYes(): void {
        if (this.focusId == "ncInvestigation") {
            this.userClickedOkayForNcInvestWarning.push(this.currentLineIndex);
            this.lookUpUIElementById.get("ncInvestigation").drawRedBorder = false;
        }
        this.focusId = '';
        this.validateNclinesDataWithoutMemos(this.onProcess()).then(() => {
            this.saveData().then(() => {
                //Process => Do not forget to process when there are M validations
                if (this.onProcess()) {
                    if (this.validateQty()) {
                        this.processToNextNcStatus();
                    }
                }
            }).catch(() => {
            });
        }, () => {
        });
    }

    clickWarningNo(): void {
        if (this.focusId == "ncInvestigation") {
            let index = this.userClickedOkayForNcInvestWarning.indexOf(this.currentLineIndex);
            if (index > -1) {
                this.userClickedOkayForNcInvestWarning.splice(index, 1);
            }
        }
        this.doFocus();
    }

    doFocus(): void {
        if (this.focusId) { //set focus for validation.
            super.doFocus(this.focusId);
        }
    }

    isRequired(element: TipQaUiElementId, value: any, message: string): boolean {
        if (this.lookUpUIElementById.get(element).isRequired && isNullOrEmpty(value)) {
            this.lookUpUIElementById.get(element).drawRedBorder = true;
            this.warningMessage = message + ": " + this.ncLineItem.ncLetter + this.ncLineItem.lineNumber;
            this.focusId = element.toString();
            this.displayErrorMessage(this.warningMessage);
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById.get(element).drawRedBorder = false;
            return false;
        }
    }

    checkViewUpdate(): void {
        if (this.currentLetterScope.currentNumber != this.origIdx) {
            this.updateViews();
        }
    }

    // Need memos loaded so we can do validation correctly
    preloadAllMemos(): Promise<void> {
        var promiseList = [];
        if (this.ncData.nclinesD) {
            for (let i = 0; i < this.ncData.nclinesD.length; i++) {
                let promise = this.loadMemosForLine(i);
                promiseList.push(promise);
            }

            return Promise.all(promiseList).then(() => {});
        } else {
            return Promise.resolve();
        }
    }

    validateNclinesData(onProcess: boolean): Promise<void> {
        this.origIdx = this.currentLetterScope.currentNumber;
        let promise1 = this.preloadAllMemos();
        let promise2 = this.loadCustomElementsDataForValidation(this.ncData.nclinesD);
        return Promise.all([ promise1, promise2 ]).then(() => {
            return this.validateNclinesRequired(0, onProcess).then(() => {});
        }, () => {
            return Promise.reject("nclines not valid");
        });
    }

    validateNclinesDataWithoutMemos(onProcess: boolean): Promise<void> {
        this.origIdx = this.currentLetterScope.currentNumber;
        return this.validateNclinesRequired(0, onProcess).then(() => {});
    }

    validateNclinesRequired(index: number, onProcess: boolean): Promise<void> {
        if (index < this.ncData.nclinesD.length) {
            this.currentLetterScope.currentNumber = index;
            this.ncLineItem = this.getNCLineDisposition(index);
            this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
            this.populateCodes();

            if (this.isRequired("causeCode", this.ncLineItem.causeCode, this.lang().CAUSE_CODE_REQUIRED)) {
                this.checkModifyNclineD();
                return Promise.reject('nclines not valid');
            }
            if (this.ncLineItem.causeCode && this.ncType.srCauseCodeUsedFromTab == 'D' && this.checkIfSupplierNeeded(this.ncLineItem, this.ncData.ncCauseCodes, "causeCode")) {
                this.checkModifyNclineD();
                return Promise.reject('nclines not valid');
            }
            if (this.isRequired("disposition", this.ncLineItem.disposition, this.lang().DISPOSITION_REQUIRED)) {
                this.checkModifyNclineD();
                return Promise.reject('nclines not valid');
            }
            if (this.isRequired("costOfQuality", this.ncLineItem.costOfQuality, this.lang().COST_OF_QUALITY_REQUIRED)) {
                this.checkModifyNclineD();
                return Promise.reject('nclines not valid');
            }
            if (this.isRequired("referenceDesignator", this.ncLineItem.referenceDesignator, this.lang().REFERENCE_DESIGNATOR_REQUIRED)) {
                this.checkModifyNclineD();
                return Promise.reject('nclines not valid');
            }
            if (this.isRequired("dispDescription", this.ncLineItem.ncDesc, this.lang().NC_DISP_DESC_REQ)) {
                this.checkModifyNclineD();
                return Promise.reject('nclines not valid');
            }
            if (this.ncType.frcCmpltDisPop == 'T' && this.ncLineItem.popupComplete == 'F' && this.ncType.typeDisPopup !== 84 && this.ncType.typeDisPopup !== TIP_POPUP_IDS.NC_CONCLUSION_POPUP) {
                this.warningMessage = this.getVariMessage("POPUP_IS_INCOMPLETE");
                this.displayErrorMessage(this.warningMessage);
                this.checkModifyNclineD();
                return Promise.reject('nclines not valid');
            }

            if(!this.validateNCLineCauseCode(this.ncLineItem.causeCode, this.ncLineItemCauseCodesList)) {
                let warningMessage = this.lang().PLEASE_ENTER_A_VALID_CAUSE_CODE_FOR_LINE + " " + this.ncLineItem.letterAndLine;
                this.focusId = "causeCode";
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus();
                });
                this.checkModifyNclineD();
                this.checkViewUpdate();
                return Promise.reject("nclines validation failed");
            }

            if ((this.ncType.allowZeroSplit == 'F' && isNullOrEmpty(this.ncData.nclinesD[index].lineQty) && isNullOrEmpty(this.ncData.nclinesD[index].splitToNcnumber))) {
                this.lookUpUIElementById.get("lineQty").drawRedBorder = true;
                this.warningMessage = this.lang().LINE_QTY_MUSTBE_GREATER_THAN_ZERO + ": " + this.ncData.nclinesD[index].letterAndLine;
                this.displayErrorMessage(this.warningMessage);
                this.checkModifyNclineD();
                this.checkViewUpdate();
                return Promise.reject('nclines not valid');
            }

            if (this.lookUpUIElementById.get("ncInvestigation").isVisible && !this.lookUpUIElementById.get("ncInvestigation").isHidden) {
                if (this.isRequired("ncInvestigation", this.ncLineItem.ncInvestigation, this.lang().NC_INVEST_REQUIRED)) {
                    this.checkModifyNclineD();
                    return Promise.reject('nclines not valid');
                } else if (this.ncType.mustEnterInvestigation == "M" && isNullOrEmpty(this.ncLineItem.ncInvestigation)) {
                    if (!this.userClickedOkayForNcInvestWarning.includes(index)) {
                        this.lookUpUIElementById.get("ncInvestigation").drawRedBorder = true;
                        this.warningMessage = this.getVariMessage("NC_INVEST_NOT_ENTERED").replace("%1%", this.ncLineItem.letterAndLine);
                        this.currentLineIndex = index;
                        this.focusId = "ncInvestigation";
                        this.onProcess.set(onProcess);
                        this.showWarningMessageYesNo();
                        this.checkModifyNclineD();
                        this.checkViewUpdate();
                        return Promise.reject('nclines not valid');
                    }
                }
            }

            this.validData = true;
            this.focusId = "";
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            this.generalView().forEach((element) => {
                this.isCustomElementValid(element);
            });
            this.subAssyView().forEach((element) => {
                this.isCustomElementValid(element);
            });
            this.standardView().forEach((element) => {
                this.isCustomElementValid(element);
            });
            this.childView().forEach((element) => {
                this.isCustomElementValid(element);
            });
            this.popupView().forEach((element) => {
                this.isCustomElementValid(element);
            });
            /* Custom Element validation ends */
            if (!this.validData) {
                this.displayErrorMessage();
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
                this.checkModifyNclineD();
                this.checkViewUpdate();
                return Promise.reject('nclines not valid');
            } else {
                return this.validateNclinesRequired(index + 1, onProcess);
            }
        } else {
            this.currentLetterScope.currentNumber = this.origIdx;
            this.setNcLIneItem(this.getNCLineDisposition(this.currentLetterScope.currentNumber));
            this.populateCodes();
            this.checkModifyNclineD();
            this.updateViews();
            return Promise.resolve();
        }
    }

    validateBOM(): Promise<void> {
        if ((this.ncRecord.workOrder || this.ncRecord.ncPn) && this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.useRefdesigCompFromBom === 'T' && (this.ncLineItem.dispPn || this.ncLineItem.referenceDesignator)) {
            let params: TcBOMDrilldownRequestDTO = {
                "workOrder":           this.ncRecord.workOrder,
                "partNumber":          this.ncRecord.ncPn,
                "partRev":             this.ncRecord.ncPnRev,
                "compPartNumber":      this.ncLineItem.dispPn,
                "referenceDesignator": this.ncLineItem.referenceDesignator,
                "businessUnit":        this.ncRecord.businessUnit
            };
            return firstValueFrom(this.ncDispositionService.getTraceableBOMDrilldown(params)).then(result => {
                let data = result;
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.focusId = null;
                    return Promise.reject('component part number/reference designator validation failed');
                } else if ((params.compPartNumber || params.referenceDesignator) && data.snBOMLowerList.length == 0) {
                    let message = this.lang().COMPONENT_PART_NUMBER_REFERENCE_DESIGNATOR_SELECTED_DOES_NOT_APPEAR_IN_THE_LOWER_BOM_HIERARCHY;
                    if (params.compPartNumber && !params.referenceDesignator) {
                        message = message.replace('%1%', params.compPartNumber);
                    } else if (params.referenceDesignator && !params.compPartNumber) {
                        message = message.replace('%1%', params.referenceDesignator);
                    } else {
                        message = message.replace('%1%', params.compPartNumber + ' / ' + params.referenceDesignator);
                    }
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return Promise.reject('component part number/reference designator validation failed');
                } else {
                    if (data.snBOMLowerList.length > 1) {
                        this.openLlBomModal(data.snBOMLowerList).then((rowsData) => {
                            if (!listNullOrEmpty(rowsData)) {
                                this.ncLineItem.dispPn = rowsData[0].llPartNumber;
                                this.ncLineItem.referenceDesignator = rowsData[0].llRefDesignator;
                            }
                        });
                    } else {
                        this.ncLineItem.dispPn = data.snBOMLowerList[0].llPartNumber;
                        this.ncLineItem.referenceDesignator = data.snBOMLowerList[0].llRefDesignator;
                    }
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    validateQty(): boolean {
        for (let i = 0; i < this.ncData.nclines.length; i++) {
            const hasSplitLine = this.ncData.nclinesD.some(d =>
                d.ncLetter == this.ncData.nclines[i].ncLetter && !isNullOrEmpty(d.splitToNcnumber));
            if (hasSplitLine) {
                continue;
            }
            let nclinesDQtyTotal = 0;
            for (let j = 0; j < this.ncData.nclinesD.length; j++) {
                if (this.ncData.nclinesD[j].ncLetter == this.ncData.nclines[i].ncLetter) {
                    nclinesDQtyTotal = nclinesDQtyTotal + this.ncData.nclinesD[j].lineQty;
                }
            }

            if (!this.compareDecimalEqual(nclinesDQtyTotal, this.ncData.nclines[i].lineQty)) {
                this.warningMessage = this.lang().QTY_NOT_VALID_FOR_DIS + ' ' + this.ncData.nclines[i].ncLetter;
                this.displayErrorMessage(this.warningMessage);
                return false;
            }
        }
        return true;
    }

    getDefaultContacts(): void {
        if (this.ncRecord && this.ncRecord.ncSupplier) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     isNullOrEmpty(this.ncRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.ncDispositionService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.lang().VIEW_PERSON_APPR_GRP;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    const contacts = [];
                    if (!listNullOrEmpty(data.contactList)) {
                        contacts[0] = data.contactList[0];
                        if (data.contactList[1]) {
                            contacts[1] = data.contactList[1];
                        }
                    }
                    this.domain.defaultContacts.set(contacts);
                }
            });
        }
    }

    saveDispositionData(autoDisplayPopup: boolean): Promise<void> {
        this.domain.saveDispositionCalled.set(true);
        let ncLineList = lodash.cloneDeep(this.ncData.nclinesD);
        for (const element of ncLineList) {
            element.ndate = dateToFrmtDateDetailed(element.ndate);

            if (this.domain.isNcUpdating() && this.ncLineItem.ncLetter == element.ncLetter && this.ncLineItem.lineNumber == element.lineNumber) {
                element.isLetterUpdating = "T";
            }
        }
        let params: NclineDListDTO = {
            "ncLineDList":       ncLineList,
            "ncsn":              this.ncRecord.ncsn,
            "businessUnit":      this.userData.businessUnit,
            "loginId":           this.userData.loginId,
            "overWriteTaskPlan": this.domain.savedOvrWriteTaskPlan()
        };
        let currentLineD = lodash.cloneDeep(this.ncLineItem);
        this.updateMemosTextForLetter();
        return firstValueFrom(this.ncDispositionService.saveNcDisposition(params)).then(data => {
            let message = data.message;
            this.domain.saveDispositionCalled.set(false);
            if (message && message != "FORCE_TO_CREATE_CHILD_NC") {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    this.displayErrorMessage(this.warningMessage);
                }
            } else {
                this.updateDmWhereUsedListForNonDispositionManager();
                if (data.ncLineCls) {
                    this.ncData.nclinesCls = data.ncLineCls;
                    this.domain.lineItemUpdated.set(true);
                }

                if (autoDisplayPopup) {
                    this.openPopup67();
                }

                let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyDisPop == 'T' && this.ncType.typeDisPopup == 84) : false;
                if (this.addedNewLine && isAutoDisplayPopup84) {
                    this.openPopup84(false, this.ncRecord, (this.ncType.frcCmpltDisPop === 'T') ? true : false, this.ncLineItem.ncLetter);
                }
                this.addedNewLine = false;

                if(data.viewLetterList) {
                    const ncData = this.domain.ncData();
                    ncData.viewLetterList = data.viewLetterList;
                    this.domain.setNcData(ncData);
                }

                this.setCustomElementsReadOnlyLogic(!data.ncLineDList || data.ncLineDList.length == 0);
                let docRevision = this.getDocRevision(this.ncLineItem, data.ncLineDList);

                return this.saveCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber, null, docRevision).then(() => {
                    this.ncData.nclinesD = data.ncLineDList;
                    this.resetMemoTextFlags();
                    super.ncDataWasSaved();
                    this.dataLoading.set(true);

                    // Properly await setNcLIneItem to ensure getChildNc completes before proceeding
                    let setNcLinePromise = Promise.resolve();
                    if ((this.currentLetterScope.currentNumber && this.currentLetterScope.currentNumber != -1) || this.currentLetterScope.currentNumber == 0) {
                        setNcLinePromise = this.setNcLIneItem(this.getNCLineDisposition(this.currentLetterScope.currentNumber));
                    }

                    return setNcLinePromise.then(() => {
                        this.populateCodes();
                        this.domain.setNcData(this.ncData);
                        this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                        this.updateWithNcRecord(this.ncData.ncRecord);
                        if (!this.processClick()) {
                            this.checkFromState();
                        }
                        this.textLoadedSet.clear();
                        this.investTextLoadedSet.clear();
                        this.forceProcessChildNc.set(false);
                        if (message == "FORCE_TO_CREATE_CHILD_NC") {
                            this.forceProcessChildNc.set(true);
                        } else {
                            this.updateDataAfterSaving();
                        }
                        if (currentLineD && !isNullOrEmpty(currentLineD.disposition) && this.checkForTaskPlan()) {
                            this.checkAddTaskTemplate();
                        }
                        this.detailTaskPlanReqChanged = false;
                    });
                });
            }
        });
    }

    checkAutoDisplayPopup(): void {
        let isAutoDisplayPopup = (this.ncType && this.ncType.frcDsplyDisPop == 'T') ? true : false;
        if (isAutoDisplayPopup) {
            this.openPopup(this.ncType.typeDisPopup);
        } else {
            this.forceProcessingPendingChildNc();
        }
    }

    saveData(cleanup: boolean = false, doValidateBOM: boolean = true, autoDisplayPopup: boolean = false, shouldCheckAutoDisplay: boolean = false): Promise<void> {
        let promise1;
        let promise;
        if (!cleanup && doValidateBOM) {
            promise = this.validateBOM();
        } else {
            promise = Promise.resolve();
        }
        let overWriteTaskPlan = false;
        this.showOverWriteTaskPlan.set(false);
        return this.isSameDispositionCodeTaskPlanTemplates().then(()=>{
            promise1 = new Promise<void>((resolve, reject) => {
                if (this.showOverWriteTaskPlan()) {
                    let warningMessage = this.lang().NC_DISP_TASK_PLAN_OVERWRITE;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                overWriteTaskPlan = true;
                                resolve();
                            } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                                this.checkForTaskPlan.set(false);
                                resolve();
                            }
                        });
                } else {
                    resolve();
                }
            });
            let promise2 = (!cleanup) ? this.saveConfigFromNcDisposition() : Promise.resolve();
            return Promise.all([ promise, promise1, promise2 ]).then(() => {
                let ncLineList = lodash.cloneDeep(this.ncData.nclinesD);
                for (var i = 0; i < ncLineList.length; i++) {
                    ncLineList[i].ndate = dateToFrmtDateDetailed(ncLineList[i].ndate);
                }
                let params = {
                    "ncLineDList":       ncLineList,
                    "ncsn":              this.ncRecord.ncsn,
                    "businessUnit":      this.userData.businessUnit,
                    "loginId":           this.userData.loginId,
                    "overWriteTaskPlan": overWriteTaskPlan
                };
                let currentLineD = lodash.cloneDeep(this.ncLineItem);
                if (cleanup) {
                    super.saveAndCleanup(params, cleanup);
                } else {
                    this.domain.savedOvrWriteTaskPlan.set(overWriteTaskPlan);
                    let tempLineD = currentLineD;
                    tempLineD.ndate = dateToFrmtDateDetailed(tempLineD.ndate);
                    let currentLineDList = [];
                    currentLineDList.push(tempLineD);
                    let paramsForChildNc = {
                        "ncLineDList":       currentLineDList,
                        "ncsn":              this.ncRecord.ncsn,
                        "businessUnit":      this.userData.businessUnit,
                        "loginId":           this.userData.loginId,
                        "overWriteTaskPlan": overWriteTaskPlan
                    };
                    return firstValueFrom(this.ncDispositionService.getConfirmationChildNcSaving(paramsForChildNc))
                        .then(data => {

                            if (data.message == "FORCE_TO_CREATE_CHILD_NC") {
                                    this.forceNavigate.set(true);
                                    this.processChildNcPending.set(true);
                                    if (shouldCheckAutoDisplay) {
                                        this.checkAutoDisplayPopup();
                                    } else {
                                        this.forceProcessingPendingChildNc();
                                    }

                            } else {
                                if (!this.domain.saveDispositionCalled()) {
                                    return this.saveDispositionData(autoDisplayPopup).then(() => {
                                        if (shouldCheckAutoDisplay) {
                                            this.checkAutoDisplayPopup();
                                        }
                                    });
                                }
                            }
                        });
                }
            }).catch(() => {
                return Promise.reject();
            });
        });
    }

    isSameDispositionCodeTaskPlanTemplates(): Promise<void> {
        let sameDispositionCodeTaskPlanTemplatePromise = Promise.resolve();
        if (this.shouldCheckDispositionTaskPlanTemplates()) {
            let oldDispTaskPlansPromise = this.getTaskPlanTemplates(this.ncLineItemOrig.disposition);
            let currDispTaskPlansPromise = this.getTaskPlanTemplates(this.ncLineItem.disposition);

            sameDispositionCodeTaskPlanTemplatePromise = Promise.all([ oldDispTaskPlansPromise, currDispTaskPlansPromise ])
                .then(([ oldDispTaskPlans, currDispTaskPlans ]) => {
                    if (this.shouldCompareTaskPlanTemplates(oldDispTaskPlans, currDispTaskPlans)) {
                        let taskPlanMatchFound = true;
                        oldDispTaskPlans.forEach(oldtaskPlanTemplates => {
                            taskPlanMatchFound = taskPlanMatchFound
                                && currDispTaskPlans.some((currTaskPlanTemplates) => {
                                    return this.compareTaskPlanTemplates(oldtaskPlanTemplates, currTaskPlanTemplates);
                                });
                        });
                        this.showOverWriteTaskPlan.set(!taskPlanMatchFound);
                    }
                });
        }
        return sameDispositionCodeTaskPlanTemplatePromise;
    }

    shouldCheckDispositionTaskPlanTemplates(): boolean {
        return this.ncLineItemOrig &&  !isNullOrEmpty(this.ncLineItemOrig.disposition)
        && this.ncLineItem && !isNullOrEmpty(this.ncLineItem.disposition)
        && this.ncLineItemOrig.disposition != this.ncLineItem.disposition;
    }

    shouldCompareTaskPlanTemplates(oldDispTaskPlans: NcTaskPlanTemplateResponseDTO[], currDispTaskPlans: NcTaskPlanTemplateResponseDTO[]): boolean {
        return !listNullOrEmpty(oldDispTaskPlans) && !listNullOrEmpty(currDispTaskPlans);
    }

    compareTaskPlanTemplates(oldtaskPlanTemplates: NcTaskPlanTemplateResponseDTO, currTaskPlanTemplates: NcTaskPlanTemplateResponseDTO): boolean {
        return lodash.isEqual(oldtaskPlanTemplates, currTaskPlanTemplates);
    }

    checkAddTaskTemplate(): void {
        this.taskPlanTemplates.set([]);
        this.taskPlanTemplateLower.set([]);
        this.taskPlanTemplateUpperGridConfig.set(this.getTaskPlanTemplateUpperGridConfig());
        this.taskPlanTemplateLowerGridConfig.set(this.getTaskPlanTemplateLowerGridConfig());
        let request: NcBaseDTO = {
            "ncType":       this.ncRecord.ncType,
            "disposition":  this.ncLineItem.disposition,
            "businessUnit": this.userData.businessUnit
        };
        this.ncDispositionService.getTaskPlanTemplate(request)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //check greater then 1, if one it auto assigns.
                    if (data.taskPlanTemplates && data.taskPlanTemplates.length > 1 && data.typeTemplateRel && this.ncLineItem.disposition && this.ncLineItem.disposition != null && this.ncLineItem.detailTaskPlanReq == 'T' && data.typeTemplateRel == true) {
                        this.taskPlanTemplates.set(data.taskPlanTemplates);
                        this.taskTemplateModalOpened.set(true);
                        showModal('#taskPlanTemplateSelect');
                    }
                    this.checkForTaskPlan.set(false);
                }
            });
    }

    getTaskPlanTemplateUpperGridConfig(): TipGridConfig<NcTaskPlanTemplateResponseDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateUpperGridContainer);
        gridConfig.columns = this.ncDispositionService.getTaskPlanGridTemplateUpperColumns(this.lang());
        gridConfig.height = 250;
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let rows = e.component.getSelectedRowsData();
                this.taskPlanTemplateLower.set(rows[0].ncTaskPlanTemplateLower);
            }
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig(): TipGridConfig<NcTaskPlanTemplateLower> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateLowerGridContainer);
        gridConfig.columns = this.ncDispositionService.getTaskPlanGridTemplateLowerColumns(this.lang());
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                let ncTaskCodeRowData = e.component.getSelectedRowsData()[0];
                if (ncTaskCodeRowData) {
                    this.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let ncTaskCodeRowData = e.data;
                this.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.loadNcTaskTemplateCodeMemoText(e.currentSelectedRowKeys);
        };

        return gridConfig;
    }

    setEditorConfigForTemplateSelect(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.ncTaskTemplateComments(), editorConfig);
    }

    loadNcTaskTemplateCodeMemoText(rows: NcTaskPlanTemplateLower[]): void {
        rows.forEach((rowData) => {
            let ncTaskTemplateCodeTextReqDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (ncTaskTemplateCodeTextReqDto.mtsn != null && ncTaskTemplateCodeTextReqDto.mtsn != 0) {
                this.ncDispositionService.getMemoText(ncTaskTemplateCodeTextReqDto)
                    .subscribe(data => {
                        rowData.ncTaskCodeText = data.text;
                        this.ncTaskTemplateCodeText.set(data.text);
                    });
            } else {
                this.ncTaskTemplateCodeText.set('');
                rowData.ncTaskCodeText = '';
            }
        });
    }

    insertTasksUsingTemplate(): void {
        hideModal('#taskPlanTemplateSelect');
        let lastSequence = 0;
        let selectedRowsCopy = lodash.cloneDeep(this.taskPlanTemplateLower());
        this.updateAttachmentAndMemoText(selectedRowsCopy, lastSequence);
        this.taskTemplateModalOpened.set(false);
    }

    updateAttachmentAndMemoText(selectedRows: NcTaskPlanTemplateLower[], lastSequence: number): void {
        var promiseList = [];

        selectedRows.forEach((rowData) => {
            if (rowData.attachGrpTaskPlan) {
                var copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                    "copyFromAttachmentDTO": {},
                    "copyToAttachmentDTO":   {}
                };
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'NC';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = rowData.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = rowData.attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'NC';
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.userData.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;
                let promise = firstValueFrom(this.tipSharedService.angularDataService.copyAttachments(copyAttachmentsDTO))
                    .then(result => {
                        rowData.attachGrpTaskPlan = result;
                    });
                promiseList.push(promise);
            }
        });
        selectedRows.forEach((rowData) => {
            if (rowData.taskPlanMtsn) {
                let ncTaskCodeTextReqDto: MemoRequestDTO = {
                    "moduleType":   "NC",
                    "rStatus":      "A",
                    "mtsn":         rowData.taskPlanMtsn,
                    "businessUnit": rowData.businessUnit
                };
                if (ncTaskCodeTextReqDto.mtsn != null && ncTaskCodeTextReqDto.mtsn != 0) {
                    let promise = firstValueFrom(this.ncDispositionService.getMemoText(ncTaskCodeTextReqDto))
                        .then(data => {
                            rowData.ncTaskCodeText = data.text;
                        });
                    promiseList.push(promise);
                } else {
                    rowData.ncTaskCodeText = '';
                }
            }
        });
        Promise.all(promiseList).then(() => {
            this.insertTask(selectedRows, lastSequence);
        });
    }

    insertTask(selectedRows: NcTaskPlanTemplateLower[], lastSequence: number): void {
        this.ncTaskPlanGridData = [];
        if (!selectedRows) {
            return;
        }

        for (var i = 0; i < selectedRows.length; i++) {
            let taskObject = {
                "index":                   0,
                "assignTo":                selectedRows[i].assignTo ? selectedRows[i].assignTo : null,
                "attachGrpTaskPlan":       selectedRows[i].attachGrpTaskPlan,
                "attachGrpResult":         0,
                "businessUnit":            this.userData.businessUnit,
                "completedBy":             null,
                "dateActionDue":           null,
                "dateCompleted":           null,
                "dateExtended":            null,
                "dateInspected":           null,
                "dateModified":            null,
                "escsn":                   null,
                "extendedBy":              null,
                "inspectedBy":             null,
                "inspectComplete":         "F",
                "inspectCompleteBool":     false,
                "isResultTextRevised":     "F",
                "isTaskPlanTextRevised":   selectedRows[i].ncTaskCodeText ? "T" : "F",
                "lastEscLoginid":          null,
                "lineNumber":              this.ncLineItem.lineNumber ? this.ncLineItem.lineNumber : 1,
                "ncsn":                    this.ncRecord.ncsn,
                "ncLetter":                this.ncLineItem.ncLetter ? this.ncLineItem.ncLetter : 'A',
                "ncLetterOrd":             0,
                "nextEscDate":             null,
                "parentTpsn":              0,
                "predecessorId":           0,
                "resultMtsn":              0,
                "revision":                1,
                "skillLevel":              selectedRows[i].skillLevel,
                "taskCode":                selectedRows[i].taskCode,
                "taskComplete":            "F",
                "taskCompleteBool":        false,
                "taskDesc":                selectedRows[i].taskDesc,
                "taskId":                  1,
                "taskPlanMtsn":            0,
                "taskSequence":            ++lastSequence,
                "tpsn":                    0,
                "whoModified":             this.userData.loginId,
                "resultsText":             '',
                "taskPlanText":            selectedRows[i].ncTaskCodeText,
                "taskPlanType":            selectedRows[i].taskPlanType,
                "isEditable":              true,
                "preventPriorTaskEditSeq": selectedRows[i].preventPriorTaskEditSeq
            };
            this.ncTaskPlanGridData.push(taskObject);
        }
        this.saveTaskPlans();
    }

    saveTaskPlans(): Promise<void> {
        let ncLettersList = [ this.ncLineItem.ncLetter ];
        let lineNumbers = [ this.ncLineItem.lineNumber ];
        let request: NcTaskPlanUpdateDTO = {
            "businessUnit": this.userData.businessUnit,
            "ncsn":         this.ncRecord.ncsn,
            "loginId":      this.userData.loginId,
            "ncTaskPlans":  this.ncTaskPlanGridData,
            "letters":      ncLettersList,
            "lineNumbers":  lineNumbers
        };

        return firstValueFrom(this.ncDispositionService.saveNcTaskPlans(request))
            .then(data => {
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.lang()[message];
                    }
                    this.displayErrorMessage();
                } else {
                    this.updateDmWhereUsedListForTaskPlans(data.ncTaskPlans);
                    for (let i = 0; i < data.ncTaskPlans.length; i++) {
                        let taskPlan: NcTaskPlanExtended =  data.ncTaskPlans[i];
                        //Database handles taskComplete and inspectComplete as strings, but we want grid functionality of a boolean cell, so mapping strings to boolean values.
                        taskPlan.taskCompleteIsEditable = this.isTaskCompleteEditable(taskPlan.taskPlanType);
                        taskPlan.inspectCompleteIsEditable = this.isInspectionCompleteEditable(taskPlan.taskPlanType);
                    }
                    this.ncData.ncRecord = data.ncRecord;
                    this.domain.setNcData(this.ncData);
                    this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                    this.updateNcLineItem();
                    this.updateWithNcRecord(this.ncData.ncRecord);
                    if (this.forceProcessChildNc()) {
                        this.processChildNc();
                    } else {
                        this.moveToTaskPlan();
                    }
                }
            });
    }

    isInspectionCompleteEditable(taskCode: string): boolean {
        if (taskCode != null) {
            switch (taskCode.toLowerCase()) {
                case 'a':
                    return false;
                case 'i':
                    return true;
                case 'b':
                    return true;
                default:
                    // TODO: Fix hlog usage - $log.error('isInspectionCompleteEditable - invalid case: ', taskCode);
                    return false;
            }
        } else {
            return false;
        }
    }

    isTaskCompleteEditable(taskPlanType: string): boolean {
        if ((this.ncRecord.ncStatus.toLowerCase() == 'wpd' || this.ncRecord.ncStatus.toLowerCase() == 'wd' || this.ncRecord.ncStatus.toLowerCase() == 'wca'
            || this.ncRecord.ncStatus.toLowerCase() == 'wcl')) {
            switch (taskPlanType.toLowerCase()) {
                case 't':
                    return true;
                case 'i':
                    return false;
                case 'b':
                    return true;
                default:
                    // TODO: Fix hlog usage - $log.error('isTaskCompleteEditable - invalid case: ', taskPlanType);
                    return false;
            }
        } else {
            return false;
        }
    }

    cancelTasksUsingTemplate(): void {
        this.taskTemplateModalOpened.set(false);
        if (this.forceProcessChildNc()) {
            this.processChildNc();
        }
    }

    processChildNc(): void {
        hideModal("#allocateDeallocate");
        this.domain.previousStateToReturn = this.domain.stateToReturn;

        setTimeout(() => {
            if (this.ncType.childDocType != null && this.ncType.childDocType != "") {
                let params: NcTypeRequestDTO = {
                    "typeCode":     this.ncType.childDocType,
                    "businessUnit": this.userData.businessUnit,
                    "typeRev":      0
                };
                this.ncDispositionService.nonconformanceGetNcType(params)
                    .subscribe(data => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.initiateChildNcCreation(data.ncType);
                        }
                    });
            } else {
                this.openNcTypeModal();
            }
        });
    }

    getLlBomGridConfig(): TipGridConfig<SnBomLower> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.llBomListGridContainer);
        gridConfig.columns = this.ncDispositionService.getLlBomGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                hideModal('#LlBomList');
                this.selectLlBomResolve(e.component.getSelectedRowKeys());
            }
        };
        gridConfig.onCellClick = (e) => {
            e.component.selectRows(e.key, false);
        };
        gridConfig.onSelectionChanged = (e) => {
            this.llBomModalOkEnabled.set(!listNullOrEmpty(e.selectedRowKeys));
        };
        gridConfig.stateStoring = this.llBomListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.llBomListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    openLlBomModal(llBoms: SnBomLower[]): Promise<SnBomLower[]> {
        this.llBomModalOkEnabled.set(false);
        if (!this.llBomListGridConfig()) {
            this.llBomListGridConfig.set(this.getLlBomGridConfig());
        }
        this.llBomListGridData.set(lodash.cloneDeep(llBoms));
        showModal('#LlBomList');
        return new Promise<SnBomLower[]>(resolve => this.selectLlBomResolve = resolve);
    }

    selectLlBom() {
        this.selectLlBomResolve(this.llBomListGrid().getGridInstance().getSelectedRowKeys());
    }

    openNcTypeModal() {
        this.domain.ncTypeListModalOkClick = (selectedRows) => this.createChildNc(selectedRows);
        this.domain.ncTypeListModal.loadComponent().then((element) => {
            let ncTypeListModalParams: NcTypeListParams = {
                "modLinkFrom": "NC",
                "typeSrClass": this.domain.isShopFloorNc() ? "P" : "",
                "modalTitle": "PLEASE_ENTER_NC_TYPE",
                "filterCurrentNcType": false,
                "isAppliedToShopFloor": false
            }
            element.showModal(ncTypeListModalParams);
        });
    }

    createChildNc(selectedRows: NcTypeRecResponseDTO[]): void {
        // TODO: Fix hlog usage - $log.info('Submit NC type');
        let pass = true;

        if (!listNullOrEmpty(selectedRows)) {
            let ncType: NcTypeExtDTO = selectedRows[0];
            this.domain.setSelectedListRow(null);
            let ncResults = this.domain.getNcList();
            let currentGridResults = this.domain.getCurrentGridResults();
            let isNcCreateInit = this.domain.isNcCreateInit();
            this.domain.clear();
            this.domain.setNcList(ncResults);
            this.domain.setCurrentGridResults(currentGridResults);
            this.domain.isNcCreateInit.set(isNcCreateInit);

            // WR-II-35481-0174.04, WR-II-35481-0174.05
            if (this.domain.isShopFloorNc()) {
                if (ncType.forceSerialUse == 'T' && ncType.invokeTraceControl != 'N' && this.domain.sfeWorkOrder.traceBySerialNumber == 'T' && this.domain.sfeWorkOrder.woSerialCount == 0) {
                    pass = false;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("NC_REQUIRES_SERIAL_NUMBERS"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
            if (pass) {
                this.initiateChildNcCreation(ncType);
            }
        }
    }

    saveDataForDispositionManager(): void {
        if ((this.domain.isNcUpdating())
            || (this.originalActionNeededMemo !== this.actionNeededMemo())
            || (this.originalActionTakenMemo !== this.actionTakenMemo())
            || (this.originalncDescriptionMemo !== this.ncDescription())) {
            let rows = this.dispositionManagerGrid().getGridInstance().getSelectedRowsData();
            if (!listNullOrEmpty(rows)) {
                if (rows[0].ncLine.length == 1) {
                    this.saveNcLine(this.dispositionManagerGrid().getGridInstance().getSelectedRowsData()[0]).then(data => {
                        super.unlockNc(this.ncRecord.ncsn);
                    });
                } else {
                    this.dispositionManagerIndex = this.dispositionManagerGrid().getGridInstance().getRowIndexByKey(this.dispositionManagerGrid().getGridInstance().getSelectedRowsData()[0]);
                    this.saveDispositionManager(this.dispositionManagerGrid().getGridInstance().getSelectedRowsData()[0]).then(data => {
                        this.ncDispositionManagerData.set(data);
                        super.unlockNc(this.ncRecord.ncsn);
                    });
                }
            }
        } else {
            super.unlockNc(this.ncRecord.ncsn);
        }
    }

    checkFromState(): void {
        if (this.siState == "/app/sourceinspection/sourcenccriteriaselect") {
            this.navigate(['/app/sourceinspection/sourceresults']);
        }
    }

    processToNextNcStatus(): void  {
        this.nextStatusAssignee = null;

        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };
        this.ncDispositionService.getNextStatusAssignTo(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (!isNullOrEmptyString(data.approvalGroup)) {
                    this.nextStatusAssignee = data.approvalGroup;
                    if (this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase()) {
                        this.ncRecord.ncWhoResp = this.nextStatusAssignee;
                        this.validateDispositionCodes();
                    } else {
                        let params: ApprovalGroupRequestDTO = {
                            "businessUnit":  this.userData.businessUnit,
                            "approvalGroup": this.nextStatusAssignee
                        };
                        this.ncDispositionService.getApprovalData(params)
                            .subscribe(appData =>  {
                                if (appData.message) {
                                    this.warningMessage = this.getVariMessage(appData.message);
                                    this.displayErrorMessage(this.warningMessage);
                                } else {
                                    this.loginIdGridData.set(appData.loginIdList);
                                    if (!listNullOrEmpty(this.loginIdGridData())) {
                                        this.loginIdGridConfig.set(this.getLoginIdGridConfig());
                                        this.doValidateDispositionCodes.set(true);
                                        showModal('#loginIdModal');
                                    } else {
                                        this.ncRecord.ncWhoResp = appData.approvalGroup;
                                        this.nextStatusAssignee = null;
                                        this.validateDispositionCodes();
                                    }
                                }
                            });
                    }
                } else {
                    this.validateDispositionCodes();
                }
            }
        });
    }

    handleReverse(): void {
        let nextStatusAssignee = this.ncRecord.ncWhoResp;
        if (nextStatusAssignee === nextStatusAssignee.toLowerCase()) {
            this.ncRecord.ncWhoResp = nextStatusAssignee;
        } else {
            let params: ApprovalGroupRequestDTO = {
                "businessUnit":  this.userData.businessUnit,
                "approvalGroup": nextStatusAssignee
            };
            this.ncDispositionService.getApprovalData(params)
                .subscribe(appData => {
                    if (appData.message) {
                        this.warningMessage = this.getVariMessage(appData.message);
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        this.loginIdGridData.set(appData.loginIdList);
                        if (!listNullOrEmpty(this.loginIdGridData())) {
                            this.loginIdGridConfig.set(this.getLoginIdGridConfig());
                            this.doValidateDispositionCodes.set(false);
                            showModal('#loginIdModal');
                        } else {
                            this.ncRecord.ncWhoResp = appData.approvalGroup;
                            super.setHeaderInfo(this.ncRecord);
                            this.domain.isNcUpdating.set(true);
                            super.saveNcData(this.ncRecord);
                        }
                    }
                });
        }
    }

    loginIdModalClickOk(): void {
        let dataGrid = this.loginIdGrid().getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            this.ncRecord.ncWhoResp = selectedRows[0].loginid;
            hideModal('#loginIdModal');
            if (this.doValidateDispositionCodes()) {
                this.validateDispositionCodes();
            } else {
                super.setHeaderInfo(this.ncRecord);
                this.domain.isNcUpdating.set(true);
                super.saveNcData(this.ncRecord);
            }
        }
    }

    validateDispositionCodes(): void {
        let params: NonconformanceGetRequestDTO = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "ncnumber":     this.ncRecord.ncnumber};
        this.ncDispositionService.getNcValidateDispositionCodes(params)
            .subscribe(data =>  {
                if (data.message) {
                    if (data.message == "DISPOSITION_PREVENT_CLOSURE_ON_WD") {
                        let warningMessage = this.lang().DISPOSITION_PREVENT_CLOSURE_ON_WD;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.acceptedWarning.set(true);
                                    this.processToNextStatus();
                                }
                            });
                    } else {
                        this.warningMessage = this.getVariMessage(data.message);
                        this.displayErrorMessage(this.warningMessage);
                    }
                } else {
                    this.processToNextStatus();
                }
            });
    }

    loginIdModalClickCancel(): void {
        this.assignToTemp = null;
        hideModal('#loginIdModal');
    }

    processToNextStatus(): void {

        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "ncType":                     this.ncType.typeCode,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "isInternalUser":             this.internalUser,
            "ncWhoResp":                  this.ncRecord.ncWhoResp,
            "userAcceptedAllWarnings":    this.acceptedWarning(),
            "alreadyCheckedPopupData":    this.ncType.typeDisPopup != TIP_POPUP_IDS.NC_5_WHY_POPUP
        };
        this.ncDispositionService.processToNextNcStatus(params)
            .subscribe(data => {
                if (data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    if (data.message && data.message.includes(this.lang().A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                        this.warningMessage = data.message;
                        this.displayErrorMessage(this.warningMessage);
                    } else if (data.message && data.message == "SUBASSY_COMPONENT_PART_NUMBER_INVALID") {
                    this.warningMessage = this.lang().SUBASSY_COMPONENT_PART_NUMBER_INVALID;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                                $("#dispPn").trigger("focus");
                            }
                        });
                } else if (data.message && data.messageType == "WARNING") {
                        this.splittedWarningMsgs = data.message.split("%split%");
                        this.showNextSplittedWarningMessage();
                    } else {
                        this.warningMessage = this.getVariMessage(data.message);
                        if (!this.warningMessage) {
                            this.warningMessage = this.lang()?.COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                        }
                        this.displayErrorMessage(this.warningMessage);
                    }
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.displayErrorMessage(data.message);
                    }
                    if (data.isCreateApprovalGroup) {
                        this.isCreateApprovalGroup.set(true);
                        const supplierRestObj = this.getRestrictSupplierParamInfoObj(this.ncRecord.ncSupplier, this.ncRecord.siteCode,
                            this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                        this.reassignFindFormSettings = {
                            fromModule: "NC_APPROVALS",
                            approvalOnly: false,
                            selectionModeMultiple: false,
                            supplierRestObj: supplierRestObj
                        }
                        this.reassignFindForm.loadComponent().then(element => {
                            element.showPersonApprovalFindForm(false);
                        });
                    } else {
                        let reqParams: NonconformanceGetRequestDTO = {
                            "ncnumber":       data.ncRecord.ncnumber,
                            "loginId":        this.userData.loginId,
                            "businessUnit":   this.userData.businessUnit,
                            "ncsn":           data.ncRecord.ncsn,
                            "siteCode":       data.ncRecord.siteCode,
                            "supplierNumber": data.ncRecord.ncSupplier,
                            "securityGroups": this.userData.securityGroups
                        };
                        this.nonconformanceService.getNcRecord(reqParams)
                            .subscribe(ncData => {
                                if (ncData.message) {
                                    this.warningMessage = ncData.message;
                                    this.displayErrorMessage(this.warningMessage);
                                } else {
                                    this.domain.setNcData(ncData);
                                    this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                                    this.ncRecord = ncData.ncRecord;
                                    this.updateNcLineItem();
                                    this.updateWithNcRecord(this.ncRecord);
                                    if (this.userData.restrictSupplier) {
                                        this.getDefaultContacts();
                                    }
                                    this.tipSharedService.appDomain.dispatchEvent("UPDATE_STEP_NC_STATUS");
                                    this.changeState();
                                }
                            });
                    }
                }
            });
    }

    createNCApprovalGroup(newWhoResp: string, approvalGroup: string): void {
        if (newWhoResp) {
            let params: NcProcessToNextStatusRequestDTO = {
                "ncsn":                       this.ncRecord.ncsn,
                "ncType":                     this.ncType.typeCode,
                "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 this.ncRecord.ncLocation,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "groupId":                    approvalGroup ? approvalGroup : newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup":      true,
                "ncWhoResp":                  newWhoResp,
                "userAcceptedAllWarnings":    this.acceptedWarning(),
                "alreadyCheckedPopupData":    this.ncType.typeCaPopup != TIP_POPUP_IDS.NC_5_WHY_POPUP
            };
            this.ncDispositionService.processToNextNcStatus(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.lang()[message];
                    }
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    hideModal('#findAssigneeModel');
                    this.ncData.ncRecord = data.ncRecord;
                    this.ncRecord = data.ncRecord;
                    super.setHeaderInfo(this.ncRecord);
                    super.navigateToPage('ncapprovals', {}, true);
                }
            });
        }
    }

    changeState(): void {
        this.clearSelectedLetterAndLine();
        if (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS') {
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyClsPop == 'T'  && this.ncType.typeClsPopup == 84 && this.ncRecord.ncStatus == 'WCL') : false;
            super.navigateToPage( 'ncclosure' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
        } else if (this.ncRecord.ncStatus == 'WA') {
            super.navigateToPage('ncapprovals');
        } else if (this.ncRecord.ncStatus == 'WCA') {
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyCaPop == 'T' && this.ncType.typeCaPopup == 84) : false;
            super.navigateToPage( 'nccausecorrectiveaction' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
        }
    }

    getLineQtyForInsertingLine(letter: string): number {
        let lineQtyTemp = 0;
        let nclineQty = 0;
        for (let i = 0; i < this.ncData.nclinesD.length; i++) {
            if (this.ncData.nclinesD[i].ncLetter == letter) {
                lineQtyTemp = lineQtyTemp + this.ncData.nclinesD[i].lineQty;
            }
        }
        for (let i = 0; i < this.ncData.nclines.length; i++) {
            if (this.ncData.nclines[i].ncLetter == letter) {
                nclineQty = this.ncData.nclines[i].lineQty;
                break;
            }
        }
        let lineQty = nclineQty - lineQtyTemp;
        return ((lineQty >= 0) ? lineQty : 0);
    }

    getNcLineForInsertingLine(letter: string): Ncline {
        for (let i = 0; i < this.ncData.nclines.length; i++) {
            if (this.ncData.nclines[i].ncLetter == letter) {
                return this.ncData.nclines[i];
            }
        }
        return {};
    }

    getNcLineCaCoForInsertingLine(letter: string): NclineC {
        if (this.ncData.nclinesCaCo) {
            let caCoLine = this.ncData.nclinesCaCo.filter(row => row.ncLetter == letter);
            return !listNullOrEmpty(caCoLine) ? caCoLine[0] : {};
        }
        return {};
    }

    getCauseCodeForInsertingLine(letter: string): string {
        let causeCode = null;
        if (this.ncData.nclinesCaCo) {
            for (let i = 0; i < this.ncData.nclinesCaCo.length; i++) {
                if (this.ncData.nclinesCaCo[i].ncLetter == letter) {
                    causeCode = this.ncData.nclinesCaCo[i].caCode;
                    break;
                }
            }
        }
        if (!causeCode) {
            for (let i = 0; i < this.ncData.nclines.length; i++) {
                if (this.ncData.nclines[i].ncLetter == letter) {
                    causeCode = this.ncData.nclines[i].causeCode;
                    break;
                }
            }
        }

        return causeCode;
    }

    getNextLineNumber(letter: string): number {
        if (isNullOrEmpty(this.ncData.nclinesD)) {
            return 1;
        } else {
            let lineNumber = 0;
            for (let i = 0; i < this.ncData.nclinesD.length; i++) {
                if (this.ncData.nclinesD[i].ncLetter == letter) {
                    if (lineNumber < this.ncData.nclinesD[i].lineNumber) {
                        lineNumber = this.ncData.nclinesD[i].lineNumber;
                    }
                }
            }
            return ++lineNumber;
        }
    }

    getInsertIndex(): number {
        if (isNullOrEmpty(this.ncData.nclinesD)) {
            return 0;
        } else {
            let index = this.ncData.nclinesD.length - 1;
            for (let i = 0; i < this.ncData.nclinesD.length; i++) {
                if (this.ncData.nclinesD[i].ncLetter == this.selectedLetter()) {
                    index = i;
                }
            }
            return ++index;
        }
    }

    getLetterLineIndex(letterAndLine: string): number {
        let index = 0;
        for (let i = 0; i < this.ncData.nclinesD.length; i++) {
            if (this.ncData.nclinesD[i].letterAndLine == letterAndLine) {
                index = i;
            }
        }
        return index;
    }

    getHighestLine(): string {
        if (isNullOrEmpty(this.ncData.nclinesD)) {
            return '';
        } else {
            let highestLine = this.ncData.nclinesD[this.ncData.nclinesD.length - 1].letterAndLine;
            return highestLine;
        }
    }

    setActiveRecord(index: number, autoDisplayPopup: boolean = false): void {
        this.userClickedOkayForNcInvestWarning = [];
        if (!isNullOrEmpty(this.ncData.nclinesD) && index != this.currentLetterScope.currentNumber && index >= 0 && index < this.ncData.nclinesD.length) {
            // No need to hit the server if we can't edit the data
            if (this.isStatusViewOnly() || this.isNcNewLineAdded()) {
                this.isNcNewLineAdded.set(false);
                this.setupActiveRecord(index);
                this.setCustomElementsReadOnlyLogic(this.isStatusViewOnly());
            } else {
                this.saveData(false, true, autoDisplayPopup).then(() => {
                    this.setupActiveRecord(index);
                }).catch(() => {
                });
            }
        }
    }

    setupActiveRecord(index: number): void {
        this.setNcLIneItem(this.getNCLineDisposition(index));
        this.populateCodes();
        this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
        this.checkModifyNclineD();
        this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
        this.domain.currentSelectedLine = this.ncLineItem.lineNumber;
        this.getAllocatedBasedOnLetter();
        this.updateViews();
        this.refreshDataSource.update(v => v + 1);
    }

    setNcLIneItem(ncLineItem: NcLineItem): Promise<void> {
        this.ncLineItem = ncLineItem;
        this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
        return this.getChildNc().then(() => {
            this.updateChildNcFieldsVisibility();
        });
    }

    clickPrevious(): void {
        this.navigateBtnClick.set(true);
        this.setActiveRecord(this.currentLetterScope.currentNumber - 1);
    }

    clickNext(): void {
        this.navigateBtnClick.set(true);
        this.setActiveRecord(this.currentLetterScope.currentNumber + 1);
    }

    clickFirst(): void {
        this.navigateBtnClick.set(true);
        this.setActiveRecord(0);
    }

    clickLast(): void {
        this.navigateBtnClick.set(true);
        this.setActiveRecord(this.ncData.nclinesD.length - 1);
    }

    clickAdd(): void {
        this.isNcNewLineAdded.set(true);
        if (this.letterList.length > 1) {
            showModal('#letterSelect');
        } else {
            this.selectedLetter.set(this.letterList[0]);
            if (!listNullOrEmpty(this.ncData.nclinesD)) {
                this.addedNewLine = false;
                this.saveData().then(() => {
                    this.dataLoading.set(false);
                    this.addLetter();
                }).catch(() => {
                });
            } else {
                this.addLetter();
            }
        }
    }

    clickAddLetter(): void {
        hideModal('#letterSelect');

        if (!listNullOrEmpty(this.ncData.nclinesD)) {
            this.saveData().then(() => {
                this.dataLoading.set(false);
                this.addLetter();
            }).catch(() => {
            });
        } else {
            this.addLetter();
        }
    }

    handleDefaultDispositionDesc(dispositionDesc: string): Promise<void> {
        let params: StandardDispositionListRequestDTO = {
            "shortDesc":    dispositionDesc,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.ncDispositionService.getStandardDispositionList(params)).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.displayErrorMessage();
            } else {
                let dispositionDataListGridData = data.dispositionRecordList;
                return this.getStandardDispoMemoText(dispositionDataListGridData[0]).then(()=>{
                    this.actuallyAppendStandardDispo('R').then(()=>{
                        this.isStandardTextUsed.set(true);
                        this.ncLineItem.dispMtsn = dispositionDataListGridData[0].standDispMtsn || 0;
                        this.handleNcLineLoad();
                        if (!this.autoAssignSerial() && !listNullOrEmpty(this.serialAssignGridData())) {
                            this.updateQuantityBasedOnGrid();
                        }
                        this.finishedLoadingDefDispDesc.set(true);
                    });
                });
            }
        });
    }

    addLetter(): void {
        this.finishedLoadingDefDispDesc.set(false);
        let lineNum = this.getNextLineNumber(this.selectedLetter());
        if (this.isMultipleWorkOrderAttachedWithNC() && lineNum > 1) {
            if (this.domain.ncType().allowZeroSplit != 'T') {
                this.warningMessage = this.lang().NC_LETTER_CANNOT_BE_SPLIT_WHEN_MULTIPLE_WORK_ORDER;
                this.displayErrorMessage(this.warningMessage);
                return;
            } else {
                this.isMultiWorkWithZeroSplit.set(true);
                this.setElementState("lineQty", 'T', "O", "F");
            }
        } else {
            this.isMultiWorkWithZeroSplit.set(false);
            this.setElementState("lineQty", !this.isNcNonTraceable() ? 'T' : 'F', "O", "F");
        }
        let lineQty = this.getLineQtyForInsertingLine(this.selectedLetter());
        if (lineQty == 0 && this.domain.ncType().allowZeroSplit != 'T') {
            this.warningMessage = this.lang().LINE_QTY_MUSTBE_GREATER_THAN_ZERO + ": " + this.selectedLetter() + lineNum.toString();
            this.displayErrorMessage(this.warningMessage);
            return;
        }
        let causeCodeToFill = this.getCauseCodeForInsertingLine(this.selectedLetter());
        let ncLineForInsertingLetter = this.getNcLineForInsertingLine(this.selectedLetter());
        let disposition = ncLineForInsertingLetter.disposition;
        let dispPn = ncLineForInsertingLetter.dispPn;
        let dispPnSn = ncLineForInsertingLetter.dispPnSn;
        let referenceDesignator = ncLineForInsertingLetter.referenceDesignator;
        this.checkForTaskPlan.set(true);
        this.ncLineItem =
            {
                "attachmentGrp":              0,
                "attachmentGrpInvestigation": 0,
                "businessUnit":               this.userData.businessUnit,
                "causeCode":                  causeCodeToFill,
                "childDocNcsn":               0,
                "costOfQuality":              0,
                "detailTaskPlanReq":          this.detailTaskPlanReqValue(disposition),
                "disposition":                disposition,
                "dispMtsn":                   0,
                "dispPn":                     dispPn,
                "dispPnSn":                   dispPnSn,
                "dresp":                      null,
                "investigationMtsn":          0,
                "isAttachmentRevised":        'F',
                "isInvestAttachmentRevised":  'F',
                "isInvestTextRevised":        'F',
                "isLetterDeleted":            'F',
                "isPopupRevised":             'F',
                "isTextRevised":              'F',
                "lineNumber":                 lineNum,
                "lineQty":                    (this.ncRecord.ncSerials != 'T' && this.ncRecord.ncLotControlled != 'T') ? lineQty : 0,
                "loginid":                    null,
                "ncsn":                       this.ncRecord.ncsn,
                "ncLetter":                   this.selectedLetter(),
                "ncDesc":                     this.getNcDescription(this.selectedLetter()),
                "ncLetterOrd":                0,
                "ndate":                      null,
                "popupComplete":              'F',
                "referenceDesignator":        referenceDesignator,
                "revision":                   1,
                "routeCode":                  null,
                "subtierSupplier":            null,
                "letterAndLine":              this.selectedLetter() + lineNum.toString(),
                "dispDescription":            '',
                "ncInvestigation":            '',
                "customerReportable":         this.domain.ncType().dfltCustomerReportableVal};
        this.addedNewLine = true;
        this.getAllocatedBasedOnLetter().then(() => {
            this.populateCodes();
            this.setNcLineItemFieldsIncaseLost(causeCodeToFill, disposition, dispPn, dispPnSn, referenceDesignator, null);
            if (this.shouldLoadDefaultDispositionText()) {
                this.handleDefaultDispositionDesc(this.ncType.dispositionDesc);
            } else {
                let isAutoDisplayPopup67 = this.ncType ? (this.ncType.frcDsplyDisPop == 'T' && this.ncRecord.ncStatus == 'WD' && this.ncType.typeDisPopup == 67) : false;
                this.handleNcLineLoad(isAutoDisplayPopup67);
                this.finishedLoadingDefDispDesc.set(true);
            }
            if (this.isNCDescriptionTaskPlanTextRequired(this.ncLineItem.detailTaskPlanReq, this.ncLineItem.disposition, this.ncTypeTaskPlanTemplates)) {
                this.ncLineItem.dispDescription = this.getNcDescText();
                this.ncLineItem.isTextRevised = 'T';
            }
        });
    }

    shouldLoadDefaultDispositionText(): boolean {
        return this.ncType && !isNullOrEmpty(this.ncType.dispositionDesc);
    }

    handleNcLineLoad(autoDisplayPopup: boolean = false): void {
        if (this.ncData.nclinesD && this.ncData.nclinesD.length == 0) {
            this.ncData.nclinesD.push(this.ncLineItem);
        } else {
            this.ncData.nclinesD.splice(this.getInsertIndex(), 0, this.ncLineItem);
        }

        this.sortLines();
        this.customElementData = {};
        if (this.ncType.ncShowDisDesc == 'T' && this.ncLineItem.disposition != '') {
            this.getDispCodeDesc();
        }
        // this.ncData.nclinesD.push(this.ncLineItem);
        // this.currentLetterScope.letterHighest = this.ncLineItem.ncLetter;
        this.currentLetterScope.highestLine = this.getHighestLine();
        let index = this.getLetterLineIndex(this.ncLineItem.letterAndLine);
        this.setActiveRecord(index, autoDisplayPopup);

        if (this.ncLineItem.lineNumber > 0) {
            this.isPrefillComment.set(true);
        }

        if (this.isFirstLoad()) {
            this.determineCanEditThisStatus();
            this.enableDisableFields();
            this.isFirstLoad.set(false);
        }
        this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
        this.domain.currentSelectedLine = this.ncLineItem.lineNumber;
    }

    setNcLineItemFieldsIncaseLost(causeCodeToFill: string, disposition: string, dispPn: string, dispPnSn: string, referenceDesignator: string, subtierSupplier: string): void {
        this.ncLineItem.causeCode = causeCodeToFill;
        this.ncLineItem.disposition = disposition;
        this.ncLineItem.dispPn = dispPn;
        this.ncLineItem.dispPnSn = dispPnSn;
        this.ncLineItem.referenceDesignator = referenceDesignator;
        this.ncLineItem.subtierSupplier = subtierSupplier;
    }

    getDispCodeDesc(): void {
        for (var i = 0; i < this.ncData.ncPreDispCodes.length; i++) {
            if (this.ncData.ncPreDispCodes[i].disCode == this.ncLineItem.disposition) {
                this.ncLineItem.dispDescription = (this.ncLineItem.dispDescription || '') + '\n' + (this.ncData.ncPreDispCodes[i].disLongDesc || '');
            }
        }
        this.ncLineItem.isTextRevised = 'T';
    }

    clickDelete(): void {
        if (this.getCannotDelete(this.currentLetterScope.currentNumber)) {
            this.tipSharedService.messageDialogBoxService.show("LETTER_DELETE_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if (!this.canDelete()) {
            this.warningMessage = this.lang().CAN_NOT_DELETE_NC_LETTER;
            this.displayErrorMessage();
        } else {
            this.showDeleteWarningMessageYesNo();
        }
    }

    clickWarningYesDelete(): void {
        if (this.currentLetterScope.currentNumber > -1) {
            let index = this.currentLetterScope.currentNumber;
            this.ncData.nclinesD.splice(index, 1);
            index = index - 1;
            this.currentLetterScope.highestLine = this.getHighestLine();
            this.setNcLIneItem(this.getNCLineDisposition(index));
            this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
            this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
            this.domain.currentSelectedLine = this.ncLineItem.lineNumber;
            this.checkModifyNclineD();
            this.getAllocatedBasedOnLetter();
            this.updateViews();
            this.saveData(false, false);
            this.enableDisableFields();
            this.populateCodes();
            if (this.ncLineItem.lineNumber > 0) {
                this.isPrefillComment.set(true);
            } else {
                this.isPrefillComment.set(false);
            }
        }
    }

    checkModifyNclineD(): void {
        if (this.ncLineItem) {
            this.hasDependency.set(true);
            this.enableDisableFields();
            let params: NcLetterAndLineRequestDTO = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit,
                "ncLetter":     this.ncLineItem.ncLetter,
                "lineNumber":   this.ncLineItem.lineNumber
            };
            this.ncDispositionService.checkModifyNclineD(params).subscribe(data => {
                this.hasDependency.set(!data.modifiable);
                this.canDelete.set(data.allowDelete);
                this.enableDisableFields();
            });
        }
    }

    sortLines(): void {
        if (!isNullOrEmpty(this.ncData.nclinesD)) {
            this.ncData.nclinesD.splice(0, this.ncData.nclinesD.length, ...sortByLetter(this.ncData.nclinesD, item => item.letterAndLine));
        }
    }

    getNCLineDisposition(index: number): NclineD {
        if (index > -1) {
            if (!listNullOrEmpty(this.ncData.nclinesD)) {
                this.currentLetterScope.currentNumber = index;
                this.cannotDelete.set(false);
                return this.ncData.nclinesD[index];
            }
        }
        this.cannotDelete.set(true);
        this.currentLetterScope.currentNumber = -1;
        return {};
    }

    getCannotDelete(index: number): boolean {
        let higherExists = false;
        let ncLetter = this.ncData.nclinesD[index].ncLetter;
        let lineNumber = this.ncData.nclinesD[index].lineNumber;
        for (let i = index; i < this.ncData.nclinesD.length; i++) {
            if (this.ncData.nclinesD[i].ncLetter > ncLetter || (this.ncData.nclinesD[i].ncLetter == ncLetter && this.ncData.nclinesD[i].lineNumber > lineNumber)) {
                higherExists = true;
                break;
            }
        }

        return this.isStatusViewOnly() || higherExists;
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

    // BEGIN FROM DISPOSITION MANAGER
    getNumberFromLetter(letter: string): number {
        if (!letter) {
            return -1;
        }
        if (letter.length > 1) {
            return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
        } else {
            return letter.charCodeAt(0) - 65;
        }
    }

    getLetterOrd(letter: string): number {
        if (!letter) {
            return -1;
        }
        if (letter.length > 1) {
            return (letter.charCodeAt(0) * 100) + letter.charCodeAt(1);
        } else {
            return letter.charCodeAt(0);
        }
    }

    getHighestNCLineFromDM(): NcLineDTO {
        if (!listNullOrEmpty(this.ncData.ncline)) {
            let largestNCLineIndex = 0;
            for (let i = 0; i < this.ncData.ncline.length; i++) {
                if (this.getNumberFromLetter(this.ncData.ncline[i].ncLetter) > this.getNumberFromLetter(this.ncData.ncline[largestNCLineIndex].ncLetter)) {
                    largestNCLineIndex = i;
                }
            }
            return lodash.cloneDeep(this.ncData.ncline[largestNCLineIndex]);
        }
        return {};
    }
    // END FROM DISPOSITION MANAGER

    getHighestNCLine(): NclineD {
        if (!listNullOrEmpty(this.ncData.nclinesD)) {
            return this.ncData.nclinesD[this.ncData.nclinesD.length - 1];
        }
        return {};
    }

    updateViews(): void {
        this.ncLineItemOrig = lodash.cloneDeep(this.ncLineItem);
        this.enableDisableTaskPlanButton();
        this.populateCodes();
        let promise1 = this.loadMemosForLine(this.currentLetterScope.currentNumber);
        promise1.then(() => {
            this.getAllAttachments();
            this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView(), this.subAssyView(), this.standardView(), this.NCDrawerView(), this.childView(), this.popupView());
            this.combinedArrayOfAllSection.set([ this.generalView(), this.subAssyView(), this.standardView(), this.NCDrawerView(), this.childView(), this.popupView() ]);
            this.updateUiElementDataSource();
            this.refreshDataSource.update(v => v + 1);
        });
    }

    updateMemosTextForLetter(): void {
        if (this.ncLineItem.isTextRevised == 'T') {
            this.domain.setMemoText(this.ncLineItem.dispMtsn, this.ncLineItem.dispDescription);
        }
        if (this.ncLineItem.isInvestTextRevised == 'T') {
            this.domain.setMemoText(this.ncLineItem.investigationMtsn, this.ncLineItem.ncInvestigation);
        }
    }

    loadMemosForLine(lineIndex: number): Promise<void> {
        if (lineIndex > -1 && this.ncData.nclinesD.length > lineIndex) {
            let promise1 = this.loadMemoTextForLetter(lineIndex);
            let promise2 = this.loadInvestMemoTextForLetter(lineIndex);
            return Promise.all([ promise1, promise2 ]).then(() => {});
        } else {
            return Promise.resolve();
        }
    }

    loadMemoTextForLetter(lineIndex: number): Promise<void> {
        if (!this.textLoadedSet.has(lineIndex)) {
            this.textLoadedSet.add(lineIndex);

            let memoTextReqDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         this.ncData.nclinesD[lineIndex].dispMtsn,
                "businessUnit": this.userData.businessUnit
            };

            if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                let memoText = this.domain.getMemoText(memoTextReqDto.mtsn);
                if (memoText != null) {
                    this.ncData.nclinesD[lineIndex].dispDescription = memoText;
                    return Promise.resolve();
                } else {
                    return firstValueFrom(this.ncDispositionService.getMemoText(memoTextReqDto))
                        .then(data => {
                            if (data && data.text !== null && data.text !== "") {
                                this.ncData.nclinesD[lineIndex].dispDescription = data.text;
                                this.domain.setMemoText(memoTextReqDto.mtsn, data.text);
                            }
                        });
                }
            } else {
                this.ncData.nclinesD[lineIndex].dispDescription = '';
                return Promise.resolve();
            }
        } else {
            return Promise.resolve();
        }
    }

    loadInvestMemoTextForLetter(lineIndex: number): Promise<void> {
        if (!this.investTextLoadedSet.has(lineIndex)) {
            this.investTextLoadedSet.add(lineIndex);

            // Investigation Description
            let memoTextReqDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         this.ncData.nclinesD[lineIndex].investigationMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                let memoText = this.domain.getMemoText(memoTextReqDto.mtsn);

                if (memoText != null) {
                    if (memoText !== "") {
                        this.ncData.nclinesD[lineIndex].ncInvestigation = memoText;
                    }
                    return Promise.resolve();
                } else {
                    return firstValueFrom(this.ncDispositionService.getMemoText(memoTextReqDto))
                        .then(data => {
                            if (data && data.text !== null && data.text !== "") {
                                this.ncData.nclinesD[lineIndex].ncInvestigation = data.text;
                                this.domain.setMemoText(memoTextReqDto.mtsn, data.text);
                            }
                        });
                }
            } else {
                this.ncData.nclinesD[lineIndex].ncInvestigation = '';
                return Promise.resolve();
            }
        } else {
            return Promise.resolve();
        }
    }

    saveDispositionAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.ncLineItem.attachmentGrp = attachmentGrp;
        this.ncLineItem.isAttachmentRevised = 'T';
        // Sync the bound settings' attachmentGrp so view/download doesn't reload with grp 0
        // and wipe the not-yet-saved chip. (Bug 2700580)
        this.dispositionAttachSettings = { ...this.dispositionAttachSettings, attachmentGrp };
        const dispEl = this.lookUpUIElementById?.get("dispDescription");
        if (dispEl) dispEl.attachmentSettings = this.dispositionAttachSettings;
        this.dataModified();
    }

    saveInvestigationAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.ncLineItem.attachmentGrpInvestigation = attachmentGrp;
        this.ncLineItem.isInvestAttachmentRevised = 'T';
        // Sync bound settings; see saveDispositionAttachments. (Bug 2700580)
        this.investigationAttachSettings = { ...this.investigationAttachSettings, attachmentGrp };
        const investEl = this.lookUpUIElementById?.get("ncInvestigation");
        if (investEl) investEl.attachmentSettings = this.investigationAttachSettings;
        this.dataModified();
    }

    updateDispositionText(): void {
        this.ncLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    updateInvestigationText(): void {
        this.ncLineItem.isInvestTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags(): void {
        if (this.ncData.nclinesD) {
            for (let i = 0; i < this.ncData.nclinesD.length; i++) {
                this.ncData.nclinesD[i].isTextRevised = 'F';
                this.ncData.nclinesD[i].isAttachmentRevised = 'F';
                this.ncData.nclinesD[i].isInvestTextRevised = 'F';
                this.ncData.nclinesD[i].isInvestAttachmentRevised = 'F';
            }
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly(canEditThisStatus: boolean): void {
        this.setIsStatusViewOnly(true, canEditThisStatus);
        this.dispositionAttachSettings = { ...this.dispositionAttachSettings, isViewOnly: true };
        this.standardDispoAttachSettings = { ...this.standardDispoAttachSettings, isViewOnly: true };
        this.investigationAttachSettings = { ...this.investigationAttachSettings, isViewOnly: true };
        this.combinedArrayOfAllSection.set([ this.generalView(), this.subAssyView(), this.standardView(), this.NCDrawerView(), this.childView(), this.popupView() ]);
        uiLayoutUtils.setScreenViewOnly(this.combinedArrayOfAllSection());
        this.isQtyReadOnly.set(true);
    }

    setIsStatusViewOnly(disabled: boolean, canEditThisStatus: boolean = false): void {
        this.domain.setProcessEnabled(!disabled);
        if (!canEditThisStatus) {
            this.isStatusViewOnly.set(disabled);
        }
        if (this.isStatusViewOnly()) {
            if (this.ncRecord && this.ncRecord.ncsn > 0 && !this.domain.lockedByOther()) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        }
    }

    getIsStatusViewOnly(): boolean {
        return this.isStatusViewOnly() || super.objectIsEmpty(this.ncLineItem);
    }

    // /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutDisposition(): void {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements(!this.ncData.nclinesD || this.ncData.nclinesD.length == 0);
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let ncType = this.ncType.typeCode;
            let typeRev = this.ncType.typeRev;

            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     ncType,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.generalView, uiLayoutObj.subAssyView, uiLayoutObj.standardView, uiLayoutObj.NCDrawerView, uiLayoutObj.childView, uiLayoutObj.popupView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.generalView(), this.subAssyView(), this.standardView(), this.NCDrawerView(), this.childView(), this.popupView() ]);
                        if (uiLayoutObj.generalView) {
                            this.generalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.generalView, this.generalView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.subAssyView) {
                            this.subAssyView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.subAssyView, this.subAssyView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.standardView) {
                            this.standardView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.standardView, this.standardView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.NCDrawerView) {
                            this.NCDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.NCDrawerView, this.NCDrawerView(), allSavedElements, allDefaultElements));
                            this.originalNCDrawerView = [];
                            this.NCDrawerView().forEach(drawerRecord => {
                                this.originalNCDrawerView.push(drawerRecord);
                            });
                        }
                        if (uiLayoutObj.childView) {
                            this.childView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.childView, this.childView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.popupView) {
                            this.popupView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.popupView, this.popupView(), allSavedElements, allDefaultElements));
                        }
                    }
                }
                this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView(), this.subAssyView(), this.standardView(), this.NCDrawerView(), this.childView(), this.popupView());
                this.combinedArrayOfAllSection.set([ this.generalView(), this.subAssyView(), this.standardView(), this.NCDrawerView(), this.childView(), this.popupView() ]);
                this.disableIconsForViewOnlyUsers(this.combinedArrayOfAllSection());
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.combinedArrayOfAllSection());
                this.getAllAttachments();
                this.resetMemoTextFlags();
                this.determineCanEditThisStatus();
                if (isNullOrEmpty(this.ncData.nclinesD)) {
                    this.isFirstLoad.set(true);
                }
                this.enableDisableFields();
                this.applyDataSegmentEditLogic();

                if (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly()) {
                    this.setScreenViewOnly(false);
                }

                if (this.ncRecord && this.ncRecord.ncsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.ncRecord.ncsn).then(data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                this.displayErrorMessage();
                            } else if (data.isLocked && this.domain.lockedByOther()) {
                                this.setScreenViewOnly(false);
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                                    this.displayErrorMessage();
                                }
                            } else {
                                this.manageSubscription("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this, this.domain.topicSubscribers(), this.notificationService);
                            }
                        }
                    });
                }
                if (this.isFromNcUIConfig()) {
                    this.uiConfigSetup(); //Only for NcType maintenance
                    this.refreshDataSource.update(v => v + 1);
                    this.setScreenViewOnly(true);
                } else {
                    if (this.stateParams.autoDisplayPopup84 && !isNullOrEmpty(this.ncLineItem.ncLetter)) {
                        this.openPopup84(this.isQtyReadOnly(), this.ncRecord, (this.ncType.frcCmpltPrePop === 'T') ? true : false, this.ncLineItem.ncLetter);
                    }
                }
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
                this.domain.allAttachmentBarComponents.set(uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList()));
                this.expendOrHideSubAssyPanel();
                // Re-bind the memo text and attachments to the final (merged / view-only) element set.
                // loadUILayout rebuilds the elements via mergeUiLayout and, at view-only statuses (e.g. CLS/VD),
                // setScreenViewOnly() replaces their attachmentSettings. Because the per-line bind normally runs on
                // the separate getAllocatedBasedOnLetter() chain, that work can land on the pre-merge elements and be
                // lost - leaving the text/attachments blank at CLS. Re-bind only the data source + attachments here
                // (no populateCodes, which would re-emit dropdown change events) and keep it inside a dataLoading
                // window so the programmatic bind never flips the record dirty / enables Save & Cancel. (Bug 2639301)
                this.dataLoading.set(true);
                this.loadMemosForLine(this.currentLetterScope.currentNumber).then(() => {
                    this.getAllAttachments();
                    this.updateUiElementDataSource();
                    this.refreshDataSource.update(v => v + 1);
                    this.dataLoading.set(false);
                });
            });
        });
    }

    determineCanEditThisStatus(): void {
        super.setHeaderInfo(this.ncRecord);
        if (this.isFromNcUIConfig()) {
            this.setIsStatusViewOnly(true);
            this.isFromNcUIConfig.set(true);
            this.currentLetterScope.highestLine = '';
        } else {
            let userCanEdit = (this.domain.userHasEditAccess() && this.ncRecord && this.ncRecord.ncStatus
                                && !this.ncData.recordAlreadyLocked && this.screenPerm() && this.domain.relatedNcTypeAllowsEdit());
            this.canEditWithoutReverse.set(false);
            this.canEditThisStatus.set(false);
            if (userCanEdit) {
                this.canEditThisStatus.set(this.ncRecord.ncStatus == "WD");
                if (!this.canEditThisStatus()) {
                    switch (this.ncRecord.ncStatus) {
                        case "VD":
                            this.canEditWithoutReverse.set(false);
                            break;
                        case "CLS":
                            this.canEditWithoutReverse.set(this.ncPwAdmin.alwEditWoRevCls == 'T' ? true : false);
                            break;
                        default:
                            this.canEditWithoutReverse.set(this.ncPwAdmin.alwEditWoRev == 'T' ? true : false);
                    }
                }
            }
            let canEditThisStatus = (this.screenPerm() && this.canEditWithoutReverse());
            if (!userCanEdit || !this.canEditThisStatus() || (this.userData.restrictSupplier && this.domain.readOnlyForSupplierRestrictedUser()) || (this.domain.isNCOnHold())) {
                this.setScreenViewOnly(canEditThisStatus);
            } else {
                this.setIsStatusViewOnly(false);
            }
        }
    }

    /**
     * Applies the "Edit without Reversing" logic to data segments based on:
     * - NC status
     * - Element's canEditWithoutReversing toggle
     * - Module-level permissions
     *
     * Note: Disposition tab logic applies per NC Letter (Line)
     */
    applyDataSegmentEditLogic(): void {
        if (this.isFromNcUIConfig()) {
            return;
        }
        if (this.domain.isNcCreating() && (!this.ncRecord?.ncsn || this.ncRecord.ncsn === 0)) {
            return;
        }
        if (!this.canEditWithoutReverse() && !this.canEditThisStatus()) {
            return;
        }
        // No disposition letter added yet — keep data segments read-only until user adds one
        if (isNullOrEmpty(this.ncData.nclinesD)) {
            return;
        }
        const allowedStatuses = ['WD'];
        const allViews = [
            this.generalView(),
            this.subAssyView(),
            this.standardView(),
            this.NCDrawerView(),
            this.childView(),
            this.popupView()
        ];
        allViews.forEach(view => {
            if (view) {
                view.forEach(element => {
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

    validatePartNum(): void {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        if (ncType.dispPnValidate == "V") {
            let params: ValidatePartNumberRequestDTO = {
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "partNumber":         this.ncLineItem.dispPn
            };
            this.ncDispositionService.validatePartNum(params)
                .subscribe(data =>{
                    if (data.message) {
                        this.warningMessage = this.lang()[data.message];
                        this.lookUpUIElementById.get("dispPn").drawRedBorder = true;
                        this.displayErrorMessage();
                    }
                });
        }
    }

    /** Save UI layout configuration into the database */
    saveConfiguration(): void {
        this.domain.setNcType(this.ncTypeSetupDomain.ncType);
        this.domain.ncTypeObject.set(this.ncTypeSetupDomain.ncType);
        const ncDataObj = this.domain.ncData();
        this.ncType = ncDataObj.ncTypeObject ? ncDataObj.ncTypeObject : this.domain.getNcType();
        this.updateRecordsToElementsRelation();
        let ncType = this.ncType.typeCode;
        let typeRev = this.ncType.typeRev;
        let generalView = uiLayoutUtils.getViewWithoutDataSources(this.generalView(), true);
        let subAssyView = uiLayoutUtils.getViewWithoutDataSources(this.subAssyView(), true);
        let standardView = uiLayoutUtils.getViewWithoutDataSources(this.standardView(), true);
        let NCDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.NCDrawerView(), true);
        let childView = uiLayoutUtils.getViewWithoutDataSources(this.childView(), true);
        let popupView = uiLayoutUtils.getViewWithoutDataSources(this.popupView(), true);

        let uiLayout = { "generalView": generalView, "subAssyView": subAssyView, "standardView": standardView, "NCDrawerView": NCDrawerView, "childView": childView, "popupView": popupView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

        let params: SaveLayoutRequestDTO = {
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
                this.displayErrorMessage(this.warningMessage);
            }
        });
    }

    allocatedDeallocate(): void {
        showModal("#allocateDeallocate");
        this.traceGridConfig.set(this.getTraceGridConfig());
        this.assignGridConfig.set(this.getAssignGridConfig());
        this.resetSplitFlags();
    }

    closeAllocateDeallocate(): void {
        this.saveData(false, false);
    }

    getSerialAssignGridConfig(): TipGridConfig<NcSerialDisposition> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.serialAssignGridContainer);
        gridConfig.columns = this.ncDispositionService.getSerialAssignGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false};
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    loadSerialAssignGridWithData(): void {
        this.saveCancelQtyDisable.set(true);
        this.serialAssignGridConfig.set(this.getSerialAssignGridConfig());
        this.serialAssignGridData.set([]);
    }

    /* Trace grid */
    getTraceGridConfig(): TipGridConfig<NcSerialDisposition> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.traceGridContainer);
        gridConfig.columns = this.ncDispositionService.getTraceGridColumns(this.lang());
        gridConfig.height = 400;
        gridConfig.selection = {
            "mode": 'multiple',
            "showCheckBoxesMode": 'always'
        };

        let dataGrid = this.traceGrid().getGridInstance();
        dataGrid.refresh();

        gridConfig.onContentReady = (e) => {
            var keys = e.component.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                this.enableDisableSplitButton(keys[0]);
            } else {
                this.isSplitDisabled.set(true);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setDataToGlobalVar(e.component.getSelectedRowsData());
                var keys = e.component.getSelectedRowKeys();
                if (!listNullOrEmpty(keys)) {
                    this.enableDisableSplitButton(keys[0]);
                } else {
                    this.isSplitDisabled.set(true);
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.setDataToGlobalVar(e.component.getSelectedRowsData());
            var keys = e.component.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                this.enableDisableSplitButton(keys[0]);
            } else {
                this.isSplitDisabled.set(true);
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.columnChooser = {
            "enabled": false
        };
        return gridConfig;
    }

    /* Assign grid */
    getAssignGridConfig(): TipGridConfig<NcSerialDisposition> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.assignGridContainer);
        gridConfig.columns = this.ncDispositionService.getAssignGridColumns(this.lang());
        gridConfig.height = 400;
        gridConfig.selection = {
            "mode": 'multiple',
            "showCheckBoxesMode": 'always'
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setDataToGlobalVar(e.component.getSelectedRowsData());
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.setDataToGlobalVar(e.component.getSelectedRowsData());
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.columnChooser = {
            "enabled": false
        };
        return gridConfig;
    }

    // BEGIN FROM DISPOSITION MANAGER
    getDispositionManagerGridConfig(): TipGridConfig<ExtendedNcDispositionManager> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dispositionManagerGridContainer);
        gridConfig.columns = this.ncDispositionService.getNcDispositionManagerColumns(this.lang());
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 350;
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.onSelectionChanged = (e) => {
            this.selectedDisposition = e.selectedRowsData[0];

            e.component.saveEditData();
            let deslectedRowCnt = e.currentDeselectedRowKeys.length;
            if (deslectedRowCnt > 0 && this.domain.isNcUpdating() == true) {
                const deselectedRow = e.currentDeselectedRowKeys[0];
                if (deselectedRow.ncLine.length == 1) {
                    this.saveNcLine(deselectedRow);
                } else {
                    this.usePreviousDispositionRecord.set(true);
                    this.saveDispositionManagerData(deselectedRow);
                }
            }
            const data = this.selectedDisposition;
            if (data) {
                if (!(this.domain.isNcUpdating() && deslectedRowCnt == 0)) {
                    this.previousDisposition = this.dispositionCode();
                    this.previousActionNeededMemo = this.actionNeededMemo();
                    this.previousActionTakenMemo = this.actionTakenMemo();
                    this.previousOriginalActionNeededMemo = this.originalActionNeededMemo;
                    this.previousOriginalActionTakenMemo = this.originalActionTakenMemo;
                    this.previousActionNeededAttachmentGrp = this.actionNeededAttachSettings.attachmentGrp;
                    this.previousActionTakenAttachmentGrp = this.actionTakenAttachSettings.attachmentGrp;
                    this.updateMemoFields(data);
                }
                this.dispositionCode.set(data.disposition);

                // Find corresponding row in ncData.nclinesD based on selectedDisposition
                if (this.selectedDisposition && this.ncData.nclinesD) {
                    const matchingIndex = this.ncData.nclinesD.findIndex(nclineD =>
                        nclineD.ncLetter === this.selectedDisposition.ncLetter &&
                        nclineD.lineNumber === this.selectedDisposition.lineNumber
                    );

                    if (matchingIndex !== -1) {
                        // Match found - update currentNumber with the index
                        this.currentNumber = matchingIndex;
                        this.updateNcLineItem();
                    } else {
                        // No matching record found - update ncLineItem from dispositionManagerData
                        const dispositionData = this.ncDispositionManagerData()?.find(dmData => 
                            dmData.ncLetter === this.selectedDisposition.ncLetter &&
                            dmData.lineNumber === this.selectedDisposition.lineNumber
                        );

                        if (dispositionData) {
                            // Create an NcLineItem from disposition manager data
                            this.ncLineItem = {
                                ncLetter: dispositionData.ncLetter,
                                lineNumber: dispositionData.lineNumber,
                                letterAndLine: dispositionData.ncLine,
                                disposition: dispositionData.disposition,
                                businessUnit: dispositionData.businessUnit,
                                // Add other properties as needed
                                ncDesc: this.getNcDescription(dispositionData.ncLetter)
                            };
                            // Load child NC data if available
                            // this.getChildNc();
                        }
                        // Still call updateNcLineItem even if no disposition data found
                        // this.updateNcLineItem();
                    }
                }
            }
            if(deslectedRowCnt > 0) {
                this.domain.isNcUpdating.set(false);
            }
        };
        gridConfig.onEditingStart = (e) => {
            e.cancel = true;
            if (this.currentRowIsReadOnly()) {
                e.cancel = true;
            } else {
                if (this.ncRecord.ncStatus == 'WD' && this.domain.userHasEditAccess() && this.domain.relatedNcTypeAllowsEdit()) {
                    if (e.column.dataField === 'inspectionCompleteBool' && (e.data.taskCode === 'B' || e.data.taskCode === 'I') && this.ncPwAdmin.allowMarkDispInspectComp == 'T') {
                        e.cancel = false;
                    }
                    if (e.column.dataField === 'actionCompleteBool' && (e.data.taskCode === 'B' || e.data.taskCode === 'A') && this.ncPwAdmin.allowMarkDispActionComp == 'T') {
                        e.cancel = false;
                    }
                }
            }
        };
        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data") {
                if (e.column.dataField === 'inspectionCompleteBool') {
                    if (e.data.taskCode === 'B' || e.data.taskCode === 'I') {
                        e.cellElement.classList.add('ge-blue-background');
                    } else {
                        e.cellElement.innerHTML = '';
                    }
                }
                if (e.column.dataField === 'actionCompleteBool') {
                    if (e.data.taskCode === 'B' || e.data.taskCode === 'A') {
                        e.cellElement.classList.add('ge-blue-background');
                    } else {
                        e.cellElement.innerHTML = '';
                    }
                }
            }
        };
        gridConfig.onRowUpdated = (e) => {
            this.domain.isNcUpdating.set(true);
        };
        gridConfig.onCellClick = (clickedCell) => {
            if (clickedCell.rowType !== 'data') {
                return;
            }

            var currentRow = clickedCell.component.getSelectedRowKeys()[0];

            const column = clickedCell.column;
            const dataField = column.dataField;
            const data = clickedCell.data;

            if (currentRow && (clickedCell.data.ncLine !== currentRow.ncLine)) {
                if (this.domain.isNcUpdating() && (dataField === 'actionCompleteBool' || dataField === 'inspectionCompleteBool')) {
                    this.focusId = null;
                    this.displayErrorMessage(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"));
                    clickedCell.data.inspectionCompleteBool = clickedCell.data.inspectionCompleteOriginal == "T";
                    clickedCell.data.actionCompleteBool = clickedCell.data.actionCompleteOriginal == "T";
                    return;
                }
                clickedCell.component.selectRows([clickedCell.key], false);
            }
            if (dataField !== 'actionCompleteBool' && dataField !== 'inspectionCompleteBool') {
                return;
            }
            if (dataField === 'actionCompleteBool' && (!this.domain.userHasEditAccess() || this.currentRowIsReadOnly() || !this.domain.relatedNcTypeAllowsEdit())) {
                return;
            }
            if (dataField === 'inspectionCompleteBool' && (!this.domain.userHasEditAccess() || this.currentRowIsReadOnly() || !this.domain.relatedNcTypeAllowsEdit())) {
                return;
            }

            if (lodash.isEqual(dataField, 'inspectionCompleteBool')) {
                if (data.taskCode === 'B' || data.taskCode === 'I') {
                    if (clickedCell.data.inspectionCompleteBool) {
                        clickedCell.data.inspectionComplete = 'T';
                        if (clickedCell.data.inspectionComplete !== clickedCell.data.inspectionCompleteOriginal) {
                            clickedCell.data.inspectedBy = this.userData.loginId;
                            clickedCell.data.updateDateInspected = true;
                        } else {
                            clickedCell.data.updateDateInspected = false;
                        }
                    } else {
                        clickedCell.data.dateInspected = null;
                        clickedCell.data.inspectedBy = '';
                        clickedCell.data.inspectionComplete = 'F';
                    }
                    this.setProcessButton();
                } else {
                    clickedCell.data.inspectionCompleteBool = false;
                    this.setProcessButton();
                }
            } else if (lodash.isEqual(dataField, 'actionCompleteBool')) {
                if (data.taskCode === 'B' || data.taskCode === 'A') {
                    if (clickedCell.data.actionCompleteBool) {
                        clickedCell.data.actionComplete = 'T';
                        if (clickedCell.data.actionComplete !== clickedCell.data.actionCompleteOriginal) {
                            clickedCell.data.actionCompletedBy = this.userData.loginId;
                            clickedCell.data.updateDateActionCompleted = true;
                        } else {
                            clickedCell.data.updateDateActionCompleted = false;
                        }
                    } else {
                        clickedCell.data.dateActionCompleted = null;
                        clickedCell.data.actionCompletedBy = '';
                        clickedCell.data.actionComplete = 'F';
                    }
                    this.setProcessButton();
                } else {
                    clickedCell.data.actionCompleteBool = false;
                    this.setProcessButton();
                }
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.dispositionManagerIndex && this.dispositionManagerIndex > 0) {
                e.component.selectRowsByIndexes([this.dispositionManagerIndex]);
                this.dispositionManagerIndex = 0;
            }
            const selectedRowKeys = e.component.getSelectedRowKeys();
            if (selectedRowKeys == undefined || selectedRowKeys.length === 0) {
                e.component.selectRowsByIndexes([0]);
            }
            const data = e.component.getSelectedRowsData()[0];
            this.loadNonGridFields(data);
        };
        return gridConfig;
    }

    getDispositionManagerAuditGridConfig(): TipGridConfig<ExtendedNcDispositionManager> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dispositionManagerAuditGridContainer);
        gridConfig.columns = this.ncDispositionService.getNcDispositionManagerAuditColumns(this.lang());
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 190;
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.onSelectionChanged = (e) => {
            this.selectedDisposition = e.selectedRowsData[0];

            const data = this.selectedDisposition;
            if (data) {
                this.updateAuditMemoFields(data);
            }
        };
        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data") {
                if (e.column.dataField === 'inspectionCompleteBool') {
                    e.cellElement.classList.add('ge-blue-background');
                }
                if (e.column.dataField === 'actionCompleteBool') {
                    e.cellElement.classList.add('ge-blue-background');
                }
            }
        };
        gridConfig.onContentReady = (e) => {
            const selectedRowKeys = e.component.getSelectedRowKeys();
            if (selectedRowKeys == undefined || selectedRowKeys.length === 0) {
                e.component.selectRowsByIndexes([0]);
            }
            const data = e.component.getSelectedRowsData()[0];
            if (data) {
                this.updateAuditMemoFields(data);
            }
        };
        return gridConfig;
    }

    updateAuditMemoFields(data: ExtendedNcDispositionManager): void {
        //Action Needed Memo
        let actionNeededMemoRequest: MemoRequestDTO = {};
        actionNeededMemoRequest.mtsn = data.actionNeededMtsn || 0;
        actionNeededMemoRequest.moduleType = 'NC';
        actionNeededMemoRequest.businessUnit = this.userData.businessUnit;

        this.ncDispositionService.getMemoAudit(actionNeededMemoRequest)
            .subscribe(result => {
                this.actionNeededMemoTextAudit.set(result.text);
            });
        this.actionNeededAttachSettings.attachmentGrp = data.attachmentGrpActionNeeded;

        //Action Taken Memo
        let actionTakenMemoRequest: MemoRequestDTO = {};
        actionTakenMemoRequest.mtsn = data.actionTakenMtsn || 0;
        actionTakenMemoRequest.moduleType = 'NC';
        actionTakenMemoRequest.businessUnit = this.userData.businessUnit;

        this.ncDispositionService.getMemoAudit(actionTakenMemoRequest)
            .subscribe(result => {
                this.actionTakenMemoTextAudit.set(result.text);
            });
        this.actionTakenAttachSettings.attachmentGrp = data.attachmentGrpActionTaken;
    }

    setProcessButton(): void {
        this.dispositionManagerIsIncomplete.set(false);
        this.ncDispositionManagerData().forEach(c => {
            if (c.ncLine) {
                if ((c.ncLine.length == 1) ||
                    (c.taskCode == "A" && !c.actionCompleteBool) ||
                    (c.taskCode == "I" && !c.inspectionCompleteBool) ||
                    (c.taskCode == "B" && !(c.actionCompleteBool && c.inspectionCompleteBool))) {
                    this.dispositionManagerIsIncomplete.set(true);
                }
            }
        });
        this.updateProcessEnabled();
    }

    getDefectCodes(): Promise<DefectCodeResponseDTO[]> {
        const ncRequestDTO: SimpleCodeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginid":      this.userData.loginId
        };
        return firstValueFrom(this.ncDispositionService.getDefectCodes(ncRequestDTO)).then(result => result);
    }

    getDispositionManagerData(nonconformanceGetRequestDto: NonconformanceGetRequestDTO): void {
        this.ncDispositionService.getDispositionManagerData(nonconformanceGetRequestDto).subscribe(result => {
            if (result && result.length > 0 &&  result[0].message) {
                this.tipSharedService.messageDialogBoxService.show(result[0].message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            } else if (result && result.length > 0) {
                for (let i = 0; i < result.length; i++) {
                    let dispositionManager: ExtendedNcDispositionManager = result[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                    dispositionManager.updateDateActionCompleted = false;
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                    dispositionManager.updateDateInspected = false;
                }
                this.ncDispositionManagerData.set(result);
                this.setProcessButton();
                this.dispositionManagerGridConfig.set(this.getDispositionManagerGridConfig());
                this.dispositionManagerAuditGridConfig.set(this.getDispositionManagerAuditGridConfig());
                this.initAttachmentBars();
            }

            if (!this.domain.userHasEditAccess() || !this.domain.relatedNcTypeAllowsEdit()) {
                this.ncDescriptionAttachSettings.isViewOnly = true;
                this.actionNeededAttachSettings.isViewOnly = true;
                this.actionTakenAttachSettings.isViewOnly = true;
            }
        });
    }

    isActionCompleteEditable(taskCode: string): boolean {
        if (taskCode != null) {
            switch (taskCode.toLowerCase()) {
                case 'a':
                    return true;
                case 'i':
                    return false;
                case 'b':
                    return true;
                default:
                    // TODO: Fix hlog usage - $log.error('isActionCompleteEditable - invalid case: ', taskCode);
                    return false;
            }
        } else {
            return false;
        }
    }

    updateDefectCodeFromSelect(): void {
        let defectDesc = "";
        for (let i = 0; i < this.defectCodes.length; i++) {
            if (this.defectCodes[i].defectCode === this.defectCode.defectCode) {
                defectDesc = this.defectCodes[i].defLongDesc;
                break;
            }
        }
        this.defectCode.defLongDesc = defectDesc;
    }

    getDispositionCodes(useDisToTypRel: string): Promise<DispositionCodeResponseDTO[]> {
        const ncRequestDTO: SimpleCodeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginid":      this.userData.loginId,
            "useRelation":  useDisToTypRel,
            "typeCode":     this.ncData.ncType
        };
        return firstValueFrom(this.ncDispositionService.getDispositionCodes(ncRequestDTO)).then(result => result);
    }

    addLetterButtonClick(): void {
        this.addLetterNcDescriptionAttachSettings.attachmentGrp = 0;
        this.defectCode = lodash.cloneDeep(this.defectCodes[0]);
        this.defectQty.set(0);
        this.addLetterNcDescription.set(null);
        this.letterHighest = this.getHighestNCLineFromDM().ncLetter;
        this.currentLetterScope.currentNumber = this.getNumberFromLetter(this.letterHighest) + 1 ;
        this.tempHighestLetter = this.getLetterFromNumber(this.currentLetterScope.currentNumber);
    }

    addLetterOkClick(): void {
        this.ncLineItem =
        {
            "ncsn":                0,
            "ncLetter":            this.tempHighestLetter,
            "revision":            0,
            "businessUnit":        this.userData.businessUnit,
            "defectCode":          this.defectCode.defectCode,
            "loginid":             this.userData.loginId,
            "defectQty":           this.defectQty(),
            "description":         this.addLetterNcDescription(),
            "nclineMtsn":          0,
            "attachmentGrp":       this.addLetterNcDescriptionAttachSettings.attachmentGrp,
            "dispPn":              null,
            "dispPnSn":            null,
            "modLinkFrom":         '',
            "defectLocation":      '',
            "modLinkSN":           0,
            "referenceDesignator": '',
            "serials":             [],
            "isTextRevised":       'T',
            "lineQty":             1
        };
        this.ncLineItem.serials.push(this.serialNumber);
        this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);

        this.ncData.serialCreate.push({
            "ncsn":         1,
            "ncLetter":     this.tempHighestLetter,
            "ncTransactSn": 0,
            "businessUnit": this.userData.businessUnit,
            "quantity":     1,
            "serialNumber": this.serialNumber
        });

        this.populateCodes();

        this.ncData.ncline.push(lodash.cloneDeep(this.ncLineItem));
        this.letterHighest = this.ncLineItem.ncLetter;
        this.saveExistingNCData(this.ncData, false);

        let dispositionSaveRequest: NcDispositionManagerSaveRequestDto = {};
        dispositionSaveRequest.ncsn = this.ncData.ncsn;
        dispositionSaveRequest.ncLetter = this.tempHighestLetter;
        dispositionSaveRequest.ncLine = this.tempHighestLetter;
        dispositionSaveRequest.businessUnit = this.userData.businessUnit;
        dispositionSaveRequest.actionComplete = "F";
        dispositionSaveRequest.inspectionComplete = "F";
        dispositionSaveRequest.revision = 0;
        dispositionSaveRequest.attachmentGrpActionNeeded = 0;
        dispositionSaveRequest.attachmentGrpActionTaken = 0;
        dispositionSaveRequest.whoModified = this.userData.loginId;
        this.insertDispositionManagerData(dispositionSaveRequest);
    }

    saveExistingNCData(data: ExtendedNonconformanceDTO, cleanup: boolean = false): Promise<void> {
        let dataToSave = lodash.cloneDeep(data);
        if (dataToSave && dataToSave.ncRecord && dataToSave.ncRecord.ncDateCreat) {
            dataToSave.ncRecord.ncDateCreat = dateToFrmtDateDetailed(dataToSave.ncRecord.ncDateCreat);
        }
        if (dataToSave && dataToSave.ncRecord && dataToSave.ncRecord.dateModified) {
            dataToSave.ncRecord.dateModified = dateToFrmtDateDetailed(dataToSave.ncRecord.dateModified);
        }
        if (dataToSave && dataToSave.ncRecord && dataToSave.ncRecord.dueDate) {
            dataToSave.ncRecord.dueDate = dateToFrmtDate(dataToSave.ncRecord.dueDate);
        }
        if (!cleanup) {
            return firstValueFrom(this.ncDispositionService.saveExistingNonConformance(dataToSave, cleanup)).then(data1 => {
                this.updateDmWhereUsedListForNcDescAttach();
                super.ncDataWasSaved();
                let reqParams: NonconformanceGetRequestDTO = {
                    "ncnumber":       this.ncRecord.ncnumber,
                    "loginId":        this.userData.loginId,
                    "businessUnit":   this.userData.businessUnit,
                    "ncsn":           this.ncRecord.ncsn,
                    "siteCode":       this.ncRecord.siteCode,
                    "supplierNumber": this.ncRecord.ncSupplier,
                    "securityGroups": this.userData.securityGroups
                };
                return firstValueFrom(this.nonconformanceService.getNcRecord(reqParams))
                    .then(ncData => {
                        if (ncData.message) {
                            this.warningMessage = ncData.message;
                            this.displayErrorMessage(this.warningMessage);
                        } else {
                            this.domain.setNcData(ncData);
                            this.ncData = ncData;
                            this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                            this.ncRecord = ncData.ncRecord;
                            this.updateWithNcRecord(this.ncRecord);
                            this.determineCanEditThisStatus();
                            this.enableDisableFields();
                            if (this.userData.restrictSupplier) {
                                this.getDefaultContacts();
                            }
                        }
                    });
            });
        } else {
            return firstValueFrom(this.ncDispositionService.saveExistingNonConformance(dataToSave, cleanup)).then(() => {});
        }
    }

    addDispositionButtonClick(): void {
        this.ncLetters = [];
        this.ncData.ncline.forEach(c => {
            this.ncLetters.push(c);
        });
        this.ncLetter.set(lodash.cloneDeep(this.ncLetters[0]).ncLetter);
        this.updateNcLineFromSelect();
        this.taskCode.set("A");
    }

    addDisposition(): void {
        this.ncDispositionData =
        {
            "ncsn":         this.ncData.ncsn,
            "ncLetter":     this.ncLetter(),
            "lineNumber":   this.ncLetterLine,
            "businessUnit": this.userData.businessUnit,
            "disposition":  this.ncData.ncTypeObject.dfltDispMngDispCode,
            "ncTransactSn": this.ncData.serialMaster[0].transactSn,
            "whoModified":  this.userData.loginId,
            "ncLetterOrd":  this.getLetterOrd(this.ncLetter())
        };

        this.ncDispositionService.insertDisposition(this.ncDispositionData);

        let dispositionSaveRequest: NcDispositionManagerSaveRequestDto = {};
        dispositionSaveRequest.ncsn = this.ncData.ncsn;
        dispositionSaveRequest.ncLetter = this.ncLetter();
        dispositionSaveRequest.ncLine = this.ncLetter() + this.ncLetterLine;
        dispositionSaveRequest.businessUnit = this.userData.businessUnit;
        dispositionSaveRequest.actionComplete = "F";
        dispositionSaveRequest.inspectionComplete = "F";
        dispositionSaveRequest.attachmentGrpActionNeeded = 0;
        dispositionSaveRequest.attachmentGrpActionTaken = 0;
        dispositionSaveRequest.whoModified = this.userData.loginId;
        dispositionSaveRequest.lineNumber = this.ncLetterLine;
        dispositionSaveRequest.taskCode = this.taskCode();
        dispositionSaveRequest.disposition = this.ncData.ncTypeObject.dfltDispMngDispCode;
        if (this.ncLetterLine == 1) {
            dispositionSaveRequest.revision = 1;
            this.updateDispositionLine(dispositionSaveRequest);
        } else {
            dispositionSaveRequest.revision = 0;
            this.insertDispositionManagerData(dispositionSaveRequest);
        }
    }

    updateNcLineFromSelect(): void {
        this.ncLetterLine = 0;
        this.ncDispositionManagerData().forEach(c => {
            if ((c.ncLetter == this.ncLetter()) && (c.lineNumber != null) && (c.lineNumber > this.ncLetterLine)) {
                this.ncLetterLine = c.lineNumber;
            }
        });
        this.ncLetterLine = this.ncLetterLine + 1;
    }

    updateDispositionCodeFromSelect(): void {
        this.domain.isNcUpdating.set(true);
        this.domain.dispositionManagerDispositionChanged.set(true);
    }

    insertDispositionManagerData(dto: NcDispositionManagerSaveRequestDto): Promise<void> {
        return firstValueFrom(this.ncDispositionService.insertDispositionManagerData(dto))
            .then(result => {
                for (let i = 0; i < result.length; i++) {
                    let dispositionManager: ExtendedNcDispositionManager = result[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                    dispositionManager.updateDateActionCompleted = false;
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                    dispositionManager.updateDateInspected = false;
                }
                this.ncDispositionManagerData.set(result);
                this.setProcessButton();
            });

    }

    updateDispositionLine(dto: NcDispositionManagerSaveRequestDto): Promise<void> {
        return firstValueFrom(this.ncDispositionService.updateDispositionLine(dto))
            .then(result => {
                for (let i = 0; i < result.length; i++) {
                    const dispositionManager: ExtendedNcDispositionManager = result[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                    dispositionManager.updateDateActionCompleted = false;
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                    dispositionManager.updateDateInspected = false;
                }
                this.ncDispositionManagerData.set(result);
                this.setProcessButton();
            });
    }

    getDescriptionSettings(ncLetter: string): void {
        this.descriptionMtsn = 0;
        this.descriptionAttachGrp = 0;
        this.ncData.ncline.forEach(c =>{
            if (c.ncLetter === ncLetter) {
                this.descriptionMtsn = c.nclineMtsn;
                this.descriptionAttachGrp = c.attachmentGrp;
            }
        });
    }

    loadNonGridFields(data: ExtendedNcDispositionManager): void {
        if (data && !this.domain.isNcUpdating()) {
            this.dispositionCode.set(data.disposition);
            this.updateMemoFields(data);
        }
    }

    updateMemoFields(data: ExtendedNcDispositionManager): void {
        this.ncDescriptionMemoIsReadOnly.set(data.ncLine.length != 1);
        this.ncDescriptionAttachSettings.isViewOnly = this.ncDescriptionMemoIsReadOnly();
        this.actionNeededMemoIsReadOnly.set(((data.ncLine.length == 1) ||
            (data.taskCode == "A" && data.actionCompleteBool) ||
            (data.taskCode == "I" && data.inspectionCompleteBool) ||
            (data.taskCode == "B" && data.actionCompleteBool && data.inspectionCompleteBool)));
        this.actionNeededAttachSettings.isViewOnly = this.actionNeededMemoIsReadOnly();
        this.actionTakenMemoIsReadOnly.set(this.actionNeededMemoIsReadOnly());
        this.actionTakenAttachSettings.isViewOnly = this.actionTakenMemoIsReadOnly();
        //Action Needed Memo
        let actionNeededMemoRequest: MemoRequestDTO = {};
        actionNeededMemoRequest.rStatus = 'A';
        actionNeededMemoRequest.mtsn = data.actionNeededMtsn || 0;
        actionNeededMemoRequest.moduleType = 'NC';
        actionNeededMemoRequest.businessUnit = this.userData.businessUnit;

        this.ncDispositionService.getMemoText(actionNeededMemoRequest)
            .subscribe(result => {
                this.originalActionNeededMemo = result.text;
                this.actionNeededMemo.set(result.text);
            });
        this.actionNeededAttachSettings.attachmentGrp = data.attachmentGrpActionNeeded;

        //Action Taken Memo
        let actionTakenMemoRequest: MemoRequestDTO = {};
        actionTakenMemoRequest.rStatus = 'A';
        actionTakenMemoRequest.mtsn = data.actionTakenMtsn || 0;
        actionTakenMemoRequest.moduleType = 'NC';
        actionTakenMemoRequest.businessUnit = this.userData.businessUnit;

        this.ncDispositionService.getMemoText(actionTakenMemoRequest)
            .subscribe(result => {
                this.originalActionTakenMemo = result.text;
                this.actionTakenMemo.set(result.text);
            });
        this.actionTakenAttachSettings.attachmentGrp = data.attachmentGrpActionTaken;

        //Nc Description Memo
        this.getDescriptionSettings(data.ncLetter);
        let ncDescriptionMemoRequest: MemoRequestDTO = {};
        ncDescriptionMemoRequest.rStatus = 'A';
        ncDescriptionMemoRequest.mtsn = this.descriptionMtsn || 0;
        ncDescriptionMemoRequest.moduleType = 'NC';
        ncDescriptionMemoRequest.businessUnit = this.userData.businessUnit;

        this.ncDispositionService.getMemoText(ncDescriptionMemoRequest)
            .subscribe(result => {
                this.originalNcDescriptionMemo = result.text;
                this.ncDescription.set(result.text);
            });
        this.ncDescriptionAttachSettings.attachmentGrp = this.descriptionAttachGrp;
        this.previousNcDescriptionAttachmentGrp = this.descriptionAttachGrp;
    }

    saveAndUnlock(cleanup: boolean = false): void {
        if ((this.domain.isNcUpdating())
            || (this.originalActionNeededMemo !== this.actionNeededMemo())
            || (this.originalActionTakenMemo !== this.actionTakenMemo())
            || (this.originalNcDescriptionMemo !== this.ncDescription())) {
            if (this.dispositionManagerGrid().getGridInstance().getSelectedRowsData()[0].ncLine.length == 1) {
                this.saveNcLine(this.dispositionManagerGrid().getGridInstance().getSelectedRowsData()[0], cleanup);
            } else {
                this.saveDispositionManager(this.dispositionManagerGrid().getGridInstance().getSelectedRowsData()[0], cleanup);
            }
            if (!cleanup) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        } else {
            if (!cleanup) {
                super.unlockNc(this.ncRecord.ncsn);
            } else {
                this.saveDispositionManager(this.dispositionManagerGrid().getGridInstance().getSelectedRowsData()[0], cleanup);
            }
        }
    }

    saveNcLine(data, cleanup: boolean = false) {
        this.ncData.ncline.forEach(c =>{
            if (c.ncLetter === data.ncLetter) {
                c.description = this.ncDescription();
                c.isTextRevised = this.originalNcDescriptionMemo !== this.ncDescription() ? 'T' : 'F';
                c.attachmentGrp = this.ncDescriptionAttachSettings.attachmentGrp;
            }
        });
        this.ncLineItem.ncLetter = data.ncLetter;
        this.ncLineItem.lineNumber = data.lineNumber;
        return this.saveExistingNCData(this.ncData, cleanup).then(() => {
            let docRevision = this.getDocRevision(this.ncLineItem, this.ncData.nclinesD);
            return this.saveCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber, null, docRevision);
        });
    }

    saveDispositionManagerData(rowData) {
        this.saveDispositionManager(rowData).then(data => {
            this.ncDispositionManagerData.set(data);
        });
    }

    saveDispositionManager(data, cleanup: boolean = false): Promise<ExtendedNcDispositionManager[]> {
        return this.saveNcLine(data, cleanup).then(() => {
            let dispositionCode = this.usePreviousDispositionRecord() ? this.previousDisposition : this.dispositionCode();
            let actionNeededMemo = this.usePreviousDispositionRecord() ? this.previousActionNeededMemo : this.actionNeededMemo();
            let actionTakenMemo = this.usePreviousDispositionRecord() ? this.previousActionTakenMemo : this.actionTakenMemo();
            let originalActionNeededMemo = this.usePreviousDispositionRecord() ? this.previousOriginalActionNeededMemo : this.originalActionNeededMemo;
            let originalActionTakenMemo = this.usePreviousDispositionRecord() ? this.previousOriginalActionTakenMemo : this.originalActionTakenMemo;
            let actionNeededAttachmentGrp = this.usePreviousDispositionRecord() ? this.previousActionNeededAttachmentGrp : this.actionNeededAttachSettings.attachmentGrp;
            let actionTakenAttachmentGrp = this.usePreviousDispositionRecord() ? this.previousActionTakenAttachmentGrp : this.actionTakenAttachSettings.attachmentGrp;
            let dispositionChanged = this.domain.dispositionManagerDispositionChanged();
            let dispositionSaveRequest: DispositionManagerRequestDTO = {};
            dispositionSaveRequest.loginId = this.userData.loginId;
            dispositionSaveRequest.ncsn = data.ncsn;
            dispositionSaveRequest.ncLine = data.ncLine;
            dispositionSaveRequest.businessUnit = this.userData.businessUnit;
            dispositionSaveRequest.actionComplete = data.actionComplete;
            dispositionSaveRequest.actionCompletedBy = data.actionCompletedBy;
            dispositionSaveRequest.inspectionComplete = data.inspectionComplete;
            dispositionSaveRequest.inspectedBy = data.inspectedBy;
            dispositionSaveRequest.attachmentGrpActionNeeded = actionNeededAttachmentGrp;
            dispositionSaveRequest.attachmentGrpActionTaken = actionTakenAttachmentGrp;
            dispositionSaveRequest.whoModified = this.userData.loginId;
            dispositionSaveRequest.disposition = dispositionCode;
            dispositionSaveRequest.revision = data.revision + 1;
            dispositionSaveRequest.actionNeededText = typeof actionNeededMemo === 'function' ? actionNeededMemo : actionNeededMemo;
            dispositionSaveRequest.actionTakenText = typeof actionTakenMemo === 'function' ? actionTakenMemo : actionTakenMemo;
            dispositionSaveRequest.actionNeededMtsn = data.actionNeededMtsn;
            dispositionSaveRequest.actionTakenMtsn = data.actionTakenMtsn;
            dispositionSaveRequest.isActionNeededTextRevised = originalActionNeededMemo !== (typeof actionNeededMemo === 'function' ? actionNeededMemo : actionNeededMemo) ? 'T' : 'F';
            dispositionSaveRequest.isActionTakenTextRevised = originalActionTakenMemo !== (typeof actionTakenMemo === 'function' ? actionTakenMemo : actionTakenMemo) ? 'T' : 'F';
            dispositionSaveRequest.updateDateActionCompleted = data.updateDateActionCompleted;
            dispositionSaveRequest.updateDateInspected = data.updateDateInspected;
            dispositionSaveRequest.dateActionCompleted = data.dateActionCompleted;
            dispositionSaveRequest.dateInspected = data.dateInspected;
            this.usePreviousDispositionRecord.set(false);
            this.domain.dispositionManagerDispositionChanged.set(false);
            return firstValueFrom(this.ncDispositionService.saveDispositionManager(dispositionSaveRequest, cleanup)).then(result => {
                this.updateDmWhereUsedListForDispositionManager();
                let response: ExtendedNcDispositionManager[] = [];
                for (let i = 0; i < result.dispositionManagerList.length; i++) {
                    let dispositionManager: ExtendedNcDispositionManager = result.dispositionManagerList[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                    dispositionManager.updateDateActionCompleted = false;
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                    dispositionManager.updateDateInspected = false;
                    response.push(dispositionManager);
                }
                let message = result.message;
                if (message && message == "FORCE_TO_CREATE_CHILD_NC" && dispositionChanged) {
                    this.processChildNc();
                }
                return response;
            });
        });
    }

    saveNcDescriptionAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.ncDescriptionAttachSettings.attachmentGrp = attachmentGrp;
        this.saveNcLine(this.dispositionManagerGrid().getGridInstance().getSelectedRowsData()[0]);
    }

    saveActionNeededAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.actionNeededAttachSettings.attachmentGrp = attachmentGrp;
        this.domain.isNcUpdating.set(true);
        // this.saveData(this.dispositionManagerGrid.getGridInstance().getSelectedRowsData()[0]);
    }

    saveActionTakenAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.actionTakenAttachSettings.attachmentGrp = attachmentGrp;
        this.domain.isNcUpdating.set(true);
        // this.saveData(this.dispositionManagerGrid.getGridInstance().getSelectedRowsData()[0]);
    }

    letterNcDescriptionAttachmentSaveEvent(attachmentGrp) {
        this.addLetterNcDescriptionAttachSettings.attachmentGrp = attachmentGrp;
    }

    auditTrailButtonClick(): void {
        let nonconformanceGetRequestDto: NonconformanceGetRequestDTO = {};

        nonconformanceGetRequestDto.businessUnit = this.userData.businessUnit;
        nonconformanceGetRequestDto.loginId = this.userData.loginId;
        nonconformanceGetRequestDto.ncsn = this.ncRecord.ncsn;
        this.getAuditTrailData(nonconformanceGetRequestDto);
    }

    getAuditTrailData(nonconformanceGetRequestDto: NonconformanceGetRequestDTO): void {
        this.ncDispositionService.getDispositionManagerAuditData(nonconformanceGetRequestDto).subscribe(result => {
            for (let i = 0; i < result.length; i++) {
                let dispositionManager: ExtendedNcDispositionManager = result[i];
                dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
            }
            if (result[0].message) {
                this.warningMessage = this.lang()[result[0].message] ? this.lang()[result[0].message] : result[0].message;
                this.displayErrorMessage(this.warningMessage);
            } else {
                this.ncDispositionManagerAuditData = result;
            }
        });
    }
    // END FROM DISPOSITION MANAGER

    setDataToGlobalVar(data: NcSerialDisposition[]): void {
        this.moveData = data;
    }

    moveTraceToAssign(): void {
        this.insertNcSerialDisp(this.moveData);
    }

    moveAssignToTrace(): void {
        this.getTransSn(this.moveData);
        if (this.ncSerialClsList && this.ncSerialClsList.length > 0 && this.moveData && this.moveData.length > 0) {
            for (let k = 0; k < this.ncSerialClsList.length; k++) {
                if (this.moveDataTransSn.includes(this.ncSerialClsList[k].ncTransactSn)) {
                    this.warningMessage = this.lang().TRACEABILITY_ALLOCATED_TO_SERIAL_NC_LETTER_CLOSURE;
                    this.displayErrorMessage(this.warningMessage);
                    return;
                }
            }
        }
        this.deleteNcSerialDisp(this.moveData);
    }

    getTransSn(selectedRowData: NcSerialDisposition[]): void  {
        this.moveDataTransSn = selectedRowData ? selectedRowData.map((snElement) => {
            return snElement.ncTransactSn;
        }) : [];
    }

    loadAllocateDeallocateTrace(ncSerialMasterListBasedOnLetterForTrace: NcSerialMaster[]): void  {
        this.traceGridData.set([]);
        if (ncSerialMasterListBasedOnLetterForTrace) {
            for (var i = 0; i < ncSerialMasterListBasedOnLetterForTrace.length; i++) {
                let element = {
                    "ncsn":         ncSerialMasterListBasedOnLetterForTrace[i].ncsn,
                    "ncLetter":     this.ncLineItem.ncLetter,
                    "serialNumber": ncSerialMasterListBasedOnLetterForTrace[i].sn,
                    "lotCode":      ncSerialMasterListBasedOnLetterForTrace[i].lotCode,
                    "dateCode":     ncSerialMasterListBasedOnLetterForTrace[i].dateCode,
                    "heatCode":     ncSerialMasterListBasedOnLetterForTrace[i].heatCode,
                    "businessUnit": ncSerialMasterListBasedOnLetterForTrace[i].businessUnit,
                    "quantity":     ncSerialMasterListBasedOnLetterForTrace[i].quantity,
                    "ncTransactSn": ncSerialMasterListBasedOnLetterForTrace[i].ncTransactSn
                };
                this.traceGridData.update(data => [...data, element]);
            }
        }
    }

    loadAllocateDeallocateAssign(ncSerialMasterListBasedOnLetterForAssign: NcSerialMaster[]): void {
        this.assignGridData.set([]);
        if (ncSerialMasterListBasedOnLetterForAssign) {
            for (var i = 0; i < ncSerialMasterListBasedOnLetterForAssign.length; i++) {
                let element = {
                    "ncsn":         ncSerialMasterListBasedOnLetterForAssign[i].ncsn,
                    "ncLetter":     this.ncLineItem.ncLetter,
                    "serialNumber": ncSerialMasterListBasedOnLetterForAssign[i].sn,
                    "lotCode":      ncSerialMasterListBasedOnLetterForAssign[i].lotCode,
                    "dateCode":     ncSerialMasterListBasedOnLetterForAssign[i].dateCode,
                    "heatCode":     ncSerialMasterListBasedOnLetterForAssign[i].heatCode,
                    "businessUnit": ncSerialMasterListBasedOnLetterForAssign[i].businessUnit,
                    "quantity":     ncSerialMasterListBasedOnLetterForAssign[i].quantity,
                    "ncTransactSn": ncSerialMasterListBasedOnLetterForAssign[i].ncTransactSn
                };
                this.assignGridData.update(data => [...data , element]);
            }
        }
        this.serialAssignGridData.set(this.assignGridData());
        this.originalSerialAssignGridData = lodash.cloneDeep(this.serialAssignGridData());
    }

    getAllocatedBasedOnLetter(notUpdateViews: boolean = false): Promise<void> {
        if (this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T') {
            let params: NcSerialCreateDTO = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "ncLetter":     this.ncLineItem.ncLetter,
                "lineNumber":   this.ncLineItem.lineNumber
            };
            return firstValueFrom(this.ncDispositionService.getAllocatedBasedOnLetter(params))
                .then(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        if (data.ncSerialMasterList || data.ncSerialMasterForUnassigned) {
                            this.ncSerialMasterListBasedOnLetterForAssign = data.ncSerialMasterList;
                            this.ncSerialMasterListBasedOnLetterForTrace = data.ncSerialMasterForUnassigned;
                            this.ncSerialClsList = data.ncSerialClsList;
                            this.autoAssignSerial.set(false);
                            if (notUpdateViews) {
                                this.ncRecord.notUpdateViews = true;    //Prevent auto assign 1 serial to letter if it's deleted previously in current session
                            }
                            if (this.ncSerialMasterListBasedOnLetterForTrace.length == 1 && this.ncSerialMasterListBasedOnLetterForAssign.length == 0 && !this.ncRecord.notUpdateViews) {
                                this.moveData = this.ncSerialMasterListBasedOnLetterForTrace;
                                this.moveData[0].ncLetter = this.ncLineItem.ncLetter;
                                this.autoAssignSerial.set(true);
                                this.ncRecord.notUpdateViews = false;
                                this.ncLineItem.lineQty = 1;
                                this.insertNcSerialDisp(this.moveData);
                                this.ncSerialMasterListBasedOnLetterForAssign = this.ncSerialMasterListBasedOnLetterForTrace;
                                this.ncSerialMasterListBasedOnLetterForTrace = [];
                            }
                            this.loadAllocateDeallocateAssign(this.ncSerialMasterListBasedOnLetterForAssign);
                            this.loadAllocateDeallocateTrace(this.ncSerialMasterListBasedOnLetterForTrace);
                        }
                    }
                    if (!this.autoAssignSerial() && this.finishedLoadingDefDispDesc()) {
                        this.updateQuantityBasedOnGrid();
                    }
                    if (!notUpdateViews) {
                        this.updateViews();
                    }
                });
        } else {
            this.updateViews();
            return Promise.resolve();
        }
    }

    insertNcSerialDisp(moveData: NcSerialDisposition[]): void {
        let ncSerailDispList = [];

        if (moveData) {
            for (var i = 0; i < moveData.length; i++) {
                let element: NcSerialDisp = {
                    "ncsn":         moveData[i].ncsn,
                    "ncLetter":     moveData[i].ncLetter,
                    "businessUnit": moveData[i].businessUnit,
                    "ncTransactSn": moveData[i].ncTransactSn,
                    "quantity":     moveData[i].quantity,
                    "lineNumber":   this.ncLineItem.lineNumber
                };
                ncSerailDispList.push(element);
            }
            let params: NcSerialDispListDTO = {
                "ncSerialDispList": ncSerailDispList
            };
            this.ncDispositionService.saveNcSerialDispPerLetterPerTracebility(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        this.getAllocatedBasedOnLetter();
                        this.moveData = [];
                    }
                });
        }
    }

    deleteNcSerialDisp(moveData: NcSerialDisposition[]): void {
        let ncSerailDispList = [];

        if (moveData) {
            for (var i = 0; i < moveData.length; i++) {
                let element: NcSerialDisp = {
                    "ncsn":         moveData[i].ncsn,
                    "ncLetter":     moveData[i].ncLetter,
                    "businessUnit": moveData[i].businessUnit,
                    "ncTransactSn": moveData[i].ncTransactSn,
                    "quantity":     moveData[i].quantity};
                ncSerailDispList.push(element);
            }
            let params: NcSerialDispListDTO = {
                "ncSerialDispList": ncSerailDispList
            };
            this.ncDispositionService.deleteNcSerialDisp(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        this.getAllocatedBasedOnLetter(true);
                        this.moveData = [];
                    }
                });
        }
    }

    updateQuantityBasedOnGrid (): void {
        if (this.serialAssignGridData()) {
            this.dataLoading.set(true);
            let quantity = 0;
            for (let i = 0; i < this.serialAssignGridData().length; i++) {
                quantity = quantity + this.serialAssignGridData()[i].quantity;
            }
            //Sometime lineqty gets changed by the save response of previous request. Hence make another request to save data with new quantity
            if (this.ncLineItem.lineQty != quantity) {
                this.ncLineItem.lineQty = this.roundDecimal(quantity);
                this.saveData(false, false);
            }
            this.updateViews();
            setTimeout(() => {
                this.dataLoading.set(false);
            }, 250);
        }
    }

    showStandardDispo () {
        this.standardDispoGridConfig.set(this.getStandardDispoGridConfig());
        // this.tipSharedService.angularDataService.getStandardDispData(false,'')
        let useFactory = (this.ncType.useFctryStdDsp && this.ncType.useFctryStdDsp == 'T') ? true : false;

        this.ncDispositionService.getStandardDispData(useFactory, useFactory ? this.ncRecord.ncFactoryCode : '')
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                } else {
                    this.standardDispoGridData.set(data.standardDisp);
                }
            });
        showModal('#standardDispoSelect');
    }

    getStandardDispoGridConfig(): TipGridConfig<StandardDispDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.standardDispoGridContainer);
        gridConfig.columns = this.ncDispositionService.getStandardDispoGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                this.getStandardDispoMemoText(keys[0]);
            }
        };
        gridConfig.paging = {
            "pageSize": 3
        };
        gridConfig.onSelectionChanged = (e) => {
            if (lodash.isObject(e) && lodash.isObject(e.selectedRowsData[0])) {
                this.getStandardDispoMemoText(e.selectedRowsData[0]);
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getStandardDispoMemoText(selectedRowData: StandardDispDTO): Promise<void> {

        let standardDispoMemoReqDto: MemoRequestDTO = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standDispMtsn || selectedRowData.standardDispMtsn,
            "businessUnit": selectedRowData.businessUnit
        };

        let memoTextPromise: Promise<void> = Promise.resolve();
        if (standardDispoMemoReqDto.mtsn != null && standardDispoMemoReqDto.mtsn != 0) {
            memoTextPromise = firstValueFrom(this.ncDispositionService.getMemoText(standardDispoMemoReqDto))
                .then(data => {
                    this.standardDispoModalValue.set(data.text);
                });
        } else {
            this.standardDispoModalValue.set('');
        }
        this.standardDispoAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardDispoAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
		this.standardDispAttachTemplate = selectedRowData.attachmentGrpTemplate;
        return memoTextPromise;
    }

    appendStandardDispo(): void {
        let currentText = lodash.cloneDeep(this.ncLineItem.dispDescription || "");
        currentText = currentText.replace(/<[^>]*>/g, '');
        if (currentText && this.standardDispoModalValue()) {
            showModal("#appendReplaceModal");
        } else if (!this.standardDispoModalValue()) {
            this.actuallyAppendStandardDispo('C');
        } else {
            this.actuallyAppendStandardDispo('R');
        }
    }

    actuallyAppendStandardDispo(appendOrReplace: string): Promise<void> {
        let responsePromise = Promise.resolve();
        if (this.standardDispoAttachSettings.attachmentGrp || this.standardDispAttachTemplate) {

            let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardDispoAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardDispoAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardDispoAttachSettings.attachmentGrp;
			copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrpTemplate = this.standardDispAttachTemplate;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.dispositionAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.dispositionAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.dispositionAttachSettings.attachmentGrp;

            responsePromise = firstValueFrom(this.tipSharedService.angularDataService.copyAttachments(copyAttachmentsDTO))
                .then(result => {
                    this.ncLineItem.attachmentGrp = this.dispositionAttachSettings.attachmentGrp = result;
                    this.ncLineItem.isAttachmentRevised = 'T';
                });
        }
        switch (appendOrReplace) {
            case "A":
                this.ncLineItem.dispDescription = (this.ncLineItem.dispDescription  || '') + '\n' + (this.standardDispoModalValue() || '');
                break;
            case "R":
                this.ncLineItem.dispDescription =  (this.standardDispoModalValue() || '');
                break;
            default:
                break;
        }
        this.updateDispositionText();
        return responsePromise;
    }

    getLoginIdGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdContainer);
        gridConfig.columns = this.ncDispositionService.getLoginIdGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.loginIdGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.setData(e.component.getSelectedRowsData()[0]);
            } else {
                this.setData(e.component.getSelectedRowsData()[0]);
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData(e.data);
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData(data: GApprGroupsToLoginRel) {
        if (data) {
            this.assignToTemp = data.loginid;
        }
    }

    navBack(): void {
        if (this.fromWOStatus() && this.stateName.indexOf('/app/nonconformance') == -1) {
            this.navigate(['/app/shopfloorexecution/sfeorderstatus']);
        } else {
            this.navigateToPage('nclist');
        }
    }

    contWithoutSave(): void {
        this.continueWithoutSaving.set(true);
        if (this.goingToStateWithoutSaving) {
            TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents()).then(() => {
                this.domain.isNcUpdating.set(false);
                this.domain.isNcCreating.set(false);
                this.domain.isNcCreateInit.set(false);
                this.ncLineItem = this.ncData.nclinesD[this.currentLetterScope.currentNumber] = lodash.cloneDeep(this.ncLineItemOrig);
                this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
                this.populateCodes();
                if (this.ncRecord.ncsn) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                }
                setTimeout(() => {
                    this.navigate([this.goingToStateWithoutSaving]);
                }, 100);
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
                        if (!this.isFromNcUIConfig() && this.ncRecord && this.ncRecord.ncsn && !this.continueWithoutSaving() && this.domain.isNcUpdating() && !this.forceNavigate()) {
                            this.goingToStateWithoutSaving = transitionInfo.goingToState;
                            this.warningMessage = this.lang().WARN_ON_NAVIGATION;
                            // Return Promise to wait for user confirmation
                            return this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        this.contWithoutSave();
                                        return true; // Allow navigation after cleanup
                                    }
                                    return false; // Block navigation if user cancels
                                });
                        }
                    }
                    super.cleanup();
                    if (this.useDispositionManager()) {
                        this.saveAndUnlock(false);
                    } else {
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
                    }
                    //this.domain.lockedByOther = false;
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    break;
                }
                case "tip:download":
                    if (this.dispositionAttachSettings.viewingDoc || this.standardDispoAttachSettings.viewingDoc) {
                        this.dispositionAttachSettings.viewingDoc = false;
                        this.standardDispoAttachSettings.viewingDoc = false;
                    }
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    super.cleanup();
                    if (this.useDispositionManager()) {
                        this.saveAndUnlock(false);
                    } else {
                        if (this.ncRecord && this.ncRecord.ncsn > 0) {
                            this.saveData(true);
                            super.unlockNc(this.ncRecord.ncsn, true);
                            if (this.ncRecord) {
                                this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                            }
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

    partNumberFindFormGridClickOK(selectedRow : PartNumberFindFormEvent) {
        this.ncLineItem.dispPn = selectedRow[0].partNumber;
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    openZoomMemoFormDisposition: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm().openZoomMemoForm(element)
    }

    displayErrorMessage(message?: string): void {
        this.tipSharedService.messageDialogBoxService.show(message ? message : this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.warningClickOk();
                }
            });
    }

    // Split Functionality

    resetSplitFlags(): void {
        this.isSplitDisabled.set(true);
        this.splitQty.set(null);
    }

    isCurrentRowSerialized(rowData): boolean {
        return !isNullOrEmpty(rowData.serialNumber);
    }

    enableDisableSplitButton(rowData: NcSerialDisposition) {
        this.isSplitDisabled.set(true);
        if (rowData.quantity > 0 && !this.isCurrentRowSerialized(rowData)) {
            this.isSplitDisabled.set(false);
        }
    }

    splitClick(): void {
        let seletctedData = this.traceGrid().getGridInstance().getSelectedRowsData();
        if (seletctedData) {
            if (seletctedData.length == 0) {
                //select 1
                let warningMessage = this.lang().PLEASE_SELECT_SINGLE_ROW_TO_PERFORM_SPLIT;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (seletctedData.length > 1) {
                // select only one row
                let warningMessage = this.lang().PLEASE_SELECT_ONLY_SINGLE_ROW_TO_PERFORM_SPLIT;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (seletctedData.length == 1) {
                if (this.validSplitQty(seletctedData[0])) {
                    this.performSplit(seletctedData[0]);
                }
            }
        } else {
            let warningMessage = this.lang().PLEASE_SELECT_SINGLE_ROW_TO_PERFORM_SPLIT;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    validSplitQty(seletctedRow: NcSerialDisposition): boolean {
        let isQtyValid = true;
        if (this.splitQty() == null || this.splitQty() <= 0) {
            let warningMessage = this.lang().SPLIT_QTY_CANNOT_BE_LESS_THAN_OR_EQUAL_TO_ZERO;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isQtyValid = false;
        } else if (this.splitQty() >= seletctedRow.quantity) {
            let warningMessage = this.lang().SPLIT_QTY_MUST_BE_LESS_THAN_THE_QUANTITY_OF_ROW_BEING_SPLIT;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isQtyValid = false;
        }
        return isQtyValid;
    }

    performSplit(seletctedRow: NcSerialDisposition): void {
        let copyOfRow = lodash.cloneDeep(seletctedRow);
        copyOfRow.quantity = this.splitQty();
        copyOfRow.ncTransactSn = 0;
        seletctedRow.quantity = seletctedRow.quantity - this.splitQty();
        this.saveSplitDataToDb(copyOfRow, seletctedRow);
    }

    saveSplitDataToDb(newTraceRow: NcSerialDisposition, existingTraceRow: NcSerialDisposition): void {
        let traceNew: TraceableElementDTO = newTraceRow;
        traceNew.transactSn = newTraceRow.ncTransactSn;
        let traceExisting: TraceableElementDTO = existingTraceRow;
        traceExisting.transactSn = existingTraceRow.ncTransactSn;
        traceExisting.transactSn = existingTraceRow.ncTransactSn;
        let params: UpdateTraceSplitRequestDTO = {
            "businessUnit":     this.ncRecord.businessUnit,
            "newTraceRow":      traceNew,
            "existingTraceRow": traceExisting,
            "ncsn":             this.ncRecord.ncsn,
            "ncLetter":         this.ncLineItem.ncLetter
        };
        this.ncDispositionService.performSplitTraceability(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()[data.message] || data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.serialMaster && data.serialMaster.length > 0) {
                    const ncData = this.domain.ncData();
                    ncData.serialMaster = data.serialMaster;
                    this.domain.setNcData(ncData);
                }
                this.getAllocatedBasedOnLetter(true);
                this.moveData = [];
            }
        });
    }

    setEditorConfigForStandardDisp(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.standardDispoComments(), editorConfig);
    }

    setEditorConfigForNcDesc(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.domain.isNcUpdating.set(true);
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = this.ncDescriptionMemoIsReadOnly();
        setHtmlConfigToComponent(this.ncDescriptionComments(), editorConfig);
    }

    setEditorConfigForActionNeededMemo(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.domain.isNcUpdating.set(true);
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = this.actionNeededMemoIsReadOnly();
        setHtmlConfigToComponent(this.actionNeededComments(), editorConfig);
    }

    setEditorConfigForActionTakenMemo(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.domain.isNcUpdating.set(true);
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = this.actionTakenMemoIsReadOnly();
        setHtmlConfigToComponent(this.actionTakenComments(), editorConfig);
    }

    setEditorConfigForAddLetterNcDescription(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.addLetterNcDescriptionComments(), editorConfig);
    }

    setEditorConfigForActionNeededMemoAudit(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.actionNeededAuditComments(), editorConfig);
    }

    setEditorConfigForActionTakenMemoAudit(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.actionTakenAuditComments(), editorConfig);
    }

    openClosureComments(): void {
        this.closureCommentsModel.set("");
        this.closureAttachmentSettings.attachmentGrp = 0;
        this.prevClsAttachGrp = 0;
        showModal('#closureCommentModel');

        let params: NcClsLetterRequestDTO = {
            "businessUnit": this.ncLineItem.businessUnit,
            "ncsn":         this.ncLineItem.ncsn,
            "ncLetter":     this.ncLineItem.ncLetter,
            "lineNumber":   this.ncLineItem.lineNumber
        };
        this.ncDispositionService.getNcClsLetter(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data && data.nclineCls) {
                        this.closureAttachmentSettings.attachmentGrp = data.nclineCls.attachmentGrp;
                        this.prevClsAttachGrp = data.nclineCls.attachmentGrp;
                        this.closureAttachmentSettings.businessUnit = data.nclineCls.businessUnit;
                        let params1: MemoRequestDTO = {
                            "moduleType":   "NC",
                            "rStatus":      "A",
                            "mtsn":         data.nclineCls.closeMtsn,
                            "businessUnit": data.nclineCls.businessUnit
                        };
                        if (params1.mtsn != null && params1.mtsn != 0) {
                            this.ncDispositionService.getMemoText(params1).subscribe(data1 => {
                                if (data1.message) {
                                    this.tipSharedService.messageDialogBoxService.show(data1.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.closureCommentsModel.set(data1.text);
                                }
                            });
                        }
                    }
                }
            });
    }

    saveClosureComments(): void {
        hideModal('#closureCommentModel');
        this.ncLineItem.closureComments = this.closureCommentsModel();
        this.ncLineItem.closureCommentsEdited = true;
        this.ncLineItem.clsAttachmentGrp = this.closureAttachmentSettings.attachmentGrp;
        this.saveData();
    }

    cancelClosureComments(): void {
        this.ncLineItem.closureCommentsEdited = false;
    }

    saveClosureAttachment(attach: number): void {
        this.closureAttachmentSettings.attachmentGrp = attach;
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.closureComments(), editorConfig);
    }

    cancelDisable(): boolean {
        let isDisable = !this.userData.menuAccessMap || this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V' || this.userData.menuAccessMap.NCtsDisposition349.accessType == 'V'
            || this.domain.readOnlyForSupplierRestrictedUser();
        return isDisable;
    }

    traceableHistoryClick(): void {
        let params: NcSerialCreateDTO = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "ncLetter":     this.ncLineItem.ncLetter,
            "lineNumber":   this.ncLineItem.lineNumber
        };
        this.ncDispositionService.getAllocatedBasedOnLetter(params)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    if (data.ncSerialMasterList) {
                        this.openTraceableHistory(data.ncSerialMasterList);
                    }
                }
            });
    }

    openTraceableHistory(serialList: NcSerialMaster[]) {
        this.ncTraceableHistoryFilterPart.set(false);
        this.ncTraceableHistoryFilterDisp.set(false);
        this.ncTraceableHistoryGridConfig.set(this.getNcTraceableHistoryGridConfigs(this.ncTraceableHistoryGridContainer));
        let sn = [];
        let lotCode = [];
        let dateCode = [];
        let heatCode = [];
        let traceCode = [];
        if (serialList.length == 0) {
            let warningMessage = this.lang().NO_NC_TRACEABLE_HISTORY_FOR_ITEM;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        for (var i = 0;i < serialList.length;i++) {
            if (serialList[i].sn != undefined && serialList[i].sn != null && serialList[i].sn != "") {
                sn.push(serialList[i].sn);
            }
            if (serialList[i].lotCode != undefined && serialList[i].lotCode != null && serialList[i].lotCode != "") {
                lotCode.push(serialList[i].lotCode);
            }
            if (serialList[i].dateCode != undefined && serialList[i].dateCode != null && serialList[i].dateCode != "") {
                dateCode.push(serialList[i].dateCode);
            }
            if (serialList[i].heatCode != undefined && serialList[i].heatCode != null && serialList[i].heatCode != "") {
                heatCode.push(serialList[i].heatCode);
            }
            if (serialList[i].traceCode != undefined && serialList[i].traceCode != null && serialList[i].traceCode != "") {
                traceCode.push(serialList[i].traceCode);
            }
        }
        let params: NcTraceableHistoryRequestDTO = {
            "businessUnit": this.ncRecord.businessUnit,
            "partNumber":   this.ncRecord.ncPn,
            "sn":           sn,
            "lotCode":      lotCode,
            "dateCode":     dateCode,
            "heatCode":     heatCode,
            "traceCode":    traceCode
        };
        this.ncDispositionService.getNcTraceableHistory(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ncTraceableHistoryData.set(data.traceList || []);
                if (!data.traceList || data.traceList.length == 0) {
                    let warningMessage = this.lang().NO_NC_TRACEABLE_HISTORY_FOR_ITEM;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    showModal('#NcTraceableHistory');
                }
            }
        });
    }

    getNcTraceableHistoryGridConfigs(containerName: string): TipGridConfig<NcTraceableHistObj> {
        let gridConfig = GridComponent.getGridDefaultConfig(containerName);
        gridConfig.columns = this.getNcTraceableHistoryGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };
        gridConfig.onKeyDown = (e) => {
            switch (e.event.key) {
                case "Escape":
                    e.handled = true;
                    hideModal('#NcTraceableHistory');
                    break;
            }
        };
        gridConfig.stateStoring = this.ncTraceableHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.ncTraceableHistoryGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getNcTraceableHistoryGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'ncnumber',
                "dataType":     'string',
                "caption":      lang["NC_NUMBER"],
                "cellTemplate": "ncNumberTraceableHistory"
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "dataType":  'string',
                "caption":   lang["STATUS"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncWhoResp',
                "dataType":  'string',
                "caption":   lang["ASSIGNED_TO"]
            },
            {
                "alignment": 'center',
                "dataField": 'assignToFullName',
                "dataType":  'string',
                "caption":   lang["ASSIGNED_TO_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": '',
                "dataType":  'string',
                "caption":   lang["ASSIGNEE_DEPARTMENT"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCreat',
                "dataType":  'string',
                "caption":   lang["DATE_CREATED"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncSummary',
                "dataType":  'string',
                "caption":   lang["SUMMARY"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPn',
                "dataType":  'string',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "dataType":  'string',
                "caption":   lang["PART_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPartCriticality',
                "dataType":  'string',
                "caption":   lang["PART_CRITICALITY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": '',
                "dataType":  'string',
                "caption":   lang["AUTHOR"]
            },
            {
                "alignment": 'center',
                "dataField": 'authorFullName',
                "dataType":  'string',
                "caption":   lang["AUTHOR_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncSupplier',
                "dataType":  'string',
                "caption":   lang["SM_SUPPLIER_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "dataType":  'string',
                "caption":   lang["SITE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncBuyer',
                "dataType":  'string',
                "caption":   lang["BUYER"]
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "dataType":  'string',
                "caption":   lang["WORK_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncRecNum',
                "dataType":  'string',
                "caption":   lang["RECEIVER_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPo',
                "dataType":  'string',
                "caption":   lang["PO_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncLn',
                "dataType":  'string',
                "caption":   lang["PO_LINE_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncCommodity',
                "dataType":  'string',
                "caption":   lang["COMMODITY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncFactoryCode',
                "dataType":  'string',
                "caption":   lang["FACTORY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncLocation',
                "dataType":  'string',
                "caption":   lang["LOCATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncContract',
                "dataType":  'string',
                "caption":   lang["CONTRACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncProject',
                "dataType":  'string',
                "caption":   lang["PROJECT"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPriority',
                "dataType":  'string',
                "caption":   lang["PRIORITY_RAITING"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncProgramcode',
                "dataType":  'string',
                "caption":   lang["PROGRAM_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncType',
                "dataType":  'string',
                "caption":   lang["NC_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncTypeRev',
                "dataType":  'string',
                "caption":   lang["NC_TYPE_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang["NC_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncLotQty',
                "dataType":  'string',
                "caption":   lang["LOT_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncQtyNc',
                "dataType":  'string',
                "caption":   lang["QUANTITY_NC"]
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "dataType":  'string',
                "caption":   lang["PLANNER"]
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "dataType":  'string',
                "caption":   lang["MANUFACTURER"]
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "dataType":  'string',
                "caption":   lang["PROCESS_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "dataType":  'string',
                "caption":   lang["WORK_CENTER"]
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'string',
                "caption":   lang["DATE_NEXT_ESCALATION_DUE"]
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "dataType":  'string',
                "caption":   lang["LAST_ESCALATION_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "dataType":  'string',
                "caption":   lang["NCSN"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "dataType":  'string',
                "caption":   lang["CUSTOMER"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "dataType":  'string',
                "caption":   lang["CUSTOMER_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCca',
                "dataType":  'string',
                "caption":   lang["DATE_CAUSE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDatePre',
                "dataType":  'string',
                "caption":   lang["DATE_PREDISPOSITIONED"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateDis',
                "dataType":  'string',
                "caption":   lang["DATE_DISPOSITIONED"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateAppr',
                "dataType":  'string',
                "caption":   lang["DATE_APPROVED"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCls',
                "dataType":  'string',
                "caption":   lang["DATE_CLOSED"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'string',
                "caption":   lang["DATE_REVISED"]
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  'string',
                "caption":   lang["DATE_DUE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDrawNum',
                "dataType":  'string',
                "caption":   lang["DRAWING_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncEndItemSn',
                "dataType":  'string',
                "caption":   lang["END_ITEM_SERIAL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "dataType":  'string',
                "caption":   lang["OPERATION"]
            },
            {
                "alignment": 'center',
                "dataField": 'assocReceiverAdded',
                "dataType":  'string',
                "caption":   lang["PRODUCTION_RECEIVING_OR_COMPLAINT"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDocumentPriority',
                "dataType":  'string',
                "caption":   lang["NC_DOCUMENT_PRIORITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerNcnumber',
                "dataType":  'string',
                "caption":   lang["CUSTOMER_NC_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncReferenceDoc',
                "dataType":  'string',
                "caption":   lang["REFERENCE_DOCUMENT"]
            },
            {
                "alignment": 'center',
                "dataField": 'fracasIdentifier',
                "dataType":  'string',
                "caption":   lang["FRACAS_IDENTIFIER"]
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   lang["LOT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "dataType":  'string',
                "caption":   lang["PRODUCT_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "dataType":  'string',
                "caption":   lang["PRODUCT_SUBGROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'newNcLetter',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["NC_LETTER"]
            },
            {
                "alignment": 'center',
                "dataField": 'newLineQty',
                "caption":   lang["NEW"] + " - " + lang["LINE_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'newDefectQty',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["DEFECT_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'newCauseCode',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["CAUSE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'newDisposition',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["DISPOSITION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'newDefectCode',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["DEFECT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'newDefectDesc',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["DEFECT_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'newProcessCode',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["PROCESS_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'newProcessDesc',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["PROCESS_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'newDispPn',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["SUBASSY_COMPONENT_PART"]
            },
            {
                "alignment": 'center',
                "dataField": 'newDispPnSn',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["SUBASSY_SERIAL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'newChildDocNcsn',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["NC_CHILD_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'newDefectLocation',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["DEFECT_LOCATION"]
            },
            {
                "alignment": 'center',
                "dataField": 'newComplaintCode',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["COMPLAINT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'newCaNumber',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["CA_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdNcLetter',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["NC_LETTER"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdLineNumber',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["LINE_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdLineQty',
                "caption":   lang["WD"] + " - " + lang["QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdDisposition',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["DISPOSITION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdDispDesc',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["DISPOSITION_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdCauseCode',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["CAUSE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdCostOfQuality',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["COST_OF_QUALITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdRouteCode',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["ROUTE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdDispPn',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["SUBASSY_COMPONENT_PART"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdDispPnSn',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["SUBASSY_SERIAL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdReferenceDesignator',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["REFERENCE_DESIGNATOR"]
            },
            {
                "alignment": 'center',
                "dataField": 'sn',
                "dataType":  'string',
                "caption":   lang["SERIAL_NUMBER"]
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'lotCode',
            //     "dataType":  'string',
            //     "caption":   lang["LOT_CODE"]
            // },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "dataType":  'string',
                "caption":   lang["DATE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "dataType":  'string',
                "caption":   lang["HEAT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "dataType":  'string',
                "caption":   lang["TRACE_CODE"]
            }
    ];
        return columns;
    }

    toggleFilterPartNum(): void {
        let dataGrid = this.ncTraceableHistoryGrid().getGridInstance();
        if (this.ncTraceableHistoryFilterPart()) {
            dataGrid.columnOption("ncPn", {
                "sortOrder": "desc"
            });
        } else {
            dataGrid.columnOption("ncPn", "sortOrder", undefined);
        }
    }

    toggleFilterByDisp(): void {
        let dataGrid = this.ncTraceableHistoryGrid().getGridInstance();
        if (this.ncTraceableHistoryFilterDisp()) {
            dataGrid.columnOption("wdDisposition", {
                "sortOrder": "desc"
            });
        } else {
            dataGrid.columnOption("wdDisposition", "sortOrder", undefined);
        }
    }
    openNonconformance(rowIndex: number): void {
        let row = this.getFilteredLinkedDocumentData()[rowIndex];
        let ncsn = getSnFromNumber(row.ncnumber);
        if (ncsn && ncsn != this.ncRecord.ncsn) {
            hideModal('#NcTraceableHistory');
            this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": ncsn });
        }
    }

    getFilteredLinkedDocumentData(): NcTraceableHistObj[] {
        let dataGrid = this.ncTraceableHistoryGrid().getGridInstance();
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };
            let query = Query(this.ncTraceableHistoryData());
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    disableTraceHist(): boolean {
        if (!this.ncRecord || (this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F')) {
            return true;
        }

        return false;
    }

    expendOrHideSubAssyPanel(): void {
        if (this.ncLineItem && (this.ncLineItem.referenceDesignator || this.ncLineItem.dispPn || this.ncLineItem.dispPnSn)) {
            ($('#subAssayCollapse') as any).collapse('show');
        } else {
            this.getCollapsiblePanelState('#subAssayCollapse', this.enums.GRID_CONTAINERS_GENERIC_NAMES.NC_DISPOSITION_SUBASSY_PANEL);
        }
    }

    isEligibleToInitUpdateConfigFromDisposition(ncType: NcTypeExtDTO, ncLineItem: NcLineItem): boolean {
        let dispCodeList = lodash.get(ncLineItem, 'dispositions', []);
        return this.isEligibleToInitUpdateTC(ncLineItem, dispCodeList) && lodash.get(ncType, 'allowConfigUpdateWd', null) == 'T';
    }

    saveConfigFromNcDisposition() {
        let promise = new Promise<void>(resolve => this.domain.updateConfigFromModalPromise = resolve);
        let ncType = this.ncType;
        let ncLineItem = this.ncLineItem;
        if (this.isEligibleToInitUpdateConfigFromDisposition(ncType, ncLineItem)) {
            let serialList = this.ncSerialMasterListBasedOnLetterForAssign.map(item => item.sn);
            let ncPartNumber = lodash.get(this, 'domain.ncData.ncPn');
            let subAssyPartNum = lodash.get(ncLineItem, 'dispPn');
            let subAssySerialNum = lodash.get(ncLineItem, 'dispPnSn');
            this.initiateUpdateConfiguration(serialList, ncPartNumber, subAssyPartNum, subAssySerialNum);
            return promise;
        } else {
            return Promise.resolve();
        }
    }

    detailTaskPlanReqValue(disposition: string): string {
        return this.ncType.activateDispositionManager == 'T' ? "F" : ((this.ncType.activateTaskPlanningDis === 'T') ? 'T'
            : this.checkDispositionCodeTaskPlanRelExists(disposition, this.ncTypeTaskPlanTemplates));
    }

    allowNavNextLine(): boolean {
        if (!isNullOrEmpty(this.ncData) && !isNullOrEmpty(this.ncData.nclinesD)
        && (this.currentLetterScope.currentNumber != null || this.currentLetterScope.currentNumber != undefined)
        && this.ncData.nclinesD.length - 1 > this.currentLetterScope.currentNumber
        && !this.isFromNcUIConfig() && !this.domain.isNcUpdating()) {
            return false;
        }
        return true;
    }

    allowNavPreviousLine(): boolean {
        if (!isNullOrEmpty(this.ncData) && !isNullOrEmpty(this.ncData.nclinesD)
        && (this.currentLetterScope.currentNumber != null || this.currentLetterScope.currentNumber != undefined)
        && this.currentLetterScope.currentNumber > 0
        && !this.isFromNcUIConfig() && !this.domain.isNcUpdating()) {
            return false;
        }
        return true;
    }

    handleNcLineItemPartNumberBarcode(): void {
        this.handleBarcode(this.ncLineItem.dispPn,
            value => {
                this.ncLineItem.dispPn = value;
            },
            value => {
                this.ncLineItem.dispPnSn = value;
            });
    }

    handleNcLineItemSerialNumberBarcode(): void {
        this.handleBarcode(this.ncLineItem.dispPnSn,
            value => {
                this.ncLineItem.dispPn = value;
            },
            value => {
                this.ncLineItem.dispPnSn = value;
            });
    }

    showWarningMessageYesNo(): void {
        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clickWarningYes();
                } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    this.clickWarningNo();
                }
            });
    }

    showDeleteWarningMessageYesNo(): void {
        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("NC_LETTER_DELETE_WARN"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clickWarningYesDelete();
                }
            });
    }

    showNextSplittedWarningMessage(): void {
        if (this.splittedWarningMsgs?.length) {
            this.warningMessage = this.splittedWarningMsgs[0];
            this.showSplittedWarningYesNo();
        } else {
            this.acceptedWarning.set(true);
            this.processToNextStatus();
        }
    }

	showSplittedWarningYesNo(): void {
		this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.clickSplittedWarningYes();
            }
        });
	}

    clickSplittedWarningYes(): void {
        this.splittedWarningMsgs.splice(0, 1);
        this.showNextSplittedWarningMessage();
    }

    clickSplittedWarningNo(): void {
        if (this.warningMessage == "SUBASSY_COMPONENT_PART_NUMBER_WARN") {
            $("#dispPn").trigger("focus");
        }
    }

    openPopup(popupVal: number): void {
        if(this.ncType.typeDisPopup && this.ncType.typePurchPopup && this.ncType.purchPopupScreen !== 'C'){
            let confirmMessage = this.lang().SHOW_PURCHASING_POP_UP_INSTEAD_OF_DISPOSITION_POP_UP;
            this.tipSharedService.messageDialogBoxService.show(confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.openPopupView(this.ncType.typePurchPopup);
                }else if(response == this.enums.MESSAGE_DIALOG_BOX.NO){
                    this.openPopupView(popupVal);
                }
            });
        }else{
            if(this.ncType.typeDisPopup){
                this.openPopupView(popupVal);
            }
            else{
                this.openPopupView(this.ncType.typePurchPopup);
            }
        }
    }

    openPopupView(popupVal: number): void{
        if (popupVal === 67) {
            this.openPopup67();
        } else if (popupVal === 84) {
            this.openPopup84(this.isQtyReadOnly(), this.ncRecord, (this.ncType.frcCmpltDisPop === 'T') ? true : false, this.ncLineItem.ncLetter);
        } else {
            let lineNumber =  this.getLineIfPopupDisplaysMultiTabs(popupVal) == -1 ? null : this.ncLineItem.lineNumber;
            let additionalParams: PopupAdditionalParamsType = {};

            if (popupVal == TIP_POPUP_IDS.NC_CLOSURE_POPUP_4) {
                this.populateDropdownDataForNcClosurePop4(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_CONCLUSION_POPUP) {
                this.populateDropdownDataForNcConclusionPop(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_MARINE_LOCATION_POPUP_64) {
                additionalParams.modalWidth ="1500px";
            } else if (popupVal == TIP_POPUP_IDS.NC_GENERIC_POPUP_1) {
                additionalParams.modalWidth = "1330px";
                this.populateDropDownDataForNcGenericPopup1(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_PREDISP_POPUP_9) {
                this.populateDropDownDataForNcPredisp9(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_CUST_INTERFACE_POPUP) {
                this.populateDropDownDataForNcCustInterface(additionalParams);
            } else if(popupVal == TIP_POPUP_IDS.NC_PREDISP_POPUP_13){
                lineNumber = null;
                this.populateDropDownDataForNcPredisp13(additionalParams);
            } else if(popupVal == TIP_POPUP_IDS.NC_CUSTOMER_INTERFACE_POPUP_2){
                this.populateDropdownDataForNcCustInterfacePopup2(additionalParams);
            }  else if(popupVal == TIP_POPUP_IDS.NC_FAILURE_LEVEL_POPUP) {
                let selectedLetterSerialList: string[] = [];
                let selectedLetterDefectCode: GDefectCodesExtended = {};
                if (this.serialAssignGridData()?.length > 0) {
                    selectedLetterSerialList.push(this.serialAssignGridData()[0].serialNumber);
                }
                this.ncData.ncline.forEach( data => {
                    if ( data.ncLetter == this.ncLineItem.ncLetter ) {
                        selectedLetterDefectCode = this.defectCodes?.find(x => x.defectCode == data.defectCode );
                    }
                })
                this.prepareAdditionalDataForFailureLevel(additionalParams, selectedLetterSerialList, selectedLetterDefectCode);
            } else if (popupVal == TIP_POPUP_IDS.NC_DISP_POPUP_7) {
                additionalParams.recordProperties = new Map<string, any>();
                additionalParams.recordProperties.set("ncPn", this.ncRecord.ncPn);
                additionalParams.showFieldsAboveAuditGrid = true;
                this.populateDropdownDataForNcDisPopup7(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_GENERIC_POPUP_4) {
                additionalParams.modalWidth = "1600px";
            }

            this.openNcPopup(popupVal, !this.canEditPopup(), this.ncRecord, (this.ncType.frcCmpltDisPop === 'T') ? true : false, this.ncLineItem.ncLetter, lineNumber, additionalParams);
        }
    }

    populateDropDownDataForNcPredisp13(additionalParams: PopupAdditionalParamsType){
        additionalParams.dropDownData = {
            "escapeTypeList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_13_ESCP_TYPE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
            "departmentResponsibleList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_13_DEPERTMENT_RESPONSIBLE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}).sort((a, b) => a.codeDesc.localeCompare(b.codeDesc))};
    }

    canEditPopup(): boolean {
        return !this.isStatusViewOnly()
            && (this.canEditPopupInStatus(this.ncRecord.ncStatus) || this.canEditPopupWithoutrevesing(this.ncRecord.ncStatus));
    }

    canEditPopupInStatus(status: string): boolean {
        return status === 'WD';
    }

    canEditPopupWithoutrevesing(status: string): boolean {
        return this.ncType.editPopupWoReverseWd === 'T'
            && this.doesPwAdminAllowEditWithoutRevese(status);
    }

    hasChildNc(): boolean {
        return !!(this.ncLineItem?.childDocNcsn && this.ncLineItem.childDocNcsn > 0) ||
               !!(this.ncLineItem?.childNc);
    }

    /**
     * Determines if child NC fields should be visible.
     * This is a getter function used for reactive visibility evaluation.
     * @returns boolean indicating if child NC fields should be shown
     */
    shouldShowChildNcFields(): boolean {
        return this.isFromNcUIConfig() || !isNullOrUndefined(this.ncLineItem?.childNc);
    }

    /**
     * Updates the visibility of child NC fields dynamically.
     * Call this method after child NC data is loaded to show/hide the fields.
     */
    updateChildNcFieldsVisibility(): void {
        const shouldShow = this.shouldShowChildNcFields();

        // Update visibility for each child NC field
        const childNcFieldIds = ['childNcStatus', 'ncWhoResp', 'childNcsn'];

        childNcFieldIds.forEach(fieldId => {
            const element = this.childView()?.find(el => el.id === fieldId);
            if (element) {
                element.isVisible = shouldShow;
            }
        });

        // Trigger UI update to reflect the visibility changes
        this.updateUiElementDataSource();
    }

    /**
     * Determines if the disposition dropdown should be disabled based on the current disposition code.
     * This method finds the matching row in ncDispositionManagerData by comparing the disposition code
     * and applies the disable logic.
     *
     * @param dispositionCodeValue The current disposition code from ngModel
     * @returns boolean indicating if the dropdown should be disabled
     */
    isDispositionDropdownDisabled(dispositionCodeValue?: string): boolean {
        // Use the provided value or fall back to the current dispositionCode
        const currentDispositionCode = dispositionCodeValue || this.dispositionCode();

        // Find the matching row in ncDispositionManagerData
        let matchingData: ExtendedNcDispositionManager = null;
        if (this.ncDispositionManagerData() && this.ncDispositionManagerData().length > 0 && currentDispositionCode) {
            matchingData = this.ncDispositionManagerData().find(data => 
                data && data.disposition === currentDispositionCode
            );
        }

        // If no matching data found, fall back to selectedDisposition or return base conditions
        const data = matchingData || this.selectedDisposition;

        if (!data) {
            // Return base disable conditions when no disposition data is available
            return this.ncRecord?.ncStatus !== 'WD' ||
                   !this.domain?.userHasEditAccess ||
                   !this.domain?.relatedNcTypeAllowsEdit ||
                   this.hasChildNc();
        }

        // Apply the full disable logic (same as original disableDisposition logic)
        return ((data.ncLine && data.ncLine.length == 1) ||
                (data.taskCode == "A" && data.actionCompleteBool) ||
                (data.taskCode == "I" && data.inspectionCompleteBool) ||
                (data.taskCode == "B" && data.actionCompleteBool && data.inspectionCompleteBool) ||
                this.ncRecord?.ncStatus !== 'WD' ||
                !this.domain?.userHasEditAccess ||
                !this.domain?.relatedNcTypeAllowsEdit ||
                this.hasChildNc());
    }

    popupDataOkclicked(): void {
        if (this.isPopupRequired()) {
            let updatedNcLine = this.ncData.nclinesD.find(
                (ncLine) => (
                    ncLine.ncLetter == this.domain.popupOkClickedData().letter
                    && ncLine.lineNumber == this.ncLineItem.lineNumber
                )
            );
            updatedNcLine.isLetterUpdating = "T";
            updatedNcLine.popupComplete = 'T';
            this.saveData();
        } else if(this.processChildNcPending()) {
            this.forceProcessingPendingChildNc();
        }
    }

    isPopupRequired() {
        return (this.ncType?.frcCmpltDisPop == 'T' && this.ncRecord?.ncStatus == 'WD');
    }

    getAllAttachments() {
        this.dispositionAttachSettings = { ...this.dispositionAttachSettings, attachmentGrp: this.ncLineItem.attachmentGrp };
        const dispEl = this.lookUpUIElementById?.get("dispDescription");
        if (dispEl) dispEl.attachmentSettings = this.dispositionAttachSettings;

        this.investigationAttachSettings = { ...this.investigationAttachSettings, attachmentGrp: this.ncLineItem.attachmentGrpInvestigation };
        const investEl = this.lookUpUIElementById?.get("ncInvestigation");
        if (investEl) investEl.attachmentSettings = this.investigationAttachSettings;

        this.ncDescAttachmentSettings = { ...this.ncDescAttachmentSettings, attachmentGrp: this.getNcDescriptionAttachmentGrp(this.ncLineItem.ncLetter) };
        const ncDescEl = this.lookUpUIElementById?.get("ncDesc");
        if (ncDescEl) ncDescEl.attachmentSettings = this.ncDescAttachmentSettings;
    }

	updateDmWhereUsedListForNcDescAttach(): void {
        const ncDescSettings = this.ncDescriptionAttachment().settings();
        this.ncDescriptionAttachSettings = {
            ...ncDescSettings,
            prevAttachGrp: this.previousNcDescriptionAttachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.ncData().ncPn, null, "Nonconformance Description", this.ncRecord.ncsn)
        };
        this.addLetterNcDescriptionAttachSettings = {
            ...this.addLetterNcDescriptionAttachSettings,
            prevAttachGrp: 0
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.ncDescriptionAttachSettings, this.addLetterNcDescriptionAttachSettings],
            this.ncDescriptionAttachment().attachmentService,
            this.ncDescriptionAttachment().lang()
        );
    }

	updateDmWhereUsedListForDispositionManager(): void {
        const actionNeededSettings = this.actionNeededAttachment().settings();
        const actionTakenSettings = this.actionTakenAttachment().settings();

        this.actionNeededAttachSettings = {
            ...actionNeededSettings,
            prevAttachGrp: this.previousActionNeededAttachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.ncData().ncPn, null, "Action Needed", this.ncRecord.ncsn)
        };
        this.actionTakenAttachSettings = {
            ...actionTakenSettings,
            prevAttachGrp: this.previousActionTakenAttachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.ncData().ncPn, null, "Action Taken", this.ncRecord.ncsn)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.actionNeededAttachSettings, this.actionTakenAttachSettings],
            this.actionNeededAttachment().attachmentService,
            this.actionNeededAttachment().lang()
        );
    }

    updateDmWhereUsedListForNonDispositionManager(): void {
        let dmAttachmentBarComponents: TipAttachmentBarComponent[] = [];
        if (this.ncLineItem.closureCommentsEdited) {
            dmAttachmentBarComponents = [this.closureAttachment()];
            const closureSettings = this.closureAttachment().settings();
            this.closureAttachmentSettings = {
                ...closureSettings,
                prevAttachGrp: this.prevClsAttachGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.ncData().ncPn, null, "Closure Comments", this.ncRecord.ncsn)
            };
        }
        let dispositionAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "dispDescription");
        let dispositionAttachmentSettings: TipAttachmentSettings;
        if (dispositionAttachment) {
            dmAttachmentBarComponents.push(dispositionAttachment);
            const dispSettings = dispositionAttachment.settings();
            dispositionAttachmentSettings = {
                ...dispSettings,
                dmWhereUsedDTOList: [],
                prevAttachGrp: dispSettings.attachmentGrp
            };
        }
        let investigationAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "ncInvestigation");
        if (investigationAttachment) {
            dmAttachmentBarComponents.push(investigationAttachment);
            const investSettings = investigationAttachment.settings();
            this.investigationAttachSettings = {
                ...investSettings,
                dmWhereUsedDTOList: [],
                prevAttachGrp: investSettings.attachmentGrp
            };
        }
        for (let savedLine of this.ncData.nclinesD) {
            let prevLine = this.ncDataCopy.nclinesD?.find(row => row.nclineDPk == savedLine.nclineDPk);
            if (dispositionAttachment && dispositionAttachmentSettings && (!prevLine || savedLine.attachmentGrp != prevLine.attachmentGrp)) {
                let tempObjForDmWhereDTO = {
                    moduleType:     dispositionAttachmentSettings.moduleType,
                    businessUnit:   dispositionAttachmentSettings.businessUnit,
                    partAssetNum:   this.domain.ncData().ncPn,
                    critTaskSerial: null,
                    seqSuppNum:     this.ncRecord.ncsn.toString(),
                    attachBarName:  "Instruction"};
                dispositionAttachmentSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevLine ? prevLine.attachmentGrp : 0,
                    attachmentGrp: savedLine.attachmentGrp ?? 0,
                    ...tempObjForDmWhereDTO
                });
            }
            if (investigationAttachment && (!prevLine || savedLine.attachmentGrpInvestigation != prevLine.attachmentGrpInvestigation)) {
                let tempObjForDmWhereDTO = {
                    moduleType:     this.investigationAttachSettings.moduleType,
                    businessUnit:   this.investigationAttachSettings.businessUnit,
                    partAssetNum:   this.domain.ncData().ncPn,
                    critTaskSerial: null,
                    seqSuppNum:     this.ncRecord.ncsn.toString(),
                    attachBarName:  "Disposition Investigation"};
                this.investigationAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevLine ? prevLine.attachmentGrpInvestigation : 0,
                    attachmentGrp: savedLine.attachmentGrpInvestigation ?? 0,
                    ...tempObjForDmWhereDTO
                });
            }
        };
        if (dispositionAttachment && dispositionAttachmentSettings) {
            this.dispositionAttachSettings = dispositionAttachmentSettings;
        }

        // Build settings array
        let dmAttachmentSettings: TipAttachmentSettings[] = [];
        if (this.ncLineItem.closureCommentsEdited) {
            dmAttachmentSettings.push(this.closureAttachmentSettings);
        }
        if (dispositionAttachment && dispositionAttachmentSettings) {
            dmAttachmentSettings.push(dispositionAttachmentSettings);
        }
        if (investigationAttachment) {
            dmAttachmentSettings.push(this.investigationAttachSettings);
        }

        // Use new method with settings directly (avoids timing issues)
        if (dmAttachmentBarComponents.length > 0) {
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                dmAttachmentSettings,
                dmAttachmentBarComponents[0].attachmentService,
                dmAttachmentBarComponents[0].lang()
            );
        }
    }

    updateDmWhereUsedListForTaskPlans(ncTaskPlanGridData: NcTaskPlanDTO[]): void {
        const taskPlanSettings = this.ncTaskPlanTemplateAttachment().settings();
        this.ncTaskTemplateCodeAttachSettings = {
            ...taskPlanSettings,
            dmWhereUsedDTOList: []
        };
        for (let savedRow of ncTaskPlanGridData) {
            this.ncTaskTemplateCodeAttachSettings.dmWhereUsedDTOList.push({
                prevAttachGrp: 0,
                attachmentGrp: savedRow.attachGrpTaskPlan,
                moduleType:    taskPlanSettings.moduleType,
                businessUnit:  taskPlanSettings.businessUnit});
        }

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.ncTaskTemplateCodeAttachSettings],
            this.ncTaskPlanTemplateAttachment().attachmentService,
            this.ncTaskPlanTemplateAttachment().lang()
        );
    }

    getNcDescText() {
        let desc = '';

        if (this.ncLineItem.dispDescription && this.ncLineItem.dispDescription.includes(this.lang().NC_DESCRIPTION_TASK_PLAN)) {
            return this.ncLineItem.dispDescription;
        }
        desc = this.lang().NC_DESCRIPTION_TASK_PLAN;
        desc += (this.ncLineItem.dispDescription) ? ('<br><br>' + this.ncLineItem.dispDescription) : '';

        return desc;
    }

    isPopupDetailsDisabled(): boolean {
        return !(this.ncType?.typeDisPopup ||
            (!this.ncType?.typeDisPopup && this.ncType?.typePurchPopup && this.ncType?.purchPopupScreen !== 'C'))
            || this.isFromNcUIConfig()
            || !this.domain.relatedNcTypeAllowsEdit()
            || !this.ncLineItem
            || !this.ncLineItem?.ncLetter;
    }

    cancelCreatingChildNc(): void {
        this.updateDataAfterSaving();
    }

    updateDataAfterSaving(): void {
        this.checkModifyNclineD();
        this.updateViews();
        this.applyDataSegmentEditLogic();
        setTimeout(() => {
            this.dataLoading.set(false);
        }, 250);
    }

    popupDataCancelclicked(): void {
        this.forceProcessingPendingChildNc();
    }

    forceProcessingPendingChildNc(): void {
        if(this.processChildNcPending()) {
            this.processChildNcPending.set(false);
            this.processChildNc();
        }
    }
}
