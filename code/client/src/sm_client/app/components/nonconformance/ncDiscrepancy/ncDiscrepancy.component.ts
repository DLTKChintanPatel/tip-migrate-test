import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, viewChild, viewChildren, effect, signal, computed, inject} from "@angular/core";
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { GCauseCodesExtended, GDefectCodesExtended, GDispCodesExtended, GProcessCodesExtended, NcLineItem, NcTaskPlanExtended, NonconformanceCommonController } from "../nonconformanceCommon.controller";
import NonconformanceService from "../nonconformance.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NcTypeSetupDomain } from "../ncAdministration/ncTypeSetup/ncTypeSetup.domain";
import NonconformanceDomain from "../nonconformance.domain";
import { NcDiscrepancyService } from "./ncDiscrepancy.service";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { CorrectiveActionFindFormComponent, CorrectiveActionFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.component";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import lodash from "lodash";
import { NcSQMListDTO } from "src/sm_client/app/common/dataservice/dto/ncSQMListDTO.model";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipGridColumn, TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { getAdditionalDmWhereUsedData, sortByLetter } from "src/sm_client/app/utils/tipUtils";
import $log from 'hlog';
import { TipUiSortableOptions } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { NcTypeTaskPlanTemplate } from "src/sm_client/app/common/dataservice/domain/ncTypeTaskPlanTemplate.model";
import { Ncline } from "src/sm_client/app/common/dataservice/domain/ncline.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { GDefectCodeFromProcessCodeAndDefLocRequestDTO } from "src/sm_client/app/common/dataservice/dto/gDefectCodeFromProcessCodeAndDefLocRequestDTO.model";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { SimpleCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/simpleCodeRequestDTO.model";
import { GDefectCodes } from "src/sm_client/app/common/dataservice/domain/gDefectCodes.model";
import { getSnFromNumber, stripTagsAndWhitespaceFromHTML } from "src/sm_client/app/utils/stringUtils";
import { CorrectiveActionVerifyRequestDTO } from "src/sm_client/app/common/dataservice/dto/correctiveActionVerifyRequestDTO.model";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { NclineListDTO } from "src/sm_client/app/common/dataservice/dto/nclineListDTO.model";
import { CaLinkedDocumentInsertRequestDTO } from "src/sm_client/app/common/dataservice/dto/caLinkedDocumentInsertRequestDTO.model";
import { NcTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model";
import { SnBomLower } from "src/sm_client/app/common/dataservice/domain/snBomLower.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { StandardDispositionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/standardDispositionListRequestDTO.model";
import { NcLetterRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncLetterRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { generateRecordLockInfoMessage } from "../../../utils/recordLockUtils";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { NcSerialMaster } from "src/sm_client/app/common/dataservice/domain/ncSerialMaster.model";
import { NcSerialDisp } from "src/sm_client/app/common/dataservice/domain/ncSerialDisp.model";
import { NcSerialCreateListDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialCreateListDTO.model";
import { NcSerialCreateDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialCreateDTO.model";
import { StandardDispDTO } from "src/sm_client/app/common/dataservice/dto/standardDispDTO.model";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { NcProcessToNextStatusResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusResponseDTO.model";
import { NcTracePopupHeader } from "src/sm_client/app/common/dataservice/domain/ncTracePopupHeader.model";
import { Popup75InfoObjDTO } from "src/sm_client/app/common/dataservice/dto/popup75InfoObjDTO.model";
import { NcTracePopupDetailInfoDTO } from "src/sm_client/app/common/dataservice/dto/ncTracePopupDetailInfoDTO.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { GItemMaster } from "src/sm_client/app/common/dataservice/domain/gItemMaster.model";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { NcCaCoLetterRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCaCoLetterRequestDTO.model";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { NcTraceableHistObj } from "src/sm_client/app/common/dataservice/dto/ncTraceableHistObj.model";
import { NcTraceableHistoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTraceableHistoryRequestDTO.model";
import { UpdateTraceableQtyRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateTraceableQtyRequestDTO.model";
import Query from "devextreme/data/query"
import { NcTypeExtDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model";
import { DefectCodeFindFormRequestDTO } from "src/sm_client/app/common/dataservice/dto/defectCodeFindFormRequestDTO.model";
import { NcTaskPlanTemplateResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanTemplateResponseDTO.model";
import { NcTaskPlanTemplateLower } from "src/sm_client/app/common/dataservice/domain/ncTaskPlanTemplateLower.model";
import { NcTaskPlanUpdateDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanUpdateDTO.model";
import { TipAdminUiDrawerComponent } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { ValueChangedEvent } from "devextreme/ui/text_box";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { map } from "rxjs/operators";
import { GRID_CONTAINERS_GENERIC_NAMES, TIP_POPUP_CODE_TYPES, TIP_POPUP_IDS } from "src/sm_client/app/components/common/enums-angular";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { NcTaskPlanDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanDTO.model";
import { PopupAdditionalParamsType } from "../../tipBasicComponents/tip-popup/tip-popup.component";
import { NcTypeListParams } from "../../common/ncTypeListModal/ncTypeListModal.component";
import { NcTypeRecResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeRecResponseDTO.model";
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';

interface NcSerialDiscrepancy extends NcSerialMaster {
    ncLetter?: string;
    serialNumber?: string;
    transactSn?: number;
}
@Component({
    selector: 'nc-discrepancy',
    templateUrl: './ncDiscrepancy.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        ReassigneeFindFormComponent,
        TipUiSortableComponent,
        PartNumberFindFormComponent,
        DataSegmentFindFormComponent,
        LoginIdFindFormComponent,
        TipZoomMemoFormComponent,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        DxCheckBoxModule,
        FormsModule,
        GridComponent,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent
    ]
})
export class NcDiscrepancyComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    // TFS 2618951 — gates showing Defect Location as "code - description" in NC Discrepancy.
    private readonly featureFlagService = inject(FeatureFlagService);
    elementComponentList = viewChildren<TipQaUiSignalComponent>(TipQaUiSignalComponent);
	serialAssignGrid = viewChild.required<GridComponent>('serialAssignGrid');
    llBomListGrid = viewChild.required<GridComponent>('llBomListGrid');
    loginIdGrid = viewChild.required<GridComponent>('loginIdGrid');
    standardDispoGrid = viewChild.required<GridComponent>('standardDispoGrid');
    traceGrid = viewChild.required<GridComponent>('traceGrid');
    assignGrid = viewChild.required<GridComponent>('assignGrid');
    popUp75SerialNumGrid = viewChild.required<GridComponent>('popUp75SerialNumGrid');
    popUp75PnGrid = viewChild.required<GridComponent>('popUp75PnGrid');
    ncTraceableHistoryGrid = viewChild.required<GridComponent>('ncTraceableHistoryGrid');
    taskPlanTemplateUpperGrid = viewChild.required<GridComponent>('taskPlanTemplateUpperGrid');
    taskPlanTemplateLowerGrid = viewChild.required<GridComponent>('taskPlanTemplateLowerGrid');
	llBomListGridHelper: GridHelper;
	popUp75PnGridHelper: GridHelper;
	ncTraceableHistoryGridHelper: GridHelper;
    standardDispoAttach = viewChild.required<TipAttachmentBarComponent>("standardDispoAttach");
    causeAttachment = viewChild.required<TipAttachmentBarComponent>("causeAttachment");
    caAttachment = viewChild.required<TipAttachmentBarComponent>("caAttachment");
    ncTaskTemplateCodeAttach = viewChild.required<TipAttachmentBarComponent>("ncTaskTemplateCodeAttach");
    templateSelectCommentsComponent = viewChild.required<DxHtmlEditorComponent>("templateSelectComments");
    causeCommentsComponent = viewChild.required<DxHtmlEditorComponent>("causeComments");
    caCommentsComponent = viewChild.required<DxHtmlEditorComponent>("caComments");
    standardDispCommentsComponent = viewChild.required<DxHtmlEditorComponent>("standardDispComments");
    adminUiDrawer = viewChild<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);
    zoomMemoForm = viewChild.required<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    addedNewLine: boolean;
	partNumberFindFormRef = viewChild<PartNumberFindFormComponent>("partNumberFindFormDisc");

    correctiveActionFindForm = new LazyLoadedChildHelper<CorrectiveActionFindFormComponent>();
    correctiveActionFindFormRef = viewChild(CorrectiveActionFindFormComponent);

    reassignFindFormRef = viewChild(ReassigneeFindFormComponent);

    dataSegmentFindFormRef = viewChild(DataSegmentFindFormComponent);

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    loginIdFindFormRef = viewChild<LoginIdFindFormComponent>("loginIdFindFormDisc");


    stateName: string;
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;
	screenPermNew: boolean;
	screenPermSpr: boolean;
	screenPermWpd: boolean;
	screenPermWca: boolean;
	screenPermWd: boolean;
	llBomListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
	llBomListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
	standardDispoGridContainer: string = 'standardDispoGridContainer';
	serialAssignGridContainer: string = 'serialAssignGridContainer';
	traceGridContainer: string = 'traceGridContainer';
	assignGridContainer: string = 'assignGridContainer';
	loginIdContainer: string = 'loginIdContainer';
	popUp75SerialNumContainer: string;
	// ✨ Grid data array as signal (passed to child component)
	popUp75SerialNumList = signal<NcSerialMaster[]>([]);
	popUp75SerialNumGridConfig = signal<TipGridConfig<NcSerialMaster>>(null);
	popUp75PnContainer: string;
	popUp75PnGenericName: string;
	ncTraceableHistoryGridContainer: string;
	ncTraceableHistoryGenericName: string;
	// ✨ Grid data arrays as signals
	serialAssignGridData = signal<NcSerialDiscrepancy[]>([]);
	currentLetterScope: {currentNumber?: number; letterHighest?: string;} = {"currentNumber": -1, "letterHighest": ""};
	selectLlBom: () => void;
	// ✨ Boolean flags as signals (UI state management)
	taskPlanEnable = signal<boolean>(true);
	hasDependency = signal<boolean>(true);
	taskPlanHide = signal<boolean>(false);
	processClick = signal<boolean>(false);
	creatingNC = signal<boolean>(false);
	currentNumber: number;
	caChanged: Set<number> = new Set();
	textLoadedSet: Set<number> = new Set();
	investTextLoadedSet: Set<number> = new Set();
	oldCaValues: Map<number, string> = new Map();
	userClickedOkayForNcDescWarning: number[] = [];
	userClickedOkayForNcInvestWarning: number[] = [];
	defaultContacts: SupplierContactDTO[] = [];
	traceGridData = signal<NcSerialDiscrepancy[]>([]);
	assignGridData = signal<NcSerialDiscrepancy[]>([]);
	divIdIndex: number = 1;
	discrepancyAttachSettings: TipAttachmentSettings;
	standardDispoAttachSettings: TipAttachmentSettings;
	investigationAttachSettings: TipAttachmentSettings;
	causeAttachmentSettings: TipAttachmentSettings;
	caAttachmentSettings: TipAttachmentSettings;
	ncTaskTemplateCodeAttachSettings: TipAttachmentSettings;
	canEditWithoutReverse = signal<boolean>(false);
	canEditThisStatus = signal<boolean>(false);
	isQtyReadOnly = signal<boolean>(false);
	ncStdDisElement: TipQaUiElement = {
		"id":         "tancstddis",
		"isReadOnly": true,
		"dataSource": this,
		"bindValue":  "standardDispoModalValue"
	};
	// ✨ Grid config objects as signals (enables DevExtreme refresh with OnPush)
	serialAssignGridConfig = signal<TipGridConfig<NcSerialDiscrepancy>>(null);
	acceptedWarning = signal<boolean>(false);
	dataLoading = signal<boolean>(false);
    sortableOptionsGeneralView: TipUiSortableOptions;
    sortableOptionsSubAssyView: TipUiSortableOptions;
    sortableOptionsPopupView: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    sortableOptionsChildView: TipUiSortableOptions;
	ncTypeTaskPlanTemplates: NcTypeTaskPlanTemplate[];
	isStatusViewOnly = signal<boolean>(false);
	// ✨ Signal-based UI view arrays following Query Component Pattern (CRITICAL for OnPush)
	generalView = signal<TipQaUiElement[]>([]);
	standardView = signal<TipQaUiElement[]>([]);
	subAssyView = signal<TipQaUiElement[]>([]);
    childView = signal<TipQaUiElement[]>([]);
    inactiveDefectCode: GDefectCodes;
    ncLineItemOrig: NcLineItem;
    userCanEdit = signal<boolean>(false);
    isNcNonTraceable = signal<boolean>(false);
    currentLineIndex: number;
    llBomListGridConfig = signal<TipGridConfig<SnBomLower>>(null);
    llBomListGridData = signal<SnBomLower[]>([]);
    onProcess = signal<boolean>(false);
    origIdx: number;
    showOverWriteTaskPlan = signal<boolean>(false);
    checkForTaskPlan = signal<boolean>(false);
    llBomModalOkEnabled = signal<boolean>(false);
    nextStatusAssignee: string;
    loginIdGridData = signal<GApprGroupsToLoginRel[]>([]);
    loginIdGridConfig = signal<TipGridConfig<GApprGroupsToLoginRel>>(null);
    assignToTemp: string;
    autoAssignSerial = signal<boolean>(false);
    // ✨ User-editable form fields as signals
    causeCommentsModel = signal<string>('');
    caCommentsModel = signal<string>('');
    traceGridConfig = signal<TipGridConfig<NcSerialDiscrepancy>>(null);
    assignGridConfig = signal<TipGridConfig<NcSerialDiscrepancy>>(null);
    isPopup75ModalReadOnly = signal<boolean>(false);
    serialsMovedToAssignedList: NcSerialDiscrepancy[];
    serialsMovedToUnAssignedList: NcSerialDiscrepancy[];
    origAssignGridData: NcSerialDiscrepancy[];
    origTraceGridData: NcSerialDiscrepancy[];
    qtyError = signal<boolean>(false);
    saveCancelQtyDisable = signal<boolean>(true);
    moveData: NcSerialDiscrepancy[];
    ncSerialDispList: NcSerialDisp[];
    moveDataTransSn: number[];
    ncSerialMasterListBasedOnLetterForAssign: NcSerialMaster[];
    ncSerialMasterListBasedOnLetterForTrace: NcSerialMaster[];
    originalSerialAssignGridData: NcSerialDiscrepancy[];
    standardDispoGridData = signal<StandardDispDTO[]>([]);
    standardDispoGridConfig = signal<TipGridConfig<StandardDispDTO>>(null);
    zoomElement: TipQaUiElement;
    standardDispoModalValue: string;
	standardDispAttachTemplate: number;
    continueWithoutSaving = signal<boolean>(false);
    isFromPopup75 = signal<boolean>(false);
    popup75ObjHeader: NcTracePopupHeader;
    popup75Obj: Popup75InfoObjDTO;
    // ✨ Grid data array as signal (passed to child component)
    popUp75PnList = signal<NcTracePopupDetailInfoDTO[]>([]);
    popUp75PnGridConfig = signal<TipGridConfig<NcTracePopupDetailInfoDTO>>(null);
    gridDataCopyBeforeInserting: NcTracePopupDetailInfoDTO[];
    oldRecord: NcTracePopupDetailInfoDTO;
    relationDataEdited = signal<boolean>(false);
    relationNewRecord = signal<boolean>(false);
    disableDeleteButton = signal<boolean>(true);
    multiSelectFindForm = signal<boolean>(false);
    newRec: number;
    selectedRelationIndex: number;
    selectedRelation: NcTracePopupDetailInfoDTO;
    selectedRelationCopy: NcTracePopupDetailInfoDTO;
    gridKey: NcTracePopupDetailInfoDTO;
    ncTraceableHistoryFilterPart = signal<boolean>(false);
    ncTraceableHistoryFilterDisp = signal<boolean>(false);
    taskPlanTemplateUpperGridContainer: string;
    taskPlanTemplateLowerGridContainer: string;
    taskPlanTemplateUpperGridConfig = signal<TipGridConfig<NcTaskPlanTemplateResponseDTO>>(null);
    screenPerm = signal<boolean>(false);
    taskTemplateModalOpened = signal<boolean>(false);
    forceProcessChildNc = signal<boolean>(false);
    // ✨ Grid data arrays as signals (passed to child components)
    ncTraceableHistoryData = signal<NcTraceableHistObj[]>([]);
    ncTraceableHistoryGridConfig = signal<TipGridConfig<NcTraceableHistObj>>(null);
    taskPlanTemplates = signal<NcTaskPlanTemplateResponseDTO[]>([]);
    taskPlanTemplateLower = signal<NcTaskPlanTemplateLower[]>([]);
    taskPlanTemplateLowerGridConfig = signal<TipGridConfig<NcTaskPlanTemplateLower>>(null);
    ncTaskTemplateCodeText = signal<string>('');
    ncTaskPlanGridData: NcTaskPlanExtended[];
    thisContext: NcDiscrepancyComponent;
    isCreateApprovalGroup = signal<boolean>(false);
    splittedWarningMsgs: string[];
    prevCauseAttachGrp: number;
    prevCaAttachGrp: number;
    ncLineItemCauseCodesList: GCauseCodesExtended[];
    forceNavigate = signal<boolean>(false);


	constructor(public domain: NonconformanceDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public ncTypeSetupDomain: NcTypeSetupDomain, public nonconformanceService: NonconformanceService, private ncDiscrepancyService: NcDiscrepancyService, router: Router) {
        super('ncDiscrepancy', domain, tipSharedService, notificationService, nonconformanceService, router);

        // Setup effects for lazy-loaded components
        effect(() => {
            const comp = this.partNumberFindFormRef();
            if (comp) this.partNumberFindForm.componentSetter(comp);
        });
        effect(() => {
            const comp = this.correctiveActionFindFormRef();
            if (comp) this.correctiveActionFindForm.componentSetter(comp);
        });
        effect(() => {
            const comp = this.reassignFindFormRef();
            if (comp) this.reassignFindForm.componentSetter(comp);
        });
        effect(() => {
            const comp = this.dataSegmentFindFormRef();
            if (comp) this.dataSegmentFindForm.componentSetter(comp);
        });
        effect(() => {
            const comp = this.loginIdFindFormRef();
            if (comp) this.loginIdFindForm.componentSetter(comp);
        });

        this.screenPermNew = (this.userData.menuAccessMap.NCtsCreatePreNew349 && this.userData.menuAccessMap.NCtsCreatePreNew349.accessType == 'E');
        this.screenPermSpr = (this.userData.menuAccessMap.NCtsCreatePreSupRvw349 && this.userData.menuAccessMap.NCtsCreatePreSupRvw349.accessType == 'E');
        this.screenPermWpd = (this.userData.menuAccessMap.NCtsCreatePrePredis349 && this.userData.menuAccessMap.NCtsCreatePrePredis349.accessType == 'E');
        this.screenPermWca = (this.userData.menuAccessMap.NCtsCauseCorrect349 && this.userData.menuAccessMap.NCtsCauseCorrect349.accessType == 'E');
        this.screenPermWd = (this.userData.menuAccessMap.NCtsDisposition349 && this.userData.menuAccessMap.NCtsDisposition349.accessType == 'E');

        this.llBomListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LL_BOM_LIST_GRID_CONTAINER;
        this.llBomListGenericName = GRID_CONTAINERS_GENERIC_NAMES.LL_BOM_LIST_GENERIC_NAME;
        this.popUp75SerialNumContainer = GRID_CONTAINERS_GENERIC_NAMES.POP_UP_75_SERIAL_NUM_CONTAINER;
        this.popUp75PnContainer = GRID_CONTAINERS_GENERIC_NAMES.POP_UP_75_PN_CONTAINER;
        this.popUp75PnGenericName = GRID_CONTAINERS_GENERIC_NAMES.POP_UP_75_PN_GENERIC_NAME;
        this.ncTraceableHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.NC_TRACEABLE_HISTORY_GRID_CONTAINER;
        this.ncTraceableHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.NC_TRACEABLE_HISTORY_GRID_GENERIC_NAME;
        this.taskPlanTemplateUpperGridContainer = 'taskPlanTemplateUpperGridContainer';
        this.taskPlanTemplateLowerGridContainer = 'taskPlanTemplateLowerGridContainer';
        this.ncLineItem = {};

        this.ncData = {};
        this.ncType = {};
        this.ncPwAdmin = {};
        this.popup75Obj = {};
        this.popup75ObjHeader = {};
        this.domain.updateNcType = this.updateNcType.bind(this);
        this.thisContext = this;
	}


	ngOnInit(): void {
		super.onInit();
        this.isFromNcUIConfig.set(false);
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();

		this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.domain.stateToReturn =  this.domain.stateToReturn ? this.domain.stateToReturn : this.stateParams.stateToReturn;
        if (this.domain.getSiStateData()) {
            this.siState = this.domain.getSiStateData();
        } else {
            this.siState = this.tipSharedService.stateInfoService.getPreviousState();
        }
        if (this.tipSharedService.stateInfoService.getPreviousState().includes("sfetestinspectnccreate")) {
            this.domain.stateToReturn = "/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate";
        } else if (this.tipSharedService.stateInfoService.getPreviousState().includes("testinspectnccreate")) {
            this.domain.stateToReturn = "/app/testinspect/testinspectcreate";
        }

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly(true);
        });

        this.currentNumber = this.stateParams.currentNumber;
        this.internalUser = this.userData.restrictSupplier ? false : true;
        this.hasDependency.set(true);
        if (this.siState == "/app/sourceinspection/sourcenccriteriaselect" || this.siState == "/app/shopfloorexecution/sfetestinspect/sfetestinspectnccreate" || this.siState == "/app/testinspect/testinspectnccreate") {
            this.domain.setNcData(this.tipSharedService.angularDataService.getNcData());
            this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
            this.domain.setSiStateData(this.siState);
            this.domain.setSelectedListRow(this.tipSharedService.angularDataService.getNcData().ncRecord);
            const selectedRow = this.domain.selectedListRow();
            selectedRow.isNcViewOnly = false;
            this.domain.setSelectedListRow(selectedRow);
        } else if (this.tipSharedService.stateInfoService.getPreviousState() == "/app/shopfloorexecution/sfeipinspect/sfeipinspectresult" || this.tipSharedService.stateInfoService.getPreviousState() == "/app/ipinspect/ipinspectresult") {
            this.domain.setNcData(this.stateParams.ncData);
            this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
            let ncType = lodash.get(this.stateParams, 'ncData.ncTypeObject', this.domain.getNcType());
            this.domain.setNcType(ncType);
            this.domain.setSelectedListRow(this.domain.getNcData().ncRecord as NcSQMListDTO);
            if (this.domain.selectedListRow()) {
                const selectedRow = this.domain.selectedListRow();
                selectedRow.isNcViewOnly = false;
                this.domain.setSelectedListRow(selectedRow);
            }
        }

        this.setIsStatusViewOnly(false);

        if (this.stateName.includes('nctypesetupuiconfig')) {
            this.isFromNcUIConfig.set(true);
            this.domain.clear();
            this.domain.setNcType(this.ncTypeSetupDomain.ncType);
            this.domain.ncTypeObject.set(this.ncTypeSetupDomain.ncType);
        }
        this.initAttachmentBars();

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            this.ncRecordChangedEvent();
        });

		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "RECORD_CHANGED", () => {
            //Called from UI config tab of NC Type Setup
            this.navigateWithReload(this.router.url, {});
        });

		this.subscribeToEventQueueService(this.domain, "NC_MODIFY_KEY_DATA_UPDATED", () => {
            this.getAllocatedBasedOnLetter();
        });

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_SAVE", () => {
            this.saveData(false,false,false,true).catch(() => {
            });
        });

		this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.navigateWithReload(this.router.url, {});
        });

		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        });

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_PROCESS", () => {
            this.process();
        });

		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, "POP_UP_DATA_OK_CLICKED", () => {
            this.popupDataOkclicked();
        });

        if (!isObjectNullOrEmpty(this.lang())) {
            this.serialAssignGridConfig.set(this.getSerialAssignGridConfig());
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
		this.popUp75PnGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.popUp75PnContainer, this.popUp75PnGenericName, this.popUp75PnGrid().getGridInstance());
		this.ncTraceableHistoryGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.ncTraceableHistoryGridContainer, this.ncTraceableHistoryGenericName, this.ncTraceableHistoryGrid().getGridInstance());
        this.setEditorConfigForStandardDisp();
        this.setEditorConfigCa();
        this.setEditorConfigCo();
        this.setEditorConfigForTemplateSelect();

        if (this.isFromNcUIConfig() && this.userData.isWebAdmin) {
            this.adminUiDrawer()?.handleAdminUIPaneOpenClose("NCDiscrepancyParentId", false);
        }

        if (this.stateName.includes('nctypesetupuiconfig')) {
            this.setLanguageFromUiConfiguration();
        }

        this.ensureDomainNcDataLoaded().then(() => {
            this.loadData();
        });
	}

	setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "ncTypeSetupDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
        GridHelper.updateGridColumns(this.serialAssignGrid(), this.ncDiscrepancyService.getSerialAssignGridColumns(this.lang()));
    }

    loadData(): void {
        this.ncRecord = {};

        // No need to check where it came from, ncList always loads current record
        let isFromChildNc: boolean = !objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData) &&
                this.domain.getNcData().ncRecord.ncsn == this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncsn;
        this.dataLoading.set(true);
        this.ncData = this.domain.getNcData();
        this.ncDataCopy = lodash.cloneDeep(this.ncData);
        this.getNcTypeTaskPlanTemplates().then(ncTypeTaskPlanTemplates => {
            this.ncTypeTaskPlanTemplates = ncTypeTaskPlanTemplates;
        });
        this.ncData.nclines = sortByLetter(this.ncData.nclines, item => item.ncLetter);
        this.ncRecord = this.ncData.ncRecord ?? {};
        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        this.ncPwAdmin = this.domain.getPwAdmin();
        this.oldCaValues.clear();
        if (this.ncData && this.ncData.nclines) {
            for (let i = 0; i < this.ncData.nclines.length; i++) {
                this.oldCaValues.set(i, this.ncData.nclines[i].canumber);
                this.ncData.nclines[i].isTextRevised = 'F';
                this.ncData.nclines[i].isInvestTextRevised = 'F';
                this.ncData.nclines[i].isAttachmentRevised = 'F';
                this.ncData.nclines[i].isInvestAttachmentRevised = 'F';

                if (this.shouldUpdateAttachmentFromDiffModules(this.ncData.nclines[i])) {
                    this.standardDispoAttachSettings.businessUnit = this.ncData.nclines[i].businessUnit;
                    this.standardDispoAttachSettings.attachmentGrp = this.ncData.nclines[i].attachmentGrp || 0;
                }
            }
        }
        if(isFromChildNc) {
            this.handleChildNcCreation();
        }
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts();
        }
        this.activate();
        setTimeout(() => {
            this.dataLoading.set(false);
            if(isFromChildNc) {
                this.domain.childNcNotSaved.set(false);
                this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = lodash.cloneDeep(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.parentNcData);
            }
        }, 250);
    }

    handleChildNcCreation(): void {
        this.ncLineItem = lodash.cloneDeep(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineItem);
        this.ncLineItemOrig = lodash.cloneDeep(this.ncLineItem);
        this.domain.currentSelectedLetter = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLetter;
        this.domain.currentSelectedLine = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.lineNumber;
        if (this.domain.childNcNotSaved()) {
            let message = this.lang()["FAILURE_CHAIN_REQUIRED"];
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.domain.isNcUpdating.set(true);
        } else {
            this.saveData(false,false,false,true).then(() => {
                this.checkAutoDisplayPopup();
            });
        }
    }

    shouldUpdateAttachmentFromDiffModules(record: Ncline): boolean {
        return !isNullOrEmpty(record.modLinkSn) && !isNullOrEmpty(record.ncDesc) && !isNullOrEmpty(record.attachmentGrp) && record.attachmentGrp > 0 && record.modLinkSn > 0;
    }

    activate(): void {
        super.activate();
        this.initUISortingOptions();
        this.loadNCDiscrepancyData();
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
            this.sortableOptionsChildView = {
                "disabled": true
            };
            this.sortableOptionsPopupView = {
                "disabled": true
            };
        }
    }

    limitByNCQty(): void {
        // For lot-controlled parts, skip quantity limitation - user must manually deallocate lot codes
        // Lot codes are tied to NC, not work orders, so deleting a WO doesn't auto-delete lot codes
        if (this.ncRecord.ncLotControlled !== 'T') {
            let limit = this.ncRecord.ncQtyNc;
            if (this.ncLineItem.lineQty > limit) {
                this.ncLineItem.lineQty = limit;
            }
        }
        if (isNaN(this.ncLineItem.lineQty) || this.ncLineItem.lineQty < 0) {
            this.ncLineItem.lineQty = null;
        }
        if (this.ncLineItem.defectQty < this.ncLineItem.lineQty) {
            this.ncLineItem.defectQty = this.ncLineItem.lineQty;
        }
        if (isNaN(this.ncLineItem.defectQty) || this.ncLineItem.defectQty < 0) {
            this.ncLineItem.defectQty = null;
        }
    }

    initAttachmentBars (): void {
        this.discrepancyAttachSettings = {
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

        this.causeAttachmentSettings = {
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

        this.caAttachmentSettings = {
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

        this.setupAttachBars(this.discrepancyAttachSettings);
        this.setupAttachBars(this.standardDispoAttachSettings);
        this.setupAttachBars(this.investigationAttachSettings);
        this.setupAttachBars(this.causeAttachmentSettings);
        this.setupAttachBars(this.caAttachmentSettings);
        this.setupAttachBars(this.ncTaskTemplateCodeAttachSettings);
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

    dataModified(): void {
        if (this.ncRecord && this.ncRecord.ncsn && !this.dataLoading() && !this.isStatusViewOnly()) {
            this.domain.isNcUpdating.set(true);
            this.lockNcRecord(this.ncRecord.ncsn);
        }
        this.refreshDataSource.update(v => v + 1);
    }

    defectCodeModified(): void {
        this.dataModified();
        if (this.ncType.ncShowDefDesc == 'T' && this.ncLineItem.defectCode != '') {
            this.getDefectCodeDesc();
        }
    }

    causeCodeModified(): void  {
        this.dataModified();
        if (this.ncType.ncShowCcDesc == 'T' && this.ncLineItem.causeCode != '') {
            this.getCauseCodeDesc();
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
                "id":                      "responsibleUser",
                "elementType":             "lowercasesearchableinput",
                "displayLabelID":          "RESPONSIBLE_USER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "ncLineItem",
                "dataSource":              this.ncLineItem,
                "bindValue":               "responsibleUser",
                "ngClickEvent":            this.openResponsibleUserFindForm.bind(this),
                "ngChangeEvent":           this.responsibleUserChanged.bind(this),
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               8,
                "helpdoc_key":             "RESPONSIBLE_USER"
            }
        ]);
        this.popupView.set([]);
        this.generalView.set([
            {
                "id":             "ncLetter",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.ncLineItem,
                "dataSourceName": "ncLineItem",
                "bindValue":      "ncLetter",
                "helpdoc_key":    "LETTER"
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource": 	  this.currentLetterScope,
                "dataSourceName":"currentLetterScope",
                "bindValue":      "letterHighest",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":                      "defectCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "DEFECT_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "ncDefectCodes",
                "bindValue":               "defectCode",
                "codePropertyName":        "defectCode",
                "descriptionPropertyName": "defLongDesc",
                "ngChangeEvent":           this.defectCodeModified.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "DEFECT_CODE"
            },

            {
                "id":                "lineQty",
                "elementType":       "number",
                "displayLabelID":    "QUANTITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "dataSource":        this.ncLineItem,
                "dataSourceName":    "ncLineItem",
                "bindValue":         "lineQty",
                "drawRedBorder":     false,
                "numMinValue":       0,
                "ngBlurEvent":       this.limitByNCQty.bind(this),
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "QUANTITY"
            },
            {
                "id":                      "defectQty",
                "elementType":             "number",
                "displayLabelID":          "DEFECT_QTY",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "defectQty",
                "drawRedBorder":           false,
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "numMinValue":             0,
                "ngBlurEvent":             this.limitByNCQty.bind(this),
                "helpdoc_key":             "DEFECT_QTY"
            },
            {
                "id":                      "disposition",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "PREDISPOSITION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "ncPreDispCodes",
                "bindValue":               "disposition",
                "codePropertyName":        "disCode",
                "descriptionPropertyName": "disLongDesc",
                "ngChangeEvent":           this.changeDisposition.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "PREDISPOSITION"
            },
            {
                "id":                      "defectLocation",
                // TFS 2618951 (feature-flagged): render Defect Location as "code - description"
                // (codeWithDescription) when enabled; otherwise the original code-only dropdown.
                "elementType":             this.featureFlagService.isEnabled(FeatureFlagKeys.NC_DEFECT_LOCATION_CODE_DESC) ? "codeWithDescription" : "dropdown",
                "displayLabelID":          "DEFECT_LOCATION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "ncDefectLocations",
                "bindValue":               "defectLocation",
                ...(this.featureFlagService.isEnabled(FeatureFlagKeys.NC_DEFECT_LOCATION_CODE_DESC)
                    ? { "codePropertyName": "defectLocation", "descriptionPropertyName": "defectLocDesc" }
                    : {}),
                "ngChangeEvent":           this.defectLocationChanged.bind(this),
                "drawRedBorder":           false,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DEFECT_LOCATION"
            },
            {
                "id":                      "causeCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CAUSE_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "ncCauseCodes",
                "bindValue":               "causeCode",
                "codePropertyName":        "causeCode",
                "descriptionPropertyName": "causeLongDesc",
                "ngChangeEvent":           this.causeCodeModified.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "CAUSE_CODE"
            },
            {
                "id":                      "processCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "PROCESS_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "ncProcessCodes",
                "bindValue":               "processCode",
                "codePropertyName":        "processCode",
                "descriptionPropertyName": "processDesc",
                "ngChangeEvent":           this.processCodeChanged.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "PROCESS_CODE"
            },
            {
                "id":                    "canumber",
                "elementType":           "searchableinput",
                "displayLabelID":        "CANUMBER",
                "isVisible":             true,
                "isReadOnly":            true,
                "dataSource":            this.ncLineItem,
                "dataSourceName":        "ncLineItem",
                "bindValue":             "canumber",
                "ngChangeEvent":         this.handleCaChange.bind(this),
                "ngClickEvent":          this.handleCaSearch.bind(this),
                "externalLinkEvent":     this.navigateToCorrectiveAction.bind(this),
                "showSearch":            false,
                "helpdoc_key":           "CA_NUMBER"
            },
            {
                "id":                "detailTaskPlanReq",
                "elementType":       "checkbox",
                "displayLabelID":    "TASK_PLAN_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        false,
                "ngChangeEvent":     this.enableDisableTaskPlanButton.bind(this),
                "dataSource":        this.ncLineItem,
                "dataSourceName":    "ncLineItem",
                "bindValue":         "detailTaskPlanReq",
                "helpdoc_key":       "TASK_PLAN_REQUIRED"
            },
            {
                "id":                      "loginid",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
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
                "ngChangeEvent":           this.partNumberChanged.bind(this),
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
                "id":                      "ncDesc",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "NC_DESC",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "ncDesc",
                "attachmentSettings":      this.discrepancyAttachSettings,
                "attachmentSaveEvent":     this.saveDiscrepancyAttachments.bind(this),
                "ngChangeEvent":     	   this.updateDiscrepancyText.bind(this),
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoFormDiscrepancy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NC_DESC"
            },
            {
                "id":                      "ncInvestigation",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "INVESTIGATION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "ncInvestigation",
                "attachmentSettings":      this.investigationAttachSettings,
                "attachmentSaveEvent":     this.saveInvestigationAttachments.bind(this),
                "ngChangeEvent":     	   this.updateInvestigationText.bind(this),
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoFormDiscrepancy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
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
                "helpdoc_key":    "SPLIT_TO_NCNUMBER"
            },
            {
                "id":             "splitFromNcnumber",
                "elementType":    "input",
                "displayLabelID": "SPLIT_FROM_NC_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "dataSource":     this.ncLineItem,
                "dataSourceName": "ncLineItem",
                "bindValue":      "splitFromNcnumber",
                "helpdoc_key":    "SPLIT_FROM_NC_NUMBER"
            }
        ]);

        this.childView.set([
            {
                "id":                   "childNcStatus",
                "elementType":          "input",
                "displayLabelID":       "STATUS",
                "isVisible":            true,
                "isReadOnly":           true,
                "isRequired":           false,
                "dataSource":           this.ncLineItem.childNc,
                "dataSourceName":       "ncLineItem.childNc",
                "bindValue":            "ncStatus",
                "helpdoc_key":          "NC_STATUS"
            },
            {
                "id":                   "ncWhoResp",
                "elementType":          "input",
                "displayLabelID":       "ASSIGNED_TO",
                "isVisible":            true,
                "isReadOnly":           true,
                "isRequired":           false,
                "dataSource":           this.ncLineItem.childNc,
                "dataSourceName":       "ncLineItem.childNc",
                "bindValue":            "ncWhoResp",
                "helpdoc_key":          "ASSIGNED_TO"
            },
            {
                "id":                   "childNcsn",
                "elementType":          "input",
                "displayLabelID":       "CHILD_NC",
                "isVisible":            true,
                "isReadOnly":           true,
                "isRequired":           false,
                "dataSource":           this.ncLineItem,
                "dataSourceName":       "ncLineItem",
                "bindValue":            "childDocNcsn",
                "externalLinkEvent":    this.navigateToChildNc.bind(this, [this.stateName]),
                "helpdoc_key":          "NC_CHILD_NUMBER"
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
                    }
                });
        }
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

    handleCaChange(): void {
        if (this.currentLetterScope.currentNumber >= 0 && this.currentLetterScope.currentNumber < this.ncData.nclines.length) {
            this.caChanged.add(this.currentLetterScope.currentNumber);
            this.dataModified();
        }
    }

    openResponsibleUserFindForm(){
        this.loginIdFindForm.loadComponent()
        .then(element => {
            element.showFindForm(false);
        })
    }

    handleCaSearch(): void {
        this.correctiveActionFindForm.loadComponent().then(element => {
            element.showFindForm();
            if (this.ncType.useTypeToCaTypeRel === 'T') {
                element.showFindForm('NC', this.ncType.typeCode);
            } else {
                element.showFindForm('NC', null);
            }
        });
    }

    correctiveActionFindFormGridClickOK(row: CorrectiveActionFindFormEvent): void {
        if (row[0] && row[0].canumber && this.ncLineItem) {
            this.ncLineItem.canumber = row[0].canumber;
            this.caChanged.add(this.currentLetterScope.currentNumber);
            // Trigger OnPush change detection for tip-qa-ui-signal components
            this.refreshDataSource.update(v => v + 1);
            this.dataModified();
            this.disableCaGenerate();
        }
    }

    loadDefectCodes(): Promise<void> {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        let promise = null;
        this.inactiveDefectCode = null;
        if (ncType) {
            if (ncType.useDefectLocRel == "T") {
                promise = this.loadDefectCodeBasedOnDefLocation();
            } else if (ncType.useProcessToDefect == "T") {
                promise = this.loadDefectCodeBasedOnProc();
            } else if (ncType.useDefToTypRel == "T") {
                promise = this.loadDefectCodeBasedOnNcType();
            } else if (ncType.useFactoryToDef == "T") {
                promise = this.loadDefectCodeBasedOnFactoryCode();
            } else {
                promise = Promise.resolve();
            }
        }
        return promise.then(() => this.updateDefectCodeIfInactive());
    }

    loadDefectCodeBasedOnFactoryCode(): Promise<void> {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        if (ncType && ncType.useFactoryToDef == "T" && this.ncRecord.ncFactoryCode) {
            let req: GDefectCodeFromProcessCodeAndDefLocRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "factoryCode":  this.ncRecord.ncFactoryCode
            };
            return firstValueFrom(this.ncDiscrepancyService.getDefectCodeBasedOnFactoryForNc(req))
                .then(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.doFocus();
                        });
                    } else if (!listNullOrEmpty(data.defectCodeList)) {
                        this.ncData.ncDefectCodes = data.defectCodeList;
                        this.prepateDefectCodes();
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    loadDefectCodeBasedOnDefLocation(): Promise<void> {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        if (ncType && ncType.useDefectLocRel == "T" && this.ncLineItem.defectLocation) {
            let req: GDefectCodeFromProcessCodeAndDefLocRequestDTO = {
                "defectLocation": this.ncLineItem.defectLocation,
                "businessUnit":   this.userData.businessUnit
            };
            return firstValueFrom(this.ncDiscrepancyService.getDefectCodeBasedOnDefLocationForNc(req))
                .then(data =>{
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.doFocus();
                        });
                    } else {
                        this.ncData.ncDefectCodes = data.defectCodeList;
                        this.prepateDefectCodes();
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    loadDefectCodeBasedOnProc(): Promise<void> {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        if (ncType && ncType.useProcessToDefect == "T" && this.ncLineItem.processCode) {
            let req: GDefectCodeFromProcessCodeAndDefLocRequestDTO = {
                "processCode":  this.ncLineItem.processCode,
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.ncDiscrepancyService.getDefectCodesBasedOnProcCodeForNc(req))
                .then(data =>{
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.doFocus();
                        });
                    } else {
                        this.ncData.ncDefectCodes = data.defectCodeList;
                        this.prepateDefectCodes();
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    loadDefectCodeBasedOnNcType(): Promise<void> {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        if (ncType && ncType.useDefToTypRel == "T") {
            let req: SimpleCodeRequestDTO = {
                "loginid":      this.userData.loginId,
                "typeCode":     this.ncType.typeCode,
                "businessUnit": this.userData.businessUnit,
                "useRelation": ncType.useDefToTypRel
            };
            return firstValueFrom(this.ncDiscrepancyService.getDefectCodeBasedOnType(req))
                .then(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.doFocus();
                        });
                    } else {
                        this.ncData.ncDefectCodes = data.defectCodeList;
                        this.prepateDefectCodes();
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    loadNCDiscrepancyData(): void {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen(): void {
        if (this.isFromNcUIConfig() == false) {
            // this.ncDiscrepancyData = this.domain.getNcData();
            if (this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T') {
                this.loadSerialAssignGridWithData();
            }
            let currentNumber = 0;
            if (this.currentNumber && this.currentNumber > -1) {
                this.setNcLIneItem(this.getNCLineDiscrepancy(this.currentNumber));
            } else {
                if (this.domain.currentSelectedLetter) {
                    currentNumber = this.getNumberFromLetter(this.domain.currentSelectedLetter);
                }
                this.setNcLIneItem(this.getNCLineDiscrepancy(currentNumber));
                if (objectIsEmpty(this.ncLineItem)) {
                    currentNumber = 0;
                    this.setNcLIneItem(this.getNCLineDiscrepancy(currentNumber));
                }
            }
            this.checkModifyNcline();
            // this.formatDate();
            if (!objectIsEmpty(this.ncLineItem)) {
                if (this.currentNumber && this.currentNumber > -1) {
                    this.currentLetterScope.currentNumber = this.currentNumber;
                } else {
                    this.currentLetterScope.currentNumber = currentNumber;
                }
                this.currentLetterScope.letterHighest = this.getHighestNCLine().ncLetter;
                this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
                this.getAllocatedBasedOnLetter();
            }
        }
        // this.formatDate();
        this.loadUILayoutDiscrepancy();
    }

    populateCodes(): void {
        if (!super.objectIsEmpty(this.ncLineItem)) {
            this.ncLineItem.ncDefectCodes = [];
            if (this.ncData.ncDefectCodes) {
                this.prepateDefectCodes();
            }
            this.ncLineItem.ncProcessCodes = [];
            if (this.ncData.processCodes) {
                this.ncLineItem.ncProcessCodes = lodash.cloneDeep(this.ncData.processCodes);
                this.ncLineItem.ncProcessCodes.sort((a, b) => (a.processCode > b.processCode) ? 1 : -1);
                this.ncLineItem.ncProcessCodes.unshift({"processCode": ""});
            }
            this.addDeletedItemToListIfSelected(this.ncLineItem, 'ncProcessCodes', 'processCode', ['processCode']);
            let selectedProcessCode: GProcessCodesExtended = this.ncLineItem.ncProcessCodes.find(x => x.processCode == this.ncLineItem.processCode);
            if (selectedProcessCode && isNullOrUndefined(selectedProcessCode.processDesc)) {
                selectedProcessCode.processDesc = this.ncData.allNcProcessCodes?.find(x => x.processCode == this.ncLineItem.processCode)?.processDesc;
            }

            this.ncLineItem.ncCauseCodes = [];
            if (this.ncData.ncCauseCodes) {
                let causeCodeData = this.ncData.ncCauseCodes.filter(row => row.ncTrace === "T");
                this.ncLineItem.ncCauseCodes = lodash.cloneDeep(causeCodeData);
                this.ncLineItem.ncCauseCodes.sort((a, b) => (a.causeCode > b.causeCode) ? 1 : -1);
                this.ncLineItem.ncCauseCodes.unshift({"causeCode": ""});
            }
            this.addDeletedItemToListIfSelected(this.ncLineItem, 'ncCauseCodes', 'causeCode', ['causeCode']);
            let selectedCauseCode: GCauseCodesExtended = this.ncLineItem.ncCauseCodes.find(x => x.causeCode == this.ncLineItem.causeCode);
            if (selectedCauseCode && isNullOrUndefined(selectedCauseCode.causeLongDesc)) {
                selectedCauseCode.causeLongDesc = this.ncData.allNcCauseCodes?.find(x => x.causeCode == this.ncLineItem.causeCode)?.causeLongDesc;
            }
            this.ncLineItemCauseCodesList = this.ncLineItem.ncCauseCodes;

            this.ncLineItem.ncPreDispCodes = [];
            if (this.ncData.ncPreDispCodes) {
                this.ncLineItem.ncPreDispCodes = lodash.cloneDeep(this.ncData.ncPreDispCodes);
                this.ncLineItem.ncPreDispCodes.sort((a, b) => (a.disCode > b.disCode) ? 1 : -1);
                this.ncLineItem.ncPreDispCodes.unshift({"disCode": ""});
            }

            this.addDeletedItemToListIfSelected(this.ncLineItem, 'ncPreDispCodes', 'disposition', ['disCode']);
            let selectedPreDispCode: GDispCodesExtended = this.ncLineItem.ncPreDispCodes.find(x => x.disCode == this.ncLineItem.disposition);
            if (selectedPreDispCode && isNullOrUndefined(selectedPreDispCode.disLongDesc)) {
                selectedPreDispCode.disLongDesc = this.ncData.allNcDispCodes?.find(x => x.disCode == this.ncLineItem.disposition)?.disLongDesc;
            }

            this.ncLineItem.ncDefectLocations = [];
            if (this.ncData.ncDefectLocation) {
                if (this.featureFlagService.isEnabled(FeatureFlagKeys.NC_DEFECT_LOCATION_CODE_DESC)) {
                    // TFS 2618951: keep the full record (code + description) so the UI can show
                    // "code - description".
                    this.ncLineItem.ncDefectLocations = lodash.cloneDeep(this.ncData.ncDefectLocation);
                    this.ncLineItem.ncDefectLocations.sort((a, b) => (a.defectLocation > b.defectLocation) ? 1 : -1);
                    this.ncLineItem.ncDefectLocations.unshift({"defectLocation": ""});
                } else {
                    // Original pre-fix behavior: flatten each record to name/id (code only).
                    let defectLocationData: any[] = [];
                    let obj: any = {};
                    for (let i = 0; i < this.ncData.ncDefectLocation.length; i++) {
                        obj.name = obj.id = this.ncData.ncDefectLocation[i].defectLocation;
                        defectLocationData.push(lodash.cloneDeep(obj));
                    }
                    this.ncLineItem.ncDefectLocations = lodash.cloneDeep(defectLocationData);
                    this.ncLineItem.ncDefectLocations.sort((a: any, b: any) => (a.name > b.name) ? 1 : -1);
                    obj.name = obj.id = "";
                    this.ncLineItem.ncDefectLocations.unshift(obj);
                }
            }

            this.addDeletedItemToListIfSelected(this.ncLineItem, 'ncDefectLocations', 'defectLocation',
                this.featureFlagService.isEnabled(FeatureFlagKeys.NC_DEFECT_LOCATION_CODE_DESC) ? ['defectLocation'] : ['name', 'id']);

            // Trigger OnPush change detection after populating dropdown data
            this.refreshDataSource.update(v => v + 1);
        }
    }

    enableDisableTaskPlanButton(): void {
        if (!objectIsEmpty(this.ncLineItem) && this.ncLineItem.detailTaskPlanReq == 'T') {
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
                this.taskPlanEnable.set(false);
                this.dataModified();
            }
        }
    }

    setElementState(element: TipQaUiElementId, readOnlyValue?: string, validateValue?: string, forceRequired?: string, editWoRevValue?: string) {
        // this.lookUpUIElementById.get(element).isReadOnly = (readOnlyValue == 'T' || this.getIsStatusViewOnly())? true : false;
        if (readOnlyValue == 'T' || (this.ncRecord && ((this.ncRecord.ncStatus == 'NEW' && !this.screenPermNew)
                || (this.ncRecord.ncStatus == 'WPD' && !this.screenPermWpd) || (this.ncRecord.ncStatus == 'SPR' && !this.screenPermSpr)
                || (this.getIsStatusViewOnly() && !(element == "canumber" && (this.ncRecord.ncStatus == 'WCA' || this.ncRecord.ncStatus == 'WD')))))
                || this.domain.readOnlyForSupplierRestrictedUser()) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
            if(this.lookUpUIElementById.get(element).attachmentSettings){
                this.lookUpUIElementById.get(element).attachmentSettings.isViewOnly = true;
            }
        } else {
            let canEditCaNumber = (element === "canumber" && this.userCanEdit()
                    && ((this.ncRecord.ncStatus == 'WCA' && this.screenPermWca) || (this.ncRecord.ncStatus == 'WD' && this.screenPermWd)));
            this.lookUpUIElementById.get(element).isReadOnly = !(this.canEditThisStatus() || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse()) || canEditCaNumber);
            if(this.lookUpUIElementById.get(element).attachmentSettings){
                this.lookUpUIElementById.get(element).attachmentSettings.isViewOnly = !(this.canEditThisStatus() || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse()) || canEditCaNumber);
            }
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
                this.lookUpUIElementById.delete(element)
                elmentToMove.isVisible = true;
                this.generalView.set(this.generalView().filter((el) => {
                    return el.id != element;
                }));
                this.subAssyView.set(this.subAssyView().filter((el) => {
                    return el.id != element;
                }));
                this.standardView.set(this.standardView().filter((el) => {
                    return el.id != element;
                }));
                this.childView.set(this.childView().filter((el) => {
                    return el.id != element;
                }));
                this.popupView.set(this.popupView().filter((el) => {
                    return el.id != element;
                }));
                this.NCDrawerView.set([...this.NCDrawerView(), elmentToMove]);
                this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
            }
        }
    }

    enableDisableFields(): void {
        if (this.lookUpUIElementById) {
            this.setElementState("defectQty", "F", "O", this.ncType.forceDefectQty);
            this.setElementState("defectLocation", this.ncType.lockDefLocFld, this.ncType.defLocValidate, this.ncType.forceDefectLoc);
            const subAssyAppliesOnDis = this.ncType.validateOnSubassyAppliesTo !== 'D';
            this.setElementState("dispPn", this.ncType.lockDispPnFld, subAssyAppliesOnDis ? this.ncType.dispPnValidate : 'D', "F");
            this.setElementState("dispPnSn", this.ncType.lockDispSnFld, subAssyAppliesOnDis ? this.ncType.dispSnValidate : 'D', "F");
            this.setElementState("referenceDesignator", "F", subAssyAppliesOnDis ? this.ncType.dispRefDesigValidate : 'D', this.ncType.requireRefDesig);
            this.setElementState("responsibleUser", this.isFromNcUIConfig() ? "T" : "F", this.ncType.validateResponsibleUser, this.ncType.validateResponsibleUser == "V" ? "T" : "F", "F");
            this.setElementState("ncDesc", "F", "O", (this.ncType.mustEnterNonconformDesc == "P") ? "T" : "F", this.ncType.editNcDescOnCreateTab);

            // user can't edit Qty if it's traceable, they need to use allocate/deallocate screen
            // however a line qty is ALWAYS required
            if (this.ncRecord) {
                this.isNcNonTraceable.set(this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F');
                let lineQtyReadOnly = (this.isNcNonTraceable() == false ? "T" : "F");
                this.setElementState("lineQty", lineQtyReadOnly, "O", "F");
                this.lookUpUIElementById.get("lineQty").isRequired = true;

                let validate = "O";
                validate = (this.ncType.activateDis == 'T'
                    || ((this.domain.ncType().activateTaskPlanningDis == "T" || this.ncLineItem.detailTaskPlanReq === 'T') && this.ncRecord.ncStatus == 'WPD')
                    || this.ncType.activateDispositionManager == 'T') ? "O" : "D";
                if (this.ncRecord.ncStatus == "WD") {
                    this.setElementState("detailTaskPlanReq", (this.ncPwAdmin.allowEditTaskPlanReq == 'F') ? "T" : "F", 'F', "D", "F");
                } else {
                    this.setElementState("detailTaskPlanReq", (this.ncPwAdmin.allowEditTaskPlanReq == 'F') ? "T" : "F", 'F', validate, "F");
                    if (this.ncType.activateDis == 'T' && (this.ncRecord.ncStatus == 'SPR' || this.ncRecord.ncStatus == 'WPD')) {
                        this.lookUpUIElementById.get("detailTaskPlanReq").isVisible = false;
                    } else  if (this.ncLineItem.detailTaskPlanReq === 'T' && this.isNCDescriptionTaskPlanTextRequired(this.ncLineItem.detailTaskPlanReq, this.ncLineItem.disposition, this.ncTypeTaskPlanTemplates)
                        && this.isVisibleDetailTaskPlanReq() && !(this.ncType.activatePre === 'T' && this.ncType.activateTaskPlanningDis === 'T')) {
                        this.ncLineItem.ncDesc = this.getNcDescText();
                        this.ncLineItem.isTextRevised = 'T';
                    } else if (this.ncLineItem.ncDesc && (this.ncLineItem.ncDesc.includes(this.lang().NC_DESCRIPTION_TASK_PLAN) || this.ncLineItem.ncDesc === this.lang().NC_DESCRIPTION_TASK_PLAN)) {
                        let formattedTaskPlanText = '<p>' + this.lang().NC_DESCRIPTION_TASK_PLAN + '</p>';
                        if (this.ncLineItem.ncDesc.includes(formattedTaskPlanText)) {
                            this.ncLineItem.ncDesc = this.ncLineItem.ncDesc.replace(formattedTaskPlanText, '');
                        } else {
                            this.ncLineItem.ncDesc = this.ncLineItem.ncDesc.replace(this.lang().NC_DESCRIPTION_TASK_PLAN, '');
                        }
                        this.ncLineItem.ncDesc = this.ncLineItem.ncDesc.replace('<p><br></p>', '');
                        this.ncLineItem.isTextRevised = 'T';
                    }
                }

                let readOnly = (this.ncPwAdmin.allowEditInvestigation == "1") ? "T" : "F";
                validate = (this.ncPwAdmin.allowEditInvestigation == "1" || this.ncPwAdmin.allowEditInvestigation == "2") ? "O" : "D";
                this.setElementState("ncInvestigation", readOnly, validate, (this.ncType.mustEnterInvestigation == "P") ? "T" : "F", this.ncType.editInvestOnCreateTab);
                this.investigationAttachSettings.isViewOnly = readOnly === 'T' || this.investigationAttachSettings.isViewOnly;
                if ((this.ncRecord.ncStatus != 'WCL') && (this.ncRecord.ncStatus != 'CLS') && (this.ncRecord.ncStatus != 'WA') && (this.ncRecord.ncStatus != 'VD')) {
                    let allowCaNumberEdit = (this.ncType.allowCaAssociation === 'T') ;
                    this.setElementState("canumber", allowCaNumberEdit ? 'F' : 'T', 'O', 'F');
                    this.lookUpUIElementById.get("canumber").showSearch = !this.lookUpUIElementById.get("canumber").isReadOnly;
                    this.lookUpUIElementById.get("canumber").showRemove = allowCaNumberEdit && this.domain.userHasEditAccess() && this.ncRecord && this.ncRecord.ncStatus
                                                                        && !this.ncData.recordAlreadyLocked && this.domain.relatedNcTypeAllowsEdit();
                }

                switch (this.ncRecord.ncStatus) {
                    case "NEW":
                        this.setElementState("causeCode", "F", "O", this.ncType.fillCcNew, this.ncType.editCauseOnCreateTab);
                        this.setElementState("defectCode", "F", "O", this.ncType.fillDefNew, this.ncType.editDefectOnCreateTab);
                        this.setElementState("disposition", "F", "O", this.ncType.fillDisNew, this.ncType.editDispOnCreateTab);
                        this.setElementState("processCode", "F", "O", this.ncType.fillPcNew, this.ncType.editProcessOnCreateTab);
                        this.setElementState("defectLocation", this.ncType.lockDefLocFld, "O", this.ncType.fillDefLocNew, this.ncType.editDefectLocOnCreateTab);
                        this.setElementState("detailTaskPlanReq", "F", this.ncType.activateDis === 'T' ? "D" : "O", "F", "F");
                        break;
                    case "SPR":
                        this.setElementState("causeCode", "F", "O", this.ncType.fillCcSpr, this.ncType.editCauseOnCreateTab);
                        this.setElementState("defectCode", "F", "O", this.ncType.fillDefSpr, this.ncType.editDefectOnCreateTab);
                        this.setElementState("disposition", "F", "O", this.ncType.fillDisSpr, this.ncType.editDispOnCreateTab);
                        this.setElementState("processCode", "F", "O", this.ncType.fillPcSpr, this.ncType.editProcessOnCreateTab);
                        this.setElementState("defectLocation", this.ncType.lockDefLocFld, "O", this.ncType.fillDefLocSpr, this.ncType.editDefectLocOnCreateTab);
                        break;
                    default:
                        this.setElementState("causeCode", "F", "O", this.ncType.fillCcWpd, this.ncType.editCauseOnCreateTab);
                        this.setElementState("defectCode", "F", "O", this.ncType.fillDefWpd, this.ncType.editDefectOnCreateTab);
                        this.setElementState("disposition", "F", "O", this.ncType.fillDisWpd, this.ncType.editDispOnCreateTab);
                        this.setElementState("processCode", "F", "O", this.ncType.fillPcWpd, this.ncType.editProcessOnCreateTab);
                        this.setElementState("defectLocation", this.ncType.lockDefLocFld, "O", this.ncType.fillDefLocWpd, this.ncType.editDefectLocOnCreateTab);
                        break;
                }
            }
        } else {
            setTimeout(() => this.enableDisableFields());
        }
        if (this.ncRecord) {
            if(this.domain.readOnlyForSupplierRestrictedUser()) {
                this.domain.setProcessEnabled(false);
            } else if (this.ncPwAdmin.allowProcPre == 'T' && this.ncRecord.ncStatus == 'WPD' && this.screenPermWpd) {
                this.domain.setProcessEnabled(true);
            } else if (this.ncPwAdmin.allowProcPre != 'T' && this.ncRecord.ncStatus == 'WPD') {
                this.domain.setProcessEnabled(false);
            }
        }
        // Trigger UI refresh for OnPush change detection after field state mutations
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
        this.ncType.forceDefectQty = this.lookUpUIElementById.get("defectQty").forceRequired ? "T" : "F";
        this.ncType.defLocValidate = this.lookUpUIElementById.get("defectLocation").validationType;
        this.ncType.lockDefLocFld = this.lookUpUIElementById.get("defectLocation").isLocked ? "T" : "F";
        this.ncType.forceDefectLoc = this.lookUpUIElementById.get("defectLocation").forceRequired ? "T" : "F";
        this.ncType.dispPnValidate = this.lookUpUIElementById.get("dispPn").validationType;
        this.ncType.lockDispPnFld = this.lookUpUIElementById.get("dispPn").isLocked ? "T" : "F";
        this.ncType.dispSnValidate = this.lookUpUIElementById.get("dispPnSn").validationType;
        this.ncType.lockDispSnFld = this.lookUpUIElementById.get("dispPnSn").isLocked ? "T" : "F";
        this.ncType.dispRefDesigValidate = this.lookUpUIElementById.get("referenceDesignator").validationType;
        this.ncType.forceReferenceDesig = this.lookUpUIElementById.get("referenceDesignator").forceRequired ? "T" : "F";
        this.ncType.validateResponsibleUser = this.lookUpUIElementById.get("responsibleUser").validationType;
        this.ncTypeSetupDomain.createNewDisable = true;
        this.ncTypeSetupDomain.deleteDisable = true;
        this.ncTypeSetupDomain.saveDataDisable = false;
        this.disableValidationIconForResponsibleUserInDrawer();
    }

    disableValidationIconForResponsibleUserInDrawer() {
        if (this.isFromNcUIConfig()) {
            let responsibleUserElement = this.NCDrawerView().filter(element => element.id == "responsibleUser");
            if (responsibleUserElement.length > 0) {
                this.lookUpUIElementById.get("responsibleUser").isValidationIconDisabled = true;
                this.ncType.validateResponsibleUser = "O";
                this.setElementState("responsibleUser", "T", this.ncType.validateResponsibleUser, this.ncType.validateResponsibleUser == "V" ? "T" : "F", "F");
            } else {
                this.lookUpUIElementById.get("responsibleUser").isValidationIconDisabled = false;
            }
        }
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
        this.validateNclinesData().then(() => {
            let savePromise = this.saveData();
            savePromise.then(() => {
                let params = {
                    "currentLetter":    this.ncLineItem.ncLetter,
                    "fromState":        this.tipSharedService.stateInfoService.getPreviousState(),
                    "recordIsViewOnly": this.getIsStatusViewOnly(),
                    "lineNumber":       1,
                    "currentNumber":    this.currentLetterScope.currentNumber
                };
                super.navigateToPage('nctaskplan', params);
            }).catch(() => {
            });
        });
    }

    getDefaultContacts(): void {
        if (this.ncRecord && this.ncRecord.ncSupplier) {
            let params = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     isNullOrEmpty(this.ncRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.ncDiscrepancyService.getSupplierDefaultContacts(params).subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show("VIEW_PERSON_APPR_GRP", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.doFocus();
                    });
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

    isAutomaticProcessToClose(): Promise<boolean> {
        if (this.ncRecord && this.ncType
            && this.ncRecord.ncStatus === 'NEW'
            && !this.isNullOrUndefined(this.ncType.autoCloseBelowExtendedCost)
            && !this.isNullOrUndefined(this.ncRecord.partExtendedCost)
            && (this.ncType.autoCloseBelowExtendedCost > this.ncRecord.partExtendedCost)
       ) {
            let msg = this.lang().THIS_NONCONFORMANCE_WILL_BE_AUTOMATICALLY_CLOSED;
            return this.tipSharedService.messageDialogBoxService
                .show(msg, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(res => res == this.enums.MESSAGE_DIALOG_BOX.YES);
        }
        return Promise.resolve(false);
    }

    process(): void {
        this.processClick.set(true);
        this.validateNclinesData(true).then(() => {
            this.saveData().then(() => {
                this.validateQty().then(() => {
                    this.isAutomaticProcessToClose().then(res => {
                        this.checkPopupDataCompleted().then(() => {
                            this.processToNextNcStatus(res);
                        })

                    });
                }, () => {
                });
            }).catch(() => {
            });
        }, () => {
        });
    }

    clickWarningYes(): void {
        if (this.focusId == "ncDesc") {
            this.userClickedOkayForNcDescWarning.push(this.currentLineIndex);
            this.lookUpUIElementById.get("ncDesc").drawRedBorder = false;
        } else if (this.focusId == "ncInvestigation") {
            this.userClickedOkayForNcInvestWarning.push(this.currentLineIndex);
            this.lookUpUIElementById.get("ncInvestigation").drawRedBorder = false;
        }
        this.focusId = '';
        let onProcess = this.onProcess();
        this.validateNclinesDataWithoutMemos(onProcess).then(() => {
            this.saveData().then(() => {
                //Process => Do not forget to process when there are M validations
                if (onProcess) {
                    this.validateQty().then(() => {
                        this.isAutomaticProcessToClose().then(res => {
                            this.processToNextNcStatus(res);
                        });
                    }, () => {
                    });
                }
            }).catch(() => {
            });
        }, () => {
        });
    }

    clickWarningNo(): void {
        if (this.focusId == "ncDesc") {
            let index = this.userClickedOkayForNcDescWarning.indexOf(this.currentLineIndex);
            if (index > -1) {
                this.userClickedOkayForNcDescWarning.splice(index, 1);
            }
        } else if (this.focusId == "ncInvestigation") {
            let index = this.userClickedOkayForNcInvestWarning.indexOf(this.currentLineIndex);
            if (index > -1) {
                this.userClickedOkayForNcInvestWarning.splice(index, 1);
            }
        }
        this.doFocus();
    }

    isRequired(element: TipQaUiElementId, value: any, message: string): boolean {
        if (this.lookUpUIElementById.get(element).isRequired && (((typeof value != 'string') && isNullOrEmpty(value)) || ((typeof value == 'string') && isNullOrEmpty(stripTagsAndWhitespaceFromHTML(value))))) {
            this.lookUpUIElementById.get(element).drawRedBorder = true;
            let warningMessage = message + ": " + this.ncLineItem.ncLetter;
            this.focusId = element.toString();
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus();
            });
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById.get(element).drawRedBorder = false;
            return false;
        }
    }

    isRequiredQty(element: TipQaUiElementId, value: any, message: string): boolean {
        if (this.lookUpUIElementById.get(element).isRequired && (isNullOrEmpty(value) || value <= 0)) {
            this.lookUpUIElementById.get(element).drawRedBorder = true;
            let warningMessage = message + ": " + this.ncLineItem.ncLetter;
            this.focusId = element.toString();
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus();
            });
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById.get(element).drawRedBorder = false;
            return false;
        }
    }

    checkViewUpdate(): void {
        this.updateViews();
    }

    // Need memos loaded so we can do validation correctly
    preloadAllMemos(): Promise<any[]> {
        var promiseList = [];
        for (let i = 0; i < this.ncData.nclines.length;i++) {
            let promise = this.loadMemosForLine(i);
            promiseList.push(promise);
        }
        return Promise.all(promiseList);
    }

    validateNclinesData(onProcess?: boolean): Promise<string> {
        this.origIdx = this.currentLetterScope.currentNumber;
        let promise1 = this.preloadAllMemos();
        let promise2 = this.loadCustomElementsDataForValidation(this.ncData.nclines);
        return new Promise((resolve, reject) => {
            Promise.all([promise1, promise2]).then(() => {
                this.validateNclinesRequired(0, onProcess).then(() => {
                    resolve("");
                }).catch(msg => {
                    reject(msg);
                });;
            }, () => {
                reject("nclines not valid");
            });
        });
    }

    validateNclinesDataWithoutMemos(onProcess: boolean): Promise<string> {
        this.origIdx = this.currentLetterScope.currentNumber;
        return this.validateNclinesRequired(0, onProcess);
    }

    validateNclinesRequired(index: number, onProcess: boolean): Promise<string> {
        this.validData = true;
        this.focusId = "";
        if (index < this.ncData.nclines.length) {
            this.currentLetterScope.currentNumber = index;
            this.ncLineItem = this.getNCLineDiscrepancy(index);

            if (this.isRequired("causeCode", this.ncLineItem.causeCode, this.lang().CAUSE_CODE_REQUIRED)) {
                this.checkModifyNcline();
                return Promise.reject("nclines validation failed");
            }
            if (this.isRequired("defectCode", this.ncLineItem.defectCode, this.lang().DEFECT_CODE_REQUIRED)) {
                this.checkModifyNcline();
                return Promise.reject("nclines validation failed");
            }
            if (this.isRequired("disposition", this.ncLineItem.disposition, this.lang().PREDISPOSITION_REQUIRED)) {
                this.checkModifyNcline();
                return Promise.reject("nclines validation failed");
            }
            if (this.isRequired("processCode", this.ncLineItem.processCode, this.lang().PROCESS_CODE_REQUIRED)) {
                this.checkModifyNcline();
                return Promise.reject("nclines validation failed");
            }
            if (this.isRequired("defectLocation", this.ncLineItem.defectLocation, this.lang().DEFECT_LOC_REQUIRED)) {
                this.checkModifyNcline();
                return Promise.reject("nclines validation failed");
            }
            if (this.isRequired("dispPn", this.ncLineItem.dispPn, this.lang().NC_PART_NUMBER_REQUIRED)) {
                this.checkModifyNcline();
                return Promise.reject("nclines validation failed");
            }
            if (this.isRequired("referenceDesignator", this.ncLineItem.referenceDesignator, this.lang().REFERENCE_DESIGNATOR_REQUIRED)) {
                this.checkModifyNcline();
                return Promise.reject("nclines validation failed");
            }
            if ( this.isRequired( "responsibleUser", this.ncLineItem.responsibleUser, this.lang().RESPONSIBLE_USER_REQUIRED ) ) {
                this.checkModifyNcline();
                return Promise.reject( "nclines validation failed" );
            }
            if (this.isRequiredQty("lineQty", this.ncLineItem.lineQty, this.lang().QUANTITY_REQUIRED)) {
                this.checkModifyNcline();
                return Promise.reject("nclines validation failed");
            }
            if (this.isRequiredQty("defectQty", this.ncLineItem.defectQty, this.lang().DEFECT_QTY_REQUIRED)) {
                this.checkModifyNcline();
                return Promise.reject("nclines validation failed");
            }

            if(!this.validateNCLineCauseCode(this.ncLineItem.causeCode, this.ncLineItemCauseCodesList)) {
                let warningMessage = this.lang().PLEASE_ENTER_A_VALID_CAUSE_CODE_FOR_LINE + " " + this.ncLineItem.ncLetter;
                this.focusId = "causeCode";
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus();
                });
                this.checkModifyNcline();
                this.checkViewUpdate();
                return Promise.reject("nclines validation failed");
            }

            if (this.lookUpUIElementById.get("defectQty").isRequired && this.ncLineItem.defectQty < this.ncLineItem.lineQty) {
                this.lookUpUIElementById.get("defectQty").drawRedBorder = true;
                let warningMessage = this.lang().DEFECT_QTY_MUST_BE_MORE_EQUAL_TO_LINE + ": " + this.ncLineItem.ncLetter;
                this.focusId = "defectQty";
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus();
                });
                this.checkModifyNcline();
                this.checkViewUpdate();
                return Promise.reject("nclines validation failed");
            }

            if (this.isRequired("ncDesc", this.ncLineItem.ncDesc, this.lang().NC_DISC_DESC_NOT_ENTERED)) {
                return Promise.reject("nclines validation failed");
            } else if (this.ncType.mustEnterNonconformDesc == "M" && isNullOrEmpty(stripTagsAndWhitespaceFromHTML(this.ncLineItem.ncDesc))) {
                if (!this.userClickedOkayForNcDescWarning.includes(index)) {
                    this.lookUpUIElementById.get("ncDesc").drawRedBorder = true;
                    this.warningMessage = this.getVariMessage("NC_DESC_NOT_ENTERED").replace("%1%", this.ncLineItem.ncLetter);
                    this.currentLineIndex = index;
                    this.focusId = "ncDesc";
                    this.onProcess.set(onProcess);
                    this.showWarningMessageYesNo();
                    this.checkModifyNcline();
                    this.checkViewUpdate();
                    return Promise.reject("nclines validation failed");
                }
            }

            if (this.lookUpUIElementById.get("ncInvestigation").isVisible) {
                if (this.isRequired("ncInvestigation", this.ncLineItem.ncInvestigation, this.lang().NC_INVEST_REQUIRED)) {
                    return Promise.reject("nclines validation failed");
                } else if (this.ncType.mustEnterInvestigation == "M" && isNullOrEmpty(stripTagsAndWhitespaceFromHTML(this.ncLineItem.ncInvestigation))) {
                    if (!this.userClickedOkayForNcInvestWarning.includes(index)) {
                        this.lookUpUIElementById.get("ncInvestigation").drawRedBorder = true;
                        this.warningMessage = this.getVariMessage("NC_INVEST_NOT_ENTERED ").replace("%1%", this.ncLineItem.ncLetter);
                        this.currentLineIndex = index;
                        this.focusId = "ncInvestigation";
                        this.onProcess.set(onProcess);
                        this.showWarningMessageYesNo();
                        this.checkModifyNcline();
                        this.checkViewUpdate();
                        return Promise.reject("nclines validation failed");
                    }
                }
            }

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
            if (!this.validData) {
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.ncLine);
                this.checkModifyNcline();
                this.checkViewUpdate();
                return Promise.reject("Custom elements validation failed");
            }
            /* Custom Element validation ends */

            if (this.ncLineItem.canumber && this.lookUpUIElementById.get("canumber").isVisible && !this.lookUpUIElementById.get("canumber").isReadOnly) {
                let params: CorrectiveActionVerifyRequestDTO = {
                    "caNumber":     this.ncLineItem.canumber,
                    "businessUnit": this.userData.businessUnit
                };
                if (this.ncType.useTypeToCaTypeRel === 'T') {
                    params.ncTypeToLimitTo = this.ncType.typeCode;
                }
                return firstValueFrom(this.ncDiscrepancyService.verifyCorrectiveAction(params)).then(data => {
                    if (!data.found) {
                        this.lookUpUIElementById.get("canumber").drawRedBorder = true;
                        let warningMessage = this.lang().CA_NUMBER_NOT_FOUND + ": " + this.ncLineItem.ncLetter;
                        this.focusId = "canumber";
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.doFocus();
                        });
                        this.checkModifyNcline();
                        this.checkViewUpdate();
                        return Promise.reject("nclines validation failed");
                    } else if (this.ncType.useTypeToCaTypeRel === 'T' && !data.inNcTypeToCaTypeRelation) {
                        this.lookUpUIElementById.get("canumber").drawRedBorder = true;
                        let warningMessage = this.lang().CA_TYPE_FOR_CA_NUMBER_NOT_IN_REL + ": " + this.ncLineItem.ncLetter;
                        this.focusId = "canumber";
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.doFocus();
                        });
                        this.checkModifyNcline();
                        this.checkViewUpdate();
                        return Promise.reject("nclines validation failed");
                    } else {
                        return this.validateNclinesRequired(index + 1, onProcess);
                    }
                });
            } else {
                return this.validateNclinesRequired(index + 1, onProcess);
            }
        } else {
            this.currentLetterScope.currentNumber = this.origIdx;
            this.setNcLIneItem(this.getNCLineDiscrepancy(this.currentLetterScope.currentNumber));
            this.loadCustomElementsData(this.ncLineItem.ncLetter);
            this.checkModifyNcline();
            this.updateViews();
            return Promise.resolve("");
        }
    }

    validateBOM(): Promise<string> {
        return new Promise((resolve, reject) => {
            if ((this.ncRecord.workOrder || this.ncRecord.ncPn) && this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.useRefdesigCompFromBom === 'T' && (this.ncLineItem.dispPn || this.ncLineItem.referenceDesignator)) {
                let params = {
                    "workOrder":           this.ncRecord.workOrder,
                    "partNumber":          this.ncRecord.ncPn,
                    "partRev":             this.ncRecord.ncPnRev,
                    "compPartNumber":      this.ncLineItem.dispPn,
                    "referenceDesignator": this.ncLineItem.referenceDesignator,
                    "businessUnit":        this.ncRecord.businessUnit
                };
                this.tipSharedService.angularDataService.getTraceableBOMDrilldown(params).pipe(map(response => response.body)).subscribe(result => {
                    let data = result;
                    if (data.message) {
                        this.focusId = null;
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.doFocus();
                        });
                        reject('component part number/reference designator validation failed');
                    } else if ((params.compPartNumber || params.referenceDesignator) && data.snBOMLowerList.length == 0) {
                        let message = this.lang().COMPONENT_PART_NUMBER_REFERENCE_DESIGNATOR_SELECTED_DOES_NOT_APPEAR_IN_THE_LOWER_BOM_HIERARCHY;
                        if (params.compPartNumber && !params.referenceDesignator) {
                            message = message.replace('%1%', params.compPartNumber);
                        } else if (params.referenceDesignator && !params.compPartNumber) {
                            message = message.replace('%1%', params.referenceDesignator);
                        } else {
                            message = message.replace('%1%', params.compPartNumber + ' / ' + params.referenceDesignator);
                        }
                        this.focusId = null;
                        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        reject('component part number/reference designator validation failed');
                    } else {
                        if (data.snBOMLowerList.length > 1) {
                            this.openLlBomModal(data.snBOMLowerList).then((rowsData) => {
                                if (!listNullOrEmpty(rowsData)) {
                                    this.ncLineItem.dispPn = rowsData[0].llPartNumber;
                                    this.ncLineItem.referenceDesignator = rowsData[0].llRefDesignator;
                                    resolve("");
                                }
                            });
                        } else {
                            this.ncLineItem.dispPn = data.snBOMLowerList[0].llPartNumber;
                            this.ncLineItem.referenceDesignator = data.snBOMLowerList[0].llRefDesignator;
                            resolve("");
                        }
                    }
                });
            } else {
                resolve("");
            }
        });
    }

    validateQty(): Promise<string> {
        let nclinesQtyTotal = 0;
        return new Promise((resolve, reject) => {
            if (this.ncRecord.ncSerials != 'T') {
                //Do this for lot controlled and non serialized
                for (let i = 0; i < this.ncData.nclines.length;i++) {
                    nclinesQtyTotal = nclinesQtyTotal + this.ncData.nclines[i].lineQty;
                }
                //TWJ-8783 issue: NC qty with more than two decimal points are not processing
                //NP: changed the way quantities were being compared
                //reference taken from https://randomascii.wordpress.com/2012/02/25/comparing-floating-point-numbers-2012-edition/
                //similar code change in ncClosure.controller.js

                //TWJ-9488 removed changes made for TWJ-8783 and updated the original code to use parseFloat.
                //The commented out EPSILON line was part of the original code as well.
                // nclinesQtyTotal = Math.round((nclinesQtyTotal + Number.EPSILON) * 100) / 100;
                if ( parseFloat(nclinesQtyTotal.toFixed(6)) < parseFloat(this.ncRecord.ncQtyNc.toFixed(6)) ) {
                    this.tipSharedService.messageDialogBoxService.show("QTY_DO_NOT_MATCH", this.enums.MESSAGE_DIALOG_BOX.OK);
                    reject("qty not valid");
                } else {
                    resolve("");
                }
            } else if (this.ncRecord.ncSerials == 'T') {
                //Do this for serialized
                let params = {
                    "ncsn":         this.ncRecord.ncsn,
                    "businessUnit": this.userData.businessUnit
                };
                this.ncDiscrepancyService.validateSerialAllotment(params)
                    .subscribe(data =>{
                        if (data.message) {
                            let message = this.lang().SERIAL_NUMBER_AVAILABLE_AND_NOT_ALLOCATED;
                            message = message.replace("%1%", data.avaliableSerialNums);
                            message = message.replace("%2%", data.unassignedSerialNums);
                            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            reject("serial allotment not valid");
                        } else {
                            resolve("");
                        }
                    });
            } else {
                resolve("");
            }
        });
    }

    saveData (cleanup: boolean = false, doValidateBOM: boolean = true, notUpdateViews: boolean = false, shouldCheckAutoDisplay?: boolean): Promise<void> {
        let resolveFunc;
        let finalPromise = new Promise<void>(resolve => resolveFunc = resolve);
        if (this.ncRecord.ncsn > 0) {
            let promise1;
            if (!cleanup && doValidateBOM) {
                promise1 = this.validateBOM();
            } else {
                promise1 = Promise.resolve();
            }
            let promise3;
            let overWriteTaskPlan = false;
            this.showOverWriteTaskPlan.set(false);
            this.isSameDispositionCodeTaskPlanTemplates().then(() => {
                promise3 = new Promise<void>((resolve, reject) => {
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
                let promise2 = (!cleanup) ? this.saveConfigFromNcDiscrepancy() : Promise.resolve();
                return Promise.all([promise1, promise2, promise3]).then(() => {
                    let ncLineList = lodash.cloneDeep(this.ncData.nclines);
                    for (let i = 0; i < ncLineList.length; i++) {
                        ncLineList[i].ndate = dateToFrmtDateDetailed(ncLineList[i].ndate);
                        if (ncLineList[i].ncDesc) {
                            ncLineList[i].ncDesc = ncLineList[i].ncDesc.replace(new RegExp("&lt;blank&gt;", 'g'), "<blank>");
                        }
                        if (this.domain.isNcUpdating() && this.ncLineItem.ncLetter == ncLineList[i].ncLetter) {
                            ncLineList[i].isLetterUpdating = "T";
                        }
                    }
                    let params: NclineListDTO = {
                        "ncLineList":        ncLineList,
                        "ncsn":              this.ncRecord.ncsn,
                        "businessUnit":      this.userData.businessUnit,
                        "loginId":           this.userData.loginId,
                        "overWriteTaskPlan": overWriteTaskPlan
                    };
                    let currentLine = lodash.cloneDeep(this.ncLineItem);
                    if (cleanup) {
                        super.saveAndCleanup(params, cleanup);
                    } else {
                        this.updateMemosTextForLetter();
                        return firstValueFrom(this.ncDiscrepancyService.saveNcDiscrepancy(params))
                            .then(data => {
                                let message = data.message;
                                if (message) {
                                    if (message.indexOf("exception") >= 0) {
                                        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    } else if (message == "FORCE_TO_CREATE_CHILD_NC") {
                                        this.forceNavigate.set(true);
                                        this.processChildNc();
                                    } else {
                                        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    }
                                    resolveFunc();
                                } else {
                                    this.updateDmWhereUsedListForNcDiscrepancy();
                                    if (data.ncLineC) {
                                        this.ncData.nclinesCaCo = data.ncLineC;
                                    }
                                    let docRevision = this.getDocRevision(this.ncLineItem, data.ncLineList);

                                    return this.saveCustomElementsData(this.ncLineItem.ncLetter, null, null, docRevision).then(() => {
                                        this.ncData.nclines = data.ncLineList;
                                        this.ncDataCopy = lodash.cloneDeep(this.ncData);

                                        // Properly await setNcLIneItem to ensure getChildNc completes before proceeding
                                        return this.setNcLIneItem(this.getNCLineDiscrepancy(this.currentLetterScope.currentNumber)).then(() => {
                                            this.resetMemoTextFlags();
                                            this.domain.lineItemUpdated.set(true);
                                            super.ncDataWasSaved();
                                            this.checkModifyNcline();
                                            this.caChanged.forEach(index => {
                                                if (index < this.ncData.nclines.length) {
                                                    let line = this.ncData.nclines[index];
                                                    let oldCaNumber = this.oldCaValues.get(index) || null;
                                                    let newCaNumber = line.canumber || null;
                                                    if (oldCaNumber != newCaNumber) {
                                                        let params2: CaLinkedDocumentInsertRequestDTO = {
                                                            "oldCaNumber":  oldCaNumber,
                                                            "oldCaSn":      null,
                                                            "caNumber":     newCaNumber,
                                                            "caSn":         null,
                                                            "modLinkFrom":  'NC',
                                                            "modLinkSn":    this.ncRecord.ncsn,
                                                            "modLinkNum":   this.ncRecord.ncnumber,
                                                            "isMaster":     'F',
                                                            "businessUnit": this.userData.businessUnit,
                                                            "loginId":      this.userData.loginId
                                                        };
                                                        this.ncDiscrepancyService.insertCaLinkedDocument(params2);
                                                    }
                                                }
                                            });
                                            this.caChanged.clear();
                                            this.oldCaValues.clear();
                                            for (let i = 0; i < this.ncData.nclines.length; i++) {
                                                this.oldCaValues.set(i, this.ncData.nclines[i].canumber);
                                            }
                                            this.dataLoading.set(true);
                                            this.textLoadedSet.clear();
                                            this.investTextLoadedSet.clear();
                                            if (!notUpdateViews) {
                                                this.updateViews();
                                            }
                                            setTimeout(() => {
                                                this.dataLoading.set(false);
                                            }, 250);
                                            if (!this.processClick()) {
                                                this.checkFromState();
                                            }
                                            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyPrePop == 'T' && this.ncType.typePrePopup == 84) : false;
                                            if ((this.addedNewLine || this.domain.firstLetterAdded()) && isAutoDisplayPopup84) {
                                                this.openPopup84(false, this.ncRecord, (this.ncType.frcCmpltPrePop === 'T') ? true : false, this.ncLineItem.ncLetter);
                                                this.domain.firstLetterAdded.set(false);
                                            }
                                            this.addedNewLine = false;
                                            if (currentLine && !isNullOrEmpty(currentLine.disposition) && this.checkForTaskPlan()) {
                                                return this.checkAddTaskTemplate().then(() => resolveFunc());
                                            }
                                            if (shouldCheckAutoDisplay) {
                                                this.checkAutoDisplayPopup();
                                            }
                                            resolveFunc();
                                        });
                                    });
                                }
                            });
                        }
                    }).catch(() => {
                        resolveFunc();
                    });
            });
        } else {
            resolveFunc();
        }
        return finalPromise;
    }

    processChildNc(): void {
        hideModal("#allocateDeallocate");
        this.domain.previousStateToReturn = this.domain.stateToReturn;
        if (!isNullOrEmptyString(this.ncType.childDocType)) {
            let params: NcTypeRequestDTO = {
                "typeCode":     this.ncType.childDocType,
                "businessUnit": this.userData.businessUnit,
                "typeRev":      0
            };
            this.ncDiscrepancyService.nonconformanceGetNcType(params)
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
    }

    getLlBomGridConfig(): TipGridConfig<SnBomLower> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.llBomListGridContainer);
        gridConfig.columns = this.ncDiscrepancyService.getLlBomGridColumns(this.lang());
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
                this.selectLlBom();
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
        return new Promise((resolve, reject) => {
            this.selectLlBom = () => {
                hideModal('#LlBomList');
                resolve(this.llBomListGrid().getGridInstance().getSelectedRowKeys());
            };
            this.llBomModalOkEnabled.set(false);
            if (!this.llBomListGridConfig()) {
                this.llBomListGridConfig.set(this.getLlBomGridConfig());
            }
            this.llBomListGridData.set(lodash.cloneDeep(llBoms));
            showModal('#LlBomList');
        });
    }

    openNcTypeModal(): void {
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
        $log.info('Submit NC type');
        let pass = true;

        if (!listNullOrEmpty(selectedRows)) {
            let ncType: NcTypeExtDTO = selectedRows[0];
            this.domain.setSelectedListRow(null);
            this.domain.clear();

            // WR-II-35481-0174.04, WR-II-35481-0174.05
            if (this.domain.isShopFloorNc()) {
                if (ncType.forceSerialUse == 'T' && ncType.invokeTraceControl != 'N' && this.domain.sfeWorkOrder.traceBySerialNumber == 'T' && this.domain.sfeWorkOrder.woSerialCount == 0) {
                    pass = false;
                    this.tipSharedService.messageDialogBoxService.show(this.lang().NC_REQUIRES_SERIAL_NUMBERS, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
            if (pass) {
                this.initiateChildNcCreation(ncType);
            }
        }
    }

    checkFromState(): void {
        if (this.siState == "/app/sourceinspection/sourcenccriteriaselect") {
            this.navigate(['/app/sourceinspection/sourceresults'], {});
        }
    }

    processToNextNcStatus(isAutoClose: boolean): void {
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };
        this.ncDiscrepancyService.getNextStatusAssignTo(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (!isNullOrEmptyString(data.approvalGroup)) {
                    this.nextStatusAssignee = data.approvalGroup;
                    if (this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase()) {
                        this.ncRecord.ncWhoResp = this.nextStatusAssignee;
                        this.processToNextStatus(isAutoClose);
                    } else {
                        let params: ApprovalGroupRequestDTO = {
                            "businessUnit":  this.userData.businessUnit,
                            "approvalGroup": this.nextStatusAssignee
                        };
                        this.ncDiscrepancyService.getApprovalData(params)
                            .subscribe(result => {
                                if (result.message) {
                                    this.tipSharedService.messageDialogBoxService.show(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.loginIdGridData.set(result.loginIdList);
                                    if (!listNullOrEmpty(this.loginIdGridData())) {
                                        this.loginIdGridConfig.set(this.getLoginIdGridConfig());
                                        showModal('#loginIdModal');
                                    } else {
                                        this.ncRecord.ncWhoResp = result.approvalGroup;
                                        this.processToNextStatus(isAutoClose);
                                    }
                                }
                            });
                    }
                } else {
                    this.processToNextStatus(isAutoClose);
                }
            }
        });
    }

    loginIdModalClickOk(): void {
        this.ncRecord.ncWhoResp = this.assignToTemp;
        hideModal('#loginIdModal');
        this.processToNextStatus();
    }

    loginIdModalClickCancel(): void {
        this.assignToTemp = null;
        hideModal('#loginIdModal');
    }

    processToNextStatus(isAutoClose: boolean = false): void {
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "loginId":                    this.userData.loginId,
            "ncWhoResp":                  this.ncRecord.ncWhoResp,
            "userAcceptedAllWarnings":    this.acceptedWarning(),
            "autoClose":                  isAutoClose,
            "alreadyCheckedPopupData":    this.ncType.typePrePopup != TIP_POPUP_IDS.NC_5_WHY_POPUP
        };
        this.ncDiscrepancyService.processToNextNcStatus(params)
            .subscribe(data =>{
                if (data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    if (data.message && data.message.includes(this.lang().A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.message && data.message == "RESPONSIBLE_USER_REQUIRED") {
                        this.warningMessage = this.lang().RESPONSIBLE_USER_REQUIRED;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                                $("#responsibleUser").trigger("focus");
                            }
                        });
                    } else if (data.message && data.message == "SUBASSY_COMPONENT_PART_NUMBER_INVALID") {
                        this.warningMessage = this.lang().SUBASSY_COMPONENT_PART_NUMBER_INVALID;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                                $("#dispPn").trigger("focus");
                            }
                        });
                    } else if (data.messageType == "WARNING") {
                        this.splittedWarningMsgs = data.message.split("%split%");
                        this.showNextSplittedWarningMessage();
                    }  else {
                        let warningMessage = this.lang()[data.message];
                        if (!warningMessage) {
                            warningMessage = this.lang().COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                        }
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.tipSharedService.messageDialogBoxService.show(this.lang().IP_MOD_LINK_CAN_NOT_BE_COMPLETED, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    if (data.isCreateApprovalGroup) {
                        this.isCreateApprovalGroup.set(data.isCreateApprovalGroup);
                        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.ncRecord.ncSupplier, this.ncRecord.siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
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
                        this.ncDiscrepancyService.getNcRecord(reqParams)
                            .subscribe(ncData => {
                                if (ncData.message) {
                                    this.tipSharedService.messageDialogBoxService.show(ncData.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.domain.setNcData(ncData);
                                    this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                                    this.ncRecord = ncData.ncRecord;
                                    this.updateWithNcRecord(this.ncRecord);
                                    this.domain.setHighestLetter(this.currentLetterScope.letterHighest);
                                    this.tipSharedService.appDomain.dispatchEvent("UPDATE_STEP_NC_STATUS");
                                    if (this.ncRecord.ncStatus == 'SPR' || this.ncRecord.ncStatus == 'WPD') {
                                        this.clearSelectedLetterAndLine();
                                        let isAutoDisplayPopup75 = this.ncType ? (this.ncType.frcDsplyPrePop == 'T' && this.ncRecord.ncStatus == 'WPD' && this.ncType.typePrePopup == 75) : false;
                                        super.navigateToPage('ncdiscrepancy', { "autoDisplayPopup75": isAutoDisplayPopup75 }, true);
                                    } else {
                                        this.changeState();
                                    }
                                    if (this.userData.restrictSupplier) {
                                        this.getDefaultContacts();
                                    }
                                }
                            });
                    }
                }
            });
    }

    changeState(): void {
        this.clearSelectedLetterAndLine();
        if (this.ncRecord.ncStatus == 'WCA') {
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyCaPop == 'T' && this.ncType.typeCaPopup == 84) : false;
            super.navigateToPage( 'nccausecorrectiveaction' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
        } else if (this.ncRecord.ncStatus == 'WD' && this.ncPwAdmin.allowViewWdPriorToWcl == 'F') {
            super.navigateToPage('ncidentification');
        } else if (this.ncRecord.ncStatus == 'WD') {
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyDisPop == 'T' && this.ncType.typeDisPopup == 84) : false;
            super.navigateToPage( 'ncdisposition' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
        } else if (this.ncRecord.ncStatus == 'WA') {
            super.navigateToPage('ncapprovals', {}, true);
        } else if (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS') {
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyClsPop == 'T'  && this.ncType.typeClsPopup == 84 && this.ncRecord.ncStatus == 'WCL') : false;
            super.navigateToPage( 'ncclosure' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
        }
    }

    setActiveRecord(index: number): void {
        this.currentLetterScope.currentNumber = index;
        this.userClickedOkayForNcDescWarning = [];
        this.userClickedOkayForNcInvestWarning = [];

        // No need to hit the server if we can't edit the data
        if (this.isStatusViewOnly()) {
            this.setNcLIneItem(this.getNCLineDiscrepancy(index));
            this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
            this.domain.currentSelectedLine = -1;
            this.loadCustomElementsData(this.ncLineItem.ncLetter);
            this.checkModifyNcline();
            this.getAllocatedBasedOnLetter();
        } else {
            this.saveData(null, true, true).then(() => {
                this.setNcLIneItem(this.getNCLineDiscrepancy(index));
                this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
                this.domain.currentSelectedLine = -1;
                this.loadCustomElementsData(this.ncLineItem.ncLetter);
                this.checkModifyNcline();
                this.getAllocatedBasedOnLetter();
            }).catch(() => {
            });
        }
    }

    setNcLIneItem(ncLineItem: NcLineItem): Promise<void> {
        this.ncLineItem = ncLineItem;
        return this.getChildNc();
    }

    clickPrevious(): void {
        if (this.currentLetterScope.currentNumber <= 0) {
            return;
        }
        let index = this.currentLetterScope.currentNumber - 1;
        this.setActiveRecord(index);
    }

    clickNext(): void {
        if (this.currentLetterScope.currentNumber < 0 || this.currentLetterScope.currentNumber >= 701 || this.currentLetterScope.currentNumber >= this.getNumberFromLetter(this.currentLetterScope.letterHighest)) {
            return;
        }
        let index = this.currentLetterScope.currentNumber + 1;
        this.setActiveRecord(index);
    }

    clickFirst(): void {
        if (this.currentLetterScope.currentNumber <= 0) {
            return;
        }
        this.setActiveRecord(0);
    }

    clickLast(): void {
        if (this.currentLetterScope.currentNumber < 0 || this.currentLetterScope.currentNumber == 701 || this.currentLetterScope.currentNumber == this.getNumberFromLetter(this.currentLetterScope.letterHighest)) {
            return;
        }
        let index = this.getNumberFromLetter(this.currentLetterScope.letterHighest);
        this.setActiveRecord(index);
    }

    clickAdd(): void {
        if (this.currentLetterScope.letterHighest === 'ZZ') {
            this.tipSharedService.messageDialogBoxService.show("MAX_NC_LINES", this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.addedNewLine = false;
        this.saveData().then(() => {
            this.addLine();
        }).catch(() => {
        });
    }

    canDeleteLetter(): boolean {
        return this.canEditThisStatus() && this.currentLetterScope.currentNumber > -1 && !this.domain.readOnlyForSupplierRestrictedUser();
    }

    handleDefaultDiscrepancyDesc(discrepancyDesc: string): void {
        let params: StandardDispositionListRequestDTO = {
            "shortDesc":    discrepancyDesc,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
         this.ncDiscrepancyService.getStandardDispositionList(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let dispositionDataListGridData = data.dispositionRecordList;
                    this.getStandardDispoMemoText(dispositionDataListGridData[0])
                        .then(() => {
                            this.actuallyAppendStandardDispo('R').then(()=>{
                                if (this.autoAssignSerial()) {
                                    this.closeAllocateDeallocate();
                                }
                            });
                        });
                }
            });
    }

    addLine(): void {
        this.currentLetterScope.currentNumber = this.currentLetterScope.currentNumber != -1 ? this.getNumberFromLetter(this.currentLetterScope.letterHighest) + 1 : 0;
        let lineQty = this.getLineQtyBasedOnTraceability();
        this.ncLineItem =
            {
                "ncsn":                       this.ncRecord.ncsn,
                "ncLetter":                   this.getLetterFromNumber(this.currentLetterScope.currentNumber),
                "lineQty":                    lineQty,
                "causeCode":                  '',
                "disposition":                '',
                "defectCode":                 '',
                "nclineMtsn":                 0,
                "loginid":                    null,
                "ndate":                      null,
                "canumber":                   '',
                "ncLetterOrd":                0,
                "popupComplete":              'F',
                "defectQty":                  lineQty,
                "attachmentGrp":              0,
                "businessUnit":               this.userData.businessUnit,
                "defectLocation":             '',
                "complainCode":               '',
                "revision":                   1,
                "isTextRevised":              'F',
                "dispPn":                     '',
                "dispPnSn":                   '',
                "childDocNcsn":               0,
                "processCode":                '',
                "isPopupRevised":             'F',
                "isAttachmentRevised":        'F',
                "detailTaskPlanReq":          'F',
                "isLetterDeleted":            'F',
                "referenceDesignator":        null,
                "investigationMtsn":          0,
                "attachmentGrpInvestigation": 0,
                "isInvestTextRevised":        'F',
                "isInvestAttachmentRevised":  'F',
                "modLinkFrom":                null,
                "modLinkSn":                  0,
                "causeCodeDescription":       '',
                "defectCodeDescription":      '',
                "preDispCodeDescription":     '',
                "processCodeDescription":     '',
                "ncDesc":                     '',
                "ncInvestigation":            '',
                "responsibleUser":            null};
        if (this.ncType.autofillNcdescWithSummary == 'T' && this.ncLineItem.ncLetter == 'A') {
            this.ncLineItem.ncDesc = lodash.cloneDeep(this.ncRecord.ncSummary);
            this.ncLineItem.isTextRevised = 'T';
            this.ncLineItem.addLineAuto = true;
        }
        if (this.ncType.autofillNcdescWithSummary == 'T' && this.ncLineItem.defectCode != '') {
            this.getDefectCodeDesc();
        }

        if (this.shouldLoadDefaultDiscrepancyText()) {
            this.handleDefaultDiscrepancyDesc(this.ncType.discrepancyDesc);
        }
        this.addedNewLine = true;
        if (this.ncType.forceCcPre) {
            this.ncLineItem.causeCode = this.ncType.forceCcPre;
        }
        if (this.ncType.forceDisPre) {
            this.ncLineItem.disposition = this.ncType.forceDisPre;
        }
        if (this.ncType.forceProcessPre) {
            this.ncLineItem.processCode = this.ncType.forceProcessPre;
        }
        this.causeCommentsModel.set("");
        this.caCommentsModel.set("");
        this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
        this.domain.currentSelectedLine = -1;
        this.ncData.nclines.push(this.ncLineItem);
        this.currentLetterScope.letterHighest = this.ncLineItem.ncLetter;
        this.customElementData = {};
        this.loadCustomElementsData(this.ncLineItem.ncLetter);
        this.checkModifyNcline();
        this.getAllocatedBasedOnLetter();
        this.updateViews();
        this.creatingNC.set(false);
        this.domain.isNcUpdating.set(true);
        if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
            super.lockNc(this.ncRecord.ncsn);
        }
    }

    shouldLoadDefaultDiscrepancyText(): boolean {
        return this.ncType && this.ncType.discrepancyDesc
            && ((!isNullOrEmpty(this.ncData.modLinkSn) && this.ncLineItem.ncDesc == "")
            || isNullOrEmpty(this.ncData.modLinkSn));
    }

    getLineQtyBasedOnTraceability(): number {
        if (this.creatingNC()) {
            if (this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F' && this.ncRecord.ncQtyNc == 1) {
                return 1;
            }
        }
        return 0;
    }

    getDefectCodeDesc(): void {
        for (var i = 0; i < this.ncData.ncDefectCodes.length; i++) {
            if (this.ncData.ncDefectCodes[i].defectCode == this.ncLineItem.defectCode) {
                this.ncLineItem.ncDesc = (this.ncLineItem.ncDesc || '') + '\n' + (this.ncData.ncDefectCodes[i].defLongDesc || '');
            }
        }
        this.ncLineItem.isTextRevised = 'T';
    }

    getCauseCodeDesc(): void {
        for (var i = 0; i < this.ncData.ncCauseCodes.length; i++) {
            if (this.ncData.ncCauseCodes[i].causeCode == this.ncLineItem.causeCode) {
                this.ncLineItem.causeCodeDescription = (this.ncLineItem.causeCodeDescription || '') + '\n' + (this.ncData.ncCauseCodes[i].causeLongDesc || '');
            }
        }
        this.ncLineItem.isTextRevised = 'T';
    }

    clickDelete(): void {
        if (this.currentLetterScope.currentNumber != this.getNumberFromLetter(this.currentLetterScope.letterHighest)) {
            this.tipSharedService.messageDialogBoxService.show("LETTER_DELETE_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        for (let nclineD of this.ncData.nclinesD) {
            if (this.ncLineItem.ncLetter === nclineD.ncLetter) {
                this.tipSharedService.messageDialogBoxService.show("NC_MATCHING_DISCREPANCY_LETTER", this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        if (this.currentLetterScope.currentNumber > -1) {
            this.ncData.nclines.splice(this.currentLetterScope.currentNumber, 1);
            if (this.currentLetterScope.currentNumber > 0) {
                this.currentLetterScope.currentNumber--;
            }
            this.setNcLIneItem(this.getNCLineDiscrepancy(this.currentLetterScope.currentNumber));
            this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
            this.domain.currentSelectedLine = -1;
            this.loadCustomElementsData(this.ncLineItem.ncLetter);
            this.currentLetterScope.letterHighest = this.getHighestNCLine().ncLetter ? this.getHighestNCLine().ncLetter : '';
            this.checkModifyNcline();
            this.updateViews();
            this.saveData(false, false);
            this.serialAssignGridData.set([]);
            this.getAllocatedBasedOnLetter();
            this.enableDisableFields();
        }
    }

    checkModifyNcline() {
        if (this.ncLineItem) {
            this.hasDependency.set(true);
            this.enableDisableFields();
            let params: NcLetterRequestDTO = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit,
                "ncLetter":     this.ncLineItem.ncLetter
            };
            this.ncDiscrepancyService.checkModifyNcline(params).subscribe(data => {
                this.hasDependency.set(!data.modifiable);
                this.enableDisableFields();
                this.disableCaGenerate();
            });
        } else {
            setTimeout(() => this.checkModifyNcline(), 0);
        }
    }

    getNCLineDiscrepancy(index: number): Ncline {
        if (index > -1) {
            if (!listNullOrEmpty(this.ncData.nclines)) {
                this.currentLetterScope.currentNumber = index;
                if (index >= this.ncData.nclines.length) {
                }
                return this.ncData.nclines[index];
            }
        }
        this.currentLetterScope.currentNumber = -1;
        return {};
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

    getNumberFromLetter(letter: string): number {
        if (letter.length > 1) {
            return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
        } else {
            return letter.charCodeAt(0) - 65;
        }
    }

    getHighestNCLine(): Ncline {
        if (!listNullOrEmpty(this.ncData.nclines)) {
            let largestNCLineIndex = 0;
            for (let i = 0; i < this.ncData.nclines.length; i++) {
                if (this.getNumberFromLetter(this.ncData.nclines[i].ncLetter) > this.getNumberFromLetter(this.ncData.nclines[largestNCLineIndex].ncLetter)) {
                    largestNCLineIndex = i;
                }
            }
            return this.ncData.nclines[largestNCLineIndex];
        }
        return {};
    }

    updateViews(): void {
        this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
        // this.formatDate();
        this.enableDisableTaskPlanButton();
        this.populateCodes();
        let defectPromise = this.loadDefectCodes();
        let memoPromise = this.loadMemosForLine(this.currentLetterScope.currentNumber);
        Promise.all([ defectPromise, memoPromise ]).then(() => {
            this.getAllAttachments();
            this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView(), this.subAssyView(), this.standardView(), this.NCDrawerView(), this.childView(), this.popupView());
            this.combinedArrayOfAllSection.set([ this.generalView(), this.subAssyView(), this.standardView(), this.NCDrawerView(), this.childView(), this.popupView() ]);
            this.updateUiElementDataSource();
            this.refreshDataSource.update(v => v + 1);
        });
    }

    updateMemosTextForLetter(): void {
        for (let i = 0; i < this.ncData.nclines.length; i++) {
            if (this.ncData.nclines[i].isTextRevised == 'T') {
                this.domain.setMemoText(this.ncData.nclines[i].nclineMtsn, this.ncData.nclines[i].ncDesc);
            }
            if (this.ncData.nclines[i].isInvestTextRevised == 'T') {
                this.domain.setMemoText(this.ncData.nclines[i].investigationMtsn, this.ncData.nclines[i].ncInvestigation);
            }
        }
    }

    loadMemosForLine(lineIndex: number): Promise<void> {
        return new Promise((resolve) => {
            if (lineIndex > -1 && this.ncData.nclines.length > lineIndex) {
                let promise1 = this.loadDescMemoTextForLetter(lineIndex);
                let promise2 = this.loadInvestMemoTextForLetter(lineIndex);
                Promise.all([ promise1, promise2 ]).then(() => {
                    resolve();
                });
            } else {
                resolve();
            }
        });
    }

    loadDescMemoTextForLetter (lineIndex: number): Promise<void> {
        return new Promise((resolve) => {
            if (!this.textLoadedSet.has(lineIndex)) {
                this.textLoadedSet.add(lineIndex);
                // Nonconformance Description
                let memoTextReqDto: MemoRequestDTO = {
                    "moduleType":   "NC",
                    "rStatus":      "A",
                    "mtsn":         this.ncData.nclines[lineIndex].nclineMtsn,
                    "businessUnit": this.userData.businessUnit
                };

                // if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                if (this.ncData.nclines[lineIndex].isTextRevised !== 'T') {
                    let memoText = this.domain.getMemoText(memoTextReqDto.mtsn);
                    if (this.ncData.nclines[lineIndex].nclineMtsn !== 0 && memoText != null) {
                        this.ncData.nclines[lineIndex].ncDesc = memoText;
                        resolve();
                    } else {
                        return this.ncDiscrepancyService.getMemoText(memoTextReqDto)
                            .subscribe(data => {
                                if (data && data.text !== null && data.text !== "") {
                                    if (data.memoHtml) {
                                        data.memoHtml =  data.memoHtml.replace(new RegExp("<blank>", 'g'), "&lt;blank&gt;");
                                    }
                                    this.ncData.nclines[lineIndex].ncDesc = data.memoHtml;
                                    this.domain.setMemoText(memoTextReqDto.mtsn, data.memoHtml);
                                }
                                resolve();
                            });
                    }
                } else {
                    if (!this.creatingNC()) {
                        if (this.ncType.autofillNcdescWithSummary == 'T' && this.ncLineItem.ncLetter == 'A' && !this.ncData.nclines[lineIndex].ncDesc) {
                            this.ncData.nclines[lineIndex].ncDesc = this.ncRecord.ncSummary;
                            this.ncData.nclines[lineIndex].isTextRevised = 'T';
                        }
                    } else {
                        this.ncData.nclines[lineIndex].ncDesc = this.ncLineItem.ncDesc ? this.ncLineItem.ncDesc : '';
                    }
                    resolve();
                }
            } else {
                if (this.ncData.nclines[lineIndex].nclineMtsn == 0) {
                    this.ncData.nclines[lineIndex].ncDesc = this.ncLineItem.ncDesc ? this.ncLineItem.ncDesc : '';
                }
                resolve();
            }
        });
    }

    loadInvestMemoTextForLetter (lineIndex: number): Promise<void> {
        return new Promise((resolve) => {
            if (!this.investTextLoadedSet.has(lineIndex)) {
                this.investTextLoadedSet.add(lineIndex);
                // Investigation Description
                let memoTextReqDto: MemoRequestDTO = {
                    "moduleType":   "NC",
                    "rStatus":      "A",
                    "mtsn":         this.ncData.nclines[lineIndex].investigationMtsn,
                    "businessUnit": this.userData.businessUnit
                };

                // if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                if (this.ncData.nclines[lineIndex].isInvestTextRevised !== 'T' && memoTextReqDto.mtsn && memoTextReqDto.mtsn != 0) {
                    let memoText = this.domain.getMemoText(memoTextReqDto.mtsn);

                    if (memoText != null) {
                        if (memoText !== "") {
                            this.ncData.nclines[lineIndex].ncInvestigation = memoText;
                        }
                        resolve();
                    } else {
                        return this.ncDiscrepancyService.getMemoText(memoTextReqDto)
                            .subscribe(data => {
                                if (data && data.text !== null && data.text !== "") {
                                    this.ncData.nclines[lineIndex].ncInvestigation = data.memoHtml;
                                    this.domain.setMemoText(memoTextReqDto.mtsn, data.memoHtml);
                                }
                                resolve();
                            });
                    }
                } else {
                    // if (!this.creatingNC() && this.ncData.nclines[lineIndex].ncInvestigation === null) {
                    //     this.ncData.nclines[lineIndex].ncInvestigation = '';
                    // }
                    resolve();
                }
            } else {
                resolve();
            }
        });
    }

    saveDiscrepancyAttachments(attachmentGrp): void {
        this.ncLineItem.attachmentGrp = attachmentGrp;
        this.ncLineItem.isAttachmentRevised = 'T';
        this.dataModified();
    }

    saveInvestigationAttachments(attachmentGrp): void {
        this.ncLineItem.attachmentGrpInvestigation = attachmentGrp;
        this.ncLineItem.isInvestAttachmentRevised = 'T';
        this.dataModified();
    }

    updateDiscrepancyText(): void {
        this.ncLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    updateInvestigationText(): void {
        this.ncLineItem.isInvestTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags(): void {
        if (this.ncData.nclines) {
            for (let i = 0; i < this.ncData.nclines.length; i++) {
                this.ncData.nclines[i].isTextRevised = this.ncLineItem.addLineAuto ? this.ncData.nclines[i].isTextRevised : 'F';
                this.ncData.nclines[i].isAttachmentRevised = 'F';
                this.ncData.nclines[i].isInvestTextRevised = 'F';
                this.ncData.nclines[i].isInvestAttachmentRevised = 'F';
                this.ncLineItem.addLineAuto = false;
            }
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly(canEditThisStatus: boolean): void {
        this.setIsStatusViewOnly(true, canEditThisStatus);
        this.discrepancyAttachSettings.isViewOnly = true;
        this.standardDispoAttachSettings.isViewOnly = true;
        this.investigationAttachSettings.isViewOnly = true;
        this.combinedArrayOfAllSection.set([ this.generalView(), this.subAssyView(), this.standardView(), this.NCDrawerView(), this.childView(), this.popupView() ]);
        uiLayoutUtils.setScreenViewOnly(this.combinedArrayOfAllSection());
        this.isQtyReadOnly.set(true);
    }

    setIsStatusViewOnly(disabled, canEditThisStatus: boolean = false): void {
        if (!canEditThisStatus) {
            this.isStatusViewOnly.set(disabled);
        }
        this.domain.setProcessEnabled(!disabled);
        if (this.isStatusViewOnly()) {
            if (this.ncRecord && this.ncRecord.ncsn > 0) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        }
        // Trigger UI refresh for OnPush change detection
        this.refreshDataSource.update(v => v + 1);
    }

    getIsStatusViewOnly(): boolean {
        return this.isStatusViewOnly();
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutDiscrepancy(): void {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([loadCustomElementPromise]).then(() => {
            let params: LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     this.ncType.typeCode,
                "typeRev":      this.ncType.typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result =>{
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
                super.setHeaderInfo(this.ncRecord);
                if (this.isFromNcUIConfig()) {
                    this.setScreenViewOnly(true);
                    this.currentLetterScope.letterHighest = '';
                    this.isPopup75ModalReadOnly.set(true);
                } else {
                    let usrStatEdit;
                    switch (this.ncRecord.ncStatus) {
                        case "NEW":
                            usrStatEdit = this.screenPermNew ? true : false;
                            this.canEditThisStatus.set(usrStatEdit);
                            break;
                        case "SPR":
                            usrStatEdit = this.screenPermSpr ? true : false;
                            this.canEditThisStatus.set(usrStatEdit);
                            break;
                        case "WPD":
                            usrStatEdit = this.screenPermWpd ? true : false;
                            this.canEditThisStatus.set(usrStatEdit);
                            break;
                        default:
                            usrStatEdit = true;
                            this.canEditThisStatus.set(false);
                            break;
                    }
                    this.userCanEdit.set(this.domain.userHasEditAccess() && usrStatEdit && this.ncRecord && this.ncRecord.ncStatus && !this.ncData.recordAlreadyLocked && this.domain.relatedNcTypeAllowsEdit());
                    this.canEditWithoutReverse.set(false);
                    if (this.userCanEdit()) {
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
                    let canEditThisStatus = usrStatEdit && this.canEditWithoutReverse();
                    let isScreenViewOnly = !this.userCanEdit() || !this.canEditThisStatus() || (this.userData.restrictSupplier && this.domain.readOnlyForSupplierRestrictedUser()) || (this.domain.isNCOnHold());
                    if (isScreenViewOnly) {
                        this.setScreenViewOnly(canEditThisStatus);
                    }
                    this.isPopup75ModalReadOnly.set(!this.domain.userHasEditAccess() || !this.canEditThisStatus() || !this.ncRecord || !this.ncRecord.ncStatus || this.ncData.recordAlreadyLocked
                    || (this.userData.restrictSupplier && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.ncRecord.ncWhoResp, this.enums.MODULE_NAME.NC))
                    || (this.domain.isNCOnHold())
                    || (this.ncRecord.ncStatus == "NEW" || this.ncRecord.ncStatus == "SPR" || this.ncRecord.ncStatus == "WCA" || this.ncRecord.ncStatus == "CLS"
                    || ((this.ncRecord.ncStatus == "WD" || this.ncRecord.ncStatus == "WA" || this.ncRecord.ncStatus == "WCL") && (this.ncPwAdmin.alwEditWoRev == 'F' || this.ncType.editPopupWoReverseWpd == 'F'))
                    || !this.domain.relatedNcTypeAllowsEdit()));
                    if (this.stateParams.autoDisplayPopup75) {
                        this.openPopup(75);
                    }
                    if (this.stateParams.autoDisplayPopup84 && !isNullOrEmpty(this.ncLineItem.ncLetter)) {
                        this.openPopup84(isScreenViewOnly, this.ncRecord, (this.ncType.frcCmpltPrePop === 'T') ? true : false, this.ncLineItem.ncLetter);
                    }
                }
                this.enableDisableFields();
                this.disableCaGenerate();
                this.applyDataSegmentEditLogic();

                //Auto add letter if not letter exist and user has permission to create a letter
                if (this.objectIsEmpty(this.ncLineItem)) {
                    //Create one if no letter exist
                    this.currentLetterScope.currentNumber = -1;
                    if (this.canEditThisStatus() && this.ncRecord && this.ncRecord.ncStatus != 'VD') {
                        this.creatingNC.set(true);
                        this.clickAdd();
                    }
                }

                if (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly()) {
                    this.setScreenViewOnly(false);
                    this.canEditThisStatus.set(false);
                }

                if (this.ncRecord && this.ncRecord.ncsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.ncRecord.ncsn).then(data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else if (data.isLocked && this.domain.lockedByOther()) {
                                this.setScreenViewOnly(false);
                                if (data.lockedBy != this.userData.loginId) {
                                    let warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                } else if (this.ncLineItem) {
                    this.loadCustomElementsData(this.ncLineItem.ncLetter);
                }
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
                    // On this initial layout render the inline discrepancy / investigation attachment
                    // bars are created with their attachment group already set, so the bar wrapper's
                    // settings effect treats it as the first emission and skips it (it only reloads on a
                    // later settings change). For an NC line carried over from an inspection the group is
                    // present from the first render, so the bar never reloads and the attachments that are
                    // already linked to the line do not display until the user navigates to another letter
                    // and back. Re-emit the attachment settings once on the next tick, after the bars exist,
                    // so the effect sees a real change and loads the already-present attachments. Kept inside
                    // a dataLoading window so this programmatic refresh never marks the record dirty.
                    setTimeout(() => {
                        this.dataLoading.set(true);
                        this.getAllAttachments();
                        this.refreshDataSource.update(v => v + 1);
                        this.dataLoading.set(false);
                    });
                });
            });
        });
    }

    /**
     * Applies the "Edit without Reversing" logic to data segments based on:
     * - NC status
     * - Element's canEditWithoutReversing toggle
     * - Module-level permissions
     *
     * Note: Discrepancy tab logic applies per NC Letter (Line)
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

        // Discrepancy tab allowed statuses: NEW, SPR, WPD
        const allowedStatuses = ['NEW', 'SPR', 'WPD'];

        // Apply granular edit logic to data segments only when global permission allows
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

    validatePartNum(): void {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        if (ncType.dispPnValidate == "V") {
            let params = {
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "partNumber":         this.ncLineItem.dispPn
            };
            this.ncDiscrepancyService.validatePartNum(params)
                .subscribe(data =>{
                    if (data.message) {
                        this.lookUpUIElementById.get("dispPn").drawRedBorder = true;
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
        }
    }

    /** Save UI layout configuration into the database */
    saveConfiguration(): void {
        this.domain.setNcType(this.ncTypeSetupDomain.ncType);
        this.domain.ncTypeObject.set(this.ncTypeSetupDomain.ncType);
        this.ncType = this.domain.ncData().ncTypeObject ? this.domain.ncData().ncTypeObject : this.domain.getNcType();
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
        super.saveUILayout(params).then(result =>{
            if (result.message) {
                let warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    allocatedDeallocate(): void {
        showModal("#allocateDeallocate");
        this.serialsMovedToAssignedList = [];
        this.serialsMovedToUnAssignedList = [];
        this.origAssignGridData = lodash.cloneDeep(this.assignGridData());
        this.origTraceGridData = lodash.cloneDeep(this.traceGridData());
        this.traceGridConfig.set(this.getTraceGridConfig());
        this.assignGridConfig.set(this.getAssignGridConfig());
    }

    clickAllocateDeallocateModalSave(): void {
        this.deleteNcSerialCreate(this.serialsMovedToUnAssignedList).then(() => {
            this.insertNcSerialCreate(this.serialsMovedToAssignedList, true);
        });
    }

    closeAllocateDeallocate(): void {
        this.saveData(false, false);
    }

    getSerialAssignGridConfig(): TipGridConfig<NcSerialDiscrepancy> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.serialAssignGridContainer);
        gridConfig.columns = this.ncDiscrepancyService.getSerialAssignGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true};
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onCellClick = (e) => {
            if (e.data && (this.isQtyReadOnly() || this.ncRecord.ncSerials == 'T')) {
                e.component.columnOption("quantity", "allowEditing", false);
            } else if (e.data) {
                e.component.columnOption("quantity", "allowEditing", true);
            } else {
                e.component.columnOption("quantity", "allowEditing", false);
            }
            e.component.columnOption("serialNumber", "allowEditing", false);
            e.component.columnOption("lotCode", "allowEditing", false);
            e.component.columnOption("heatCode", "allowEditing", false);
            e.component.columnOption("dateCode", "allowEditing", false);

            let recIndex = this.serialAssignGridData().indexOf(e.data);
            e.component.selectRowsByIndexes([recIndex]);
        };

        gridConfig.onRowUpdating = (e) => {
            e.cancel = true;
            if (!e.newData.quantity || e.newData.quantity < 1) {
                this.tipSharedService.messageDialogBoxService.show(this.lang().QUANTITY_CANNOT_BE_LESS_THAN_OR_EQUAL_TO_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK);
                e.component.cancelEditData();
                this.qtyError.set(true);
                return;
            } else if (this.isQuantityGreaterThanActualTraceableQty(e.key, e.newData.quantity)) {
                this.tipSharedService.messageDialogBoxService.show(this.lang().QTY_OF_TRACEABLE_IS_GREATER_THAN_ORIGINALLY_ALLOCATED, this.enums.MESSAGE_DIALOG_BOX.OK);
                e.component.cancelEditData();
                this.qtyError.set(true);
                return;
            } else {
                this.qtyError.set(false);
                e.cancel = false;
            }
        };
        gridConfig.onEditingStart = (e) => {
            this.saveCancelQtyDisable.set(false);
        };
        gridConfig.height = 300;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        return gridConfig;
    }

    loadSerialAssignGridWithData(): void {
        this.saveCancelQtyDisable.set(true);
        this.qtyError.set(false);
        this.serialAssignGridConfig.set(this.getSerialAssignGridConfig());
        this.serialAssignGridData.set([]);
    }

    /* Trace grid */
    getTraceGridConfig(): TipGridConfig<NcSerialDiscrepancy> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.traceGridContainer);
        gridConfig.columns = this.ncDiscrepancyService.getTraceGridColumns(this.lang());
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
        gridConfig.columnChooser = {
            "enabled": false
        };

        gridConfig.showBorders = true;

        return gridConfig;
    }

    /* Assign grid */
    getAssignGridConfig(): TipGridConfig<NcSerialDiscrepancy> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.assignGridContainer);
        gridConfig.columns = this.ncDiscrepancyService.getAssignGridColumns(this.lang());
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
        gridConfig.columnChooser = {
            "enabled": false
        };

        gridConfig.showBorders = true;

        return gridConfig;
    }

    setDataToGlobalVar(data: NcSerialDiscrepancy[]) {
        this.moveData = data;
    }

    moveTraceToAssign(): void {
        this.serialsMovedToAssignedList.push(...this.moveData);
        this.getTransSn(this.moveData);
        //remove the serial from unassigned list as it is now moved to assigned list
        this.serialsMovedToUnAssignedList = this.serialsMovedToUnAssignedList.filter(record => !this.moveDataTransSn.includes(record.ncTransactSn));
        //Move row from trace grid to assign grid
        this.moveSerialAssignRow(this.traceGridData(), this.assignGridData(), this.moveData);
    }

    moveAssignToTrace(): void {
        this.getTransSn(this.moveData);
        if (!listNullOrEmpty(this.ncSerialDispList) && !listNullOrEmpty(this.moveData)) {
            for (let k = 0; k < this.ncSerialDispList.length; k++) {
                if (this.moveDataTransSn.includes(this.ncSerialDispList[k].ncTransactSn)) {
                    this.tipSharedService.messageDialogBoxService.show("TRACEABILITY_ALLOCATED_TO_SERIAL_NC_LETTER", this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
            }
        }
        this.serialsMovedToUnAssignedList.push(...this.moveData);
        //remove the serial from assigned list as it is now moved to unassigned list
        this.serialsMovedToAssignedList = this.serialsMovedToAssignedList.filter(record => !this.moveDataTransSn.includes(record.ncTransactSn));
        //Move row from assign grid to trace grid
        this.moveSerialAssignRow(this.assignGridData(), this.traceGridData(), this.moveData);
    }

    moveSerialAssignRow(fromGrid: NcSerialDiscrepancy[], toGrid: NcSerialDiscrepancy[], serialRows: NcSerialDiscrepancy[]): void {
        if (!listNullOrEmpty(serialRows) && !listNullOrEmpty(fromGrid) && toGrid) {
            let selectedTransactSns = serialRows.map(serialRecord => serialRecord.ncTransactSn);
            let toBeRemovedSerialRows = fromGrid.filter(serialRecord => selectedTransactSns.includes(serialRecord.ncTransactSn));
            this.removedSerialAssignRowsFromGrid(fromGrid, toBeRemovedSerialRows);
            toGrid.push(...toBeRemovedSerialRows);
        }
    }

    removedSerialAssignRowsFromGrid(gridData: NcSerialDiscrepancy[], toBeRemovedSerialRows: NcSerialDiscrepancy[]): void {
        if (!listNullOrEmpty(toBeRemovedSerialRows) && !listNullOrEmpty(gridData)) {
            toBeRemovedSerialRows.forEach(serialRow => {
                gridData.splice(gridData.findIndex(record => record.ncTransactSn == serialRow.ncTransactSn), 1);
            });
        }
    }

    clickAllocateDeallocateModalCancel(): void {
        this.assignGridData.set(lodash.cloneDeep(this.origAssignGridData));
        this.traceGridData.set(lodash.cloneDeep(this.origTraceGridData));
    }

    getTransSn(selectedRowData: NcSerialDiscrepancy[]): void {
        this.moveDataTransSn = selectedRowData ? selectedRowData.map((snElement) => {
            return snElement.ncTransactSn;
        }) : [];
    }

    loadAllocateDeallocateTrace (ncSerialMasterListBasedOnLetterForTrace: NcSerialMaster[]): void {
        this.traceGridData.set([]);
        this.createSerialAssignDataAndPushToGrid(this.traceGridData(), ncSerialMasterListBasedOnLetterForTrace);
    }

    loadAllocateDeallocateAssign(ncSerialMasterListBasedOnLetterForAssign: NcSerialMaster[]): void {
        this.assignGridData.set([]);
        this.createSerialAssignDataAndPushToGrid(this.assignGridData(), ncSerialMasterListBasedOnLetterForAssign);
        this.serialAssignGridData.set(lodash.cloneDeep(this.assignGridData()));
        this.originalSerialAssignGridData = lodash.cloneDeep(this.serialAssignGridData());
    }

    createSerialAssignDataAndPushToGrid(gridData: NcSerialDiscrepancy[], ncSerialMasterList: NcSerialMaster[]): void {
        if (ncSerialMasterList) {
            for (var i = 0; i < ncSerialMasterList.length; i++) {
                let element: NcSerialDiscrepancy = {
                    "ncsn":         ncSerialMasterList[i].ncsn,
                    "ncLetter":     this.ncLineItem.ncLetter,
                    "serialNumber": ncSerialMasterList[i].sn,
                    "lotCode":      ncSerialMasterList[i].lotCode,
                    "dateCode":     ncSerialMasterList[i].dateCode,
                    "heatCode":     ncSerialMasterList[i].heatCode,
                    "businessUnit": ncSerialMasterList[i].businessUnit,
                    "quantity":     ncSerialMasterList[i].quantity,
                    "ncTransactSn": ncSerialMasterList[i].ncTransactSn
                };
                gridData.push(element);
            }
        }
    }

    getAllocatedBasedOnLetter(notUpdateViews: boolean = false): Promise<void> {
        if ((this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T') && this.ncLineItem.ncLetter) {
            let params: NcSerialCreateDTO = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "ncLetter":     this.ncLineItem.ncLetter
            };
            return firstValueFrom(this.ncDiscrepancyService.getAllocatedBasedOnLetter(params))
                .then(data => {
                    if (!data.message && data.ncSerialMasterList || data.ncSerialMasterForUnassigned) {
                        this.ncSerialMasterListBasedOnLetterForAssign = data.ncSerialMasterList;
                        this.ncSerialMasterListBasedOnLetterForTrace = data.ncSerialMasterForUnassigned;
                        this.ncSerialDispList = data.ncSerialDispList;
                        this.autoAssignSerial.set(false);
                        if (notUpdateViews) {
                            this.ncRecord.notUpdateViews = true;    //Prevent auto assign 1 serial to letter if it's deleted previously in current session
                        }
                        if (this.ncSerialMasterListBasedOnLetterForTrace.length == 1 && this.ncSerialMasterListBasedOnLetterForAssign.length == 0 && !this.ncRecord.notUpdateViews) {
                            this.moveData = this.ncSerialMasterListBasedOnLetterForTrace;
                            this.moveData[0].ncLetter = this.ncLineItem.ncLetter;
                            this.autoAssignSerial.set(true);
                            this.ncRecord.notUpdateViews = false;
                            this.insertNcSerialCreate(this.moveData);
                            this.ncSerialMasterListBasedOnLetterForAssign = this.ncSerialMasterListBasedOnLetterForTrace;
                            this.ncSerialMasterListBasedOnLetterForTrace = [];
                        }
                        this.loadAllocateDeallocateAssign(this.ncSerialMasterListBasedOnLetterForAssign);
                        this.loadAllocateDeallocateTrace(this.ncSerialMasterListBasedOnLetterForTrace);
                    }

                    this.dataLoading.set(true);
                    this.updateQuantityBasedOnGrid();
                    if (!notUpdateViews) {
                        this.updateViews();
                    }
                    setTimeout(() => {
                        this.dataLoading.set(false);
                    }, 250);
                });
        } else {
            this.updateViews();
            return Promise.resolve();
        }
    }

    insertNcSerialCreate(moveData: NcSerialCreateDTO[], closeAllocateDeallocate: boolean = false): void {
        let ncSerailCreateList = [];
        if (moveData) {
            for (var i = 0; i < moveData.length; i++) {
                let element: NcSerialCreateDTO = {
                    "ncsn":         moveData[i].ncsn,
                    "ncLetter":     moveData[i].ncLetter,
                    "businessUnit": moveData[i].businessUnit,
                    "ncTransactSn": moveData[i].ncTransactSn,
                    "quantity":     moveData[i].quantity};
                ncSerailCreateList.push(element);
            }
        }
        let params: NcSerialCreateListDTO = {
            "ncSerailCreateList": ncSerailCreateList
        };
        this.ncDiscrepancyService.saveNcSerialCreatePerLetterPerTraceability(params)
            .subscribe(data => {
                if (!data.message) {
                    this.getAllocatedBasedOnLetter().then(() => {
                        this.moveData = [];
                        if ((this.autoAssignSerial() && !this.shouldLoadDefaultDiscrepancyText()) || closeAllocateDeallocate) {
                            this.closeAllocateDeallocate();
                        }
                    });
                }
            });
    }

    deleteNcSerialCreate(moveData: NcSerialDiscrepancy[]): Promise<void> {
        let ncSerailCreateList = [];
        if (!listNullOrEmpty(moveData)) {
            for (var i = 0;i < moveData.length ; i++) {
                let element: NcSerialCreateDTO = {
                    "ncsn":         moveData[i].ncsn,
                    "ncLetter":     moveData[i].ncLetter,
                    "businessUnit": moveData[i].businessUnit,
                    "ncTransactSn": moveData[i].ncTransactSn,
                    "quantity":     moveData[i].quantity};
                ncSerailCreateList.push(element);
            }
            let params: NcSerialCreateListDTO = {
                "ncSerailCreateList": ncSerailCreateList
            };
            return firstValueFrom(this.ncDiscrepancyService.deleteNcSerialCreate(params))
                .then(data => {
                    if (!data.message) {
                        this.getAllocatedBasedOnLetter(true);
                        this.moveData = [];
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    updateQuantityBasedOnGrid(): void {
        if (this.serialAssignGridData() && (this.ncRecord.ncSerials === 'T' || this.ncRecord.ncLotControlled === 'T')) {
            let quantity = 0;
            for (let i = 0; i < this.serialAssignGridData().length ; i++) {
                quantity = quantity + this.serialAssignGridData()[i].quantity;
            }

            quantity = this.roundDecimal(quantity);
            this.ncLineItem.lineQty = quantity;
            if (!this.ncLineItem.defectQty) {    //If defect quantity is populated, then don't update programetically. Let user update it.
                this.ncLineItem.defectQty = quantity;
            }
        }
    }

    showStandardDispo(): void {
        this.standardDispoGridConfig.set(this.getStandardDispoGridConfig());
        this.standardDispoGridData.set([]);
        this.standardDispoModalValue = '';

        let useFactory = (this.ncType.useFctryStdDsp && this.ncType.useFctryStdDsp == 'T') ? true : false;
        this.ncDiscrepancyService.getStandardDispData(useFactory, useFactory ? this.ncRecord.ncFactoryCode : '')
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.standardDispoGridData.set(data.standardDisp);
                }
            });
        showModal('#standardDispoSelect');
    }

    getStandardDispoGridConfig(): TipGridConfig<StandardDispDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.standardDispoGridContainer);
        gridConfig.columns = this.ncDiscrepancyService.getStandardDispoGridColumns(this.lang());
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

        let memoTextPromise = Promise.resolve();
        if (standardDispoMemoReqDto.mtsn != null && standardDispoMemoReqDto.mtsn != 0) {
            memoTextPromise = firstValueFrom(this.ncDiscrepancyService.getMemoText(standardDispoMemoReqDto))
                .then(data => {
                    this.standardDispoModalValue = data.text;
                });
        } else {
            this.standardDispoModalValue = '';
        }
        this.standardDispoAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardDispoAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
		this.standardDispAttachTemplate = selectedRowData.attachmentGrpTemplate;
        return memoTextPromise;
    }

    appendStandardDispo(): void {
        let currentText = lodash.cloneDeep(this.ncLineItem.ncDesc || "");
        currentText = currentText.replace(/<[^>]*>/g, '');
        if (currentText && this.standardDispoModalValue) {
            showModal("#appendReplaceModal");
        } else if (!this.standardDispoModalValue) {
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

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.discrepancyAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.discrepancyAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp;

            responsePromise = firstValueFrom(this.tipSharedService.angularDataService.copyAttachments(copyAttachmentsDTO))
                .then(result => {
                    this.ncLineItem.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp = result;
                    this.ncLineItem.isAttachmentRevised = 'T';
                });
        }

        switch (appendOrReplace) {
            case "A":
                this.ncLineItem.ncDesc = (this.ncLineItem.ncDesc  || '') + '\n' + (this.standardDispoModalValue || '');
                break;
            case "R":
                this.ncLineItem.ncDesc =  (this.standardDispoModalValue || '');
                break;
            default:
                break;
        }
        this.updateDiscrepancyText();
        return responsePromise;
    }

    getLoginIdGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdContainer);
        gridConfig.columns = this.ncDiscrepancyService.getLoginIdGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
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

    setData(data: GApprGroupsToLoginRel): void {
        if (data) {
            this.assignToTemp = data.loginid;
        }
    }

    contWithoutSave(): void {
        this.continueWithoutSaving.set(true);
        if (this.goingToStateWithoutSaving) {
            TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents()).then(() => {
                this.domain.isNcUpdating.set(false);
                this.domain.isNcCreating.set(false);
                this.domain.isNcCreateInit.set(false);
                this.ncLineItem = this.ncData.nclines[this.currentLetterScope.currentNumber] = jQuery.extend(true, {}, this.ncLineItemOrig);
                if (this.ncRecord.ncsn) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                }
                setTimeout(() => {
                    this.navigate([this.goingToStateWithoutSaving], {});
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
                    let isFromSfeIp = this.domain.previousState && this.domain.previousState == "/sfeipinspectresult";
                    if (((!transitionInfo.goingToState.includes("/app/nonconformance") && !transitionInfo.goingToState.includes("/app/shopfloorexecution/sfenonconformance"))
                            || transitionInfo.goingToState.includes("/app/nonconformance/nclist") || transitionInfo.goingToState.includes("/app/shopfloorexecution/sfenonconformance/sfenclist"))
                        && this.ncRecord && this.ncRecord.ncsn > 0 && !isFromSfeIp) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        this.domain.stateToReturn = null;
                        this.domain.previousState = null;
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
                        this.saveData(true);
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

    // Part Number tab

    insertPartNumber(): void {
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent) {
        if (this.isFromPopup75()) {
            this.fillPartNumberInPopup75(selectedRow[0]);
        } else {
            this.ncLineItem.dispPn = selectedRow[0].partNumber;
        }
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    /**Used when WD status is disabled and while processing from WPD to WA */
    createNCApprovalGroup (newWhoResp: string, approvalGroup: string): void {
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
                "userAcceptedAllWarnings":    this.acceptedWarning()

            };
            this.createApproval(params).then(data => {
                let message = data.message;
                if (message) {
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    createApproval(params: NcProcessToNextStatusRequestDTO): Promise<NcProcessToNextStatusResponseDTO> {
        return firstValueFrom(this.ncDiscrepancyService.processToNextNcStatus(params)).then(result => result);
    }

    openZoomMemoFormDiscrepancy: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm().openZoomMemoForm(element)
    }

    navigateToCorrectiveAction(): void {
        if (this.getUserCanViewPage(this.userData.menuAccessMap.CAfrmCaProcess1)) {
            let casn = getSnFromNumber(this.ncLineItem.canumber);
            this.navigate(['/app/correctiveaction/caidentification'], { "casn": casn });
        } else {
            this.tipSharedService.messageDialogBoxService.show("NOT_AUTHORIZED_CA_NEW", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openPopup(popupVal): void {
        let lineNumber: number = null;
        if (popupVal === 75) {
            this.initializePopup75AndLoadData();
            showModal("#popUp75Modal");
        } else if (popupVal === 84) {
            this.openPopup84(this.isQtyReadOnly(), this.ncRecord, (this.ncType.frcCmpltPrePop === 'T') ? true : false, this.ncLineItem.ncLetter);
        } else {
            let additionalParams: PopupAdditionalParamsType = {};
            lineNumber =  this.getLineIfPopupDisplaysMultiTabs(popupVal);
            if (lineNumber == -1) {
                lineNumber = null;
            }

            if(popupVal == TIP_POPUP_IDS.NC_CLOSURE_POPUP_4) {
                this.populateDropdownDataForNcClosurePop4(additionalParams);
                lineNumber = 0;
            } else if (popupVal == TIP_POPUP_IDS.NC_PREDISP_POPUP_7) {
                additionalParams = {"modalWidth": "1350px"};
                this.populateDropDownDataForNcPredisp7(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_GENERIC_POPUP_1) {
                additionalParams = {"modalWidth": "1330px"};
                this.populateDropDownDataForNcGenericPopup1(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_MARINE_LOCATION_POPUP_64) {
                additionalParams.modalWidth = "1500px";
            } else if(popupVal == TIP_POPUP_IDS.NC_PREDISP_POPUP_9) {
                this.populateDropDownDataForNcPredisp9(additionalParams);
                lineNumber = 0;
            } else if (popupVal == TIP_POPUP_IDS.NC_CUST_INTERFACE_POPUP) {
                this.populateDropDownDataForNcCustInterface(additionalParams);
            } else if(popupVal == TIP_POPUP_IDS.NC_PREDISP_POPUP_13){
                this.populateDropDownDataForNcPredisp13(additionalParams);
            } else if(popupVal == TIP_POPUP_IDS.NC_CUSTOMER_INTERFACE_POPUP_2){
                this.populateDropdownDataForNcCustInterfacePopup2(additionalParams);
                lineNumber = 1;
            } else if(popupVal == TIP_POPUP_IDS.NC_FAILURE_LEVEL_POPUP) {
                let selectedDefectCode: GDefectCodesExtended = this.ncLineItem.ncDefectCodes.find(x => x.defectCode == this.ncLineItem.defectCode);
                let selectedLetterSerialList: string[] = [];
                if (selectedDefectCode && isNullOrUndefined(selectedDefectCode.defLongDesc)) {
                    selectedDefectCode.defLongDesc = this.ncData.allNcDefectCodes?.find(x => x.defectCode == this.ncLineItem.defectCode)?.defLongDesc;
                }
                if (this.ncSerialMasterListBasedOnLetterForAssign?.length > 0) {
                    selectedLetterSerialList.push(this.ncSerialMasterListBasedOnLetterForAssign[0].sn)
                }
                this.prepareAdditionalDataForFailureLevel(additionalParams, selectedLetterSerialList, selectedDefectCode);
            } else if (popupVal == TIP_POPUP_IDS.NC_GENERIC_POPUP_4) {
                additionalParams.modalWidth = "1600px";
            }
            this.openNcPopup(popupVal, !this.canEditPopup(), this.ncRecord, this.isPopupRequired(), this.ncLineItem.ncLetter, lineNumber, additionalParams);
        }
    }

    populateDropDownDataForNcPredisp13(additionalParams: PopupAdditionalParamsType){
        additionalParams.dropDownData = {
            "escapeTypeList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_13_ESCP_TYPE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
            "departmentResponsibleList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_13_DEPERTMENT_RESPONSIBLE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}).sort((a, b) => a.codeDesc.localeCompare(b.codeDesc))};
    }

    populateDropDownDataForNcPredisp7(additionalParams: PopupAdditionalParamsType) {
        additionalParams.dropDownData = {
            "majMinList": ["Maj", "Min"],
            "observationCodeList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_7_OBSV_FIND && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
            "escapeTypeList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_7_ESCP_TYPE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
            "inspectionTypeList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_7_INSP_TYPE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}})};
    }

    canEditPopup(): boolean {
        return !this.isStatusViewOnly()
            && (this.canEditPopupInStatus(this.ncRecord.ncStatus) || this.canEditPopupWithoutrevesing(this.ncRecord.ncStatus));
    }

    canEditPopupInStatus(status: string): boolean {
        return status === 'NEW' || status === 'SPR' || status === 'WPD';
    }

    canEditPopupWithoutrevesing(status: string): boolean {
        return this.ncType.editPopupWoReverseWpd === 'T'
            && this.doesPwAdminAllowEditWithoutRevese(status);
    }

    initializePopup75AndLoadData(): void {
        this.isPopup75ModalReadOnly.set(false);
        this.popUp75PnList.set([]);
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};

        this.relationDataEdited.set(false);
        this.relationNewRecord.set(false);
        this.disableDeleteButton.set(false);
        this.multiSelectFindForm.set(false);
        this.newRec = 0;

        this.popUp75SerialNumGridConfig.set(this.getPopup75SerialNumGridConfig());
        this.popUp75SerialNumList.set([]);

        this.popUp75PnGridConfig.set(this.getPopup75PnGridConfig());

        this.loadPopup75PnData();
        this.getNcSerialMaster();
    }

    getPopup75SerialNumGridConfig(): TipGridConfig<NcSerialMaster> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.popUp75SerialNumContainer);
        gridConfig.columns = this.getPopup75SerialNumGridColumns(this.lang());
        gridConfig.height = 250;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.showBorders = true;

        return gridConfig;
    }

    getPopup75PnGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.popUp75PnContainer);
        gridConfig.columns = this.getPopup75GridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 250;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true};
        gridConfig.onContentReady = (e) => {
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !this.newRec) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.popUp75PnList()[this.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([this.newRec]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            if (this.relationDataEdited() == false) {
                this.selectedRelationIndex = this.popUp75PnList().indexOf(e.selectedRowsData[0]);
                this.selectedRelation = this.popUp75PnList()[this.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([this.selectedRelationIndex]);
            }
            if (!listNullOrEmpty(e.selectedRowsData) && (e.selectedRowsData[0].businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton.set(true);
            } else {
                this.disableDeleteButton.set(false);
            }
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.isPopup75ModalReadOnly()) {
                this.disableDeleteButton.set(true);
                e.component.columnOption("partNumber", "allowEditing", false);
                e.component.columnOption("serialNumber", "allowEditing", false);
            } else {
                this.disableDeleteButton.set(false);
                e.component.columnOption("partNumber", "allowEditing", true);
                e.component.columnOption("serialNumber", "allowEditing", true);
            }
            if (this.relationDataEdited() == false) {
                this.newRec = this.popUp75PnList().indexOf(e.data);
                e.component.selectRowsByIndexes([this.newRec]);
            } else {
                return false;
            }
            this.selectedRelationCopy = lodash.cloneDeep(this.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            var index = this.popUp75PnList().indexOf(e.data);
            if (this.relationDataEdited() == true && index != this.selectedRelationIndex) {
                e.cancel = true;
            }
            this.oldRecord.ncTracePopupDetailPk = e.data.ncTracePopupDetailPk;
            this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.popUp75PnList());
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == "serialNumber") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.serialNumber = args.value ? args.value.toUpperCase() : "";
                    this.relationDataEdited.set(true);
                };
            }
        };

        gridConfig.stateStoring = this.popUp75PnGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.popUp75PnGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    popUp75PnValueChanged(e: ValueChangedEvent) {
        this.selectedRelation.partNumber = e.value ? e.value.toUpperCase() : '';
        this.relationDataEdited.set(true);
    }

    loadPopup75PnData(): void {
        let params: NcBaseDTO = {
            "businessUnit": this.userData.businessUnit,
            "ncsn":         this.ncRecord.ncsn};
        this.ncDiscrepancyService.getNcPopup75Data(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gDllFormsRec.set(data.gDllFormsRec);
                    this.popup75ObjHeader = data.ncTracePopupHeader;
                    this.popup75Obj = data.popup75InfoObj;
                    this.popUp75PnList.set(data.popUp75PnList || []);
                    this.popUp75PnGrid().getGridInstance().refresh();
                }
            });
    }

    getNcSerialMaster(): void {
        let params: NcBaseDTO = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.ncRecord.businessUnit};

        this.ncDiscrepancyService.getNcSerialMaster(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.popUp75SerialNumList.set(data.ncSerialMasterList || []);
            }
        });
    }

    addPopup75Relation(): void {
        this.relationDataEdited.set(true);
        this.relationNewRecord.set(true);
        let params: NcTracePopupDetailInfoDTO = {
            "partNumber":           "",
            "partDesc":             "",
            "serialNumber":         "",
            "businessUnit":         this.userData.businessUnit,
            "ncTracePopupDetailPk": 0,
            "whoModified":          "",
            "dateModified":         null,
            "ncsn":                 this.ncRecord.ncsn,
            "popupId":              0
        };
        this.popUp75PnList.update(list => [...list, params]);
        this.selectedRelationIndex = this.popUp75PnList().length - 1;
        this.selectedRelation = this.popUp75PnList()[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.popUp75PnGrid().getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    deleteNcPopup75PnRelation(): void {
        let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.modelClickYes();
                }
            });
    }

    modelClickYes(): void {
        this.deleteRelation();
    }

    deleteRelation(): void {
        let params = {
            "ncTracePopupDetailInfo": [],
            "ncsn":                   this.popup75ObjHeader.ncsn,
            "businessUnit":           this.popup75ObjHeader.businessUnit,
            "isDeleting":             true
        };
        params.ncTracePopupDetailInfo.push(this.selectedRelation);
        this.tipSharedService.angularDataService.saveUpdateNcPopup75DetailData(params).pipe(map(response => response.body)).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.popUp75PnList.update(list => {
                    const newList = [...list];
                    newList.splice(this.selectedRelationIndex, 1);
                    return newList;
                });
                if (!listNullOrEmpty(this.popUp75PnList())) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.popUp75PnList()[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.popUp75PnList()[this.selectedRelationIndex];
                    }
                    let dataGrid = this.popUp75PnGrid().getGridInstance();
                    dataGrid.selectRows([this.selectedRelation], false);
                }
                this.popUp75PnList.set(data.popUp75PnList);
                this.popUp75PnGrid().getGridInstance().refresh();
            }
        });
    }

    saveUpdateNcPopup75PnRelation(): void {
        this.newRec = this.selectedRelationIndex;

        if (!this.selectedRelation.partNumber || !this.selectedRelation.serialNumber) {
            let warningMessage = (!this.selectedRelation.partNumber) ? this.lang().PLEASE_ENTER_VALID_PART_NUMBER : this.lang().PLEASE_ENTER_SERIAL_NUMBER;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.setParamOnError();
        } else {
            let params = {
                "ncTracePopupDetailInfo": [ this.selectedRelation ],
                "ncsn":                   this.popup75ObjHeader.ncsn,
                "businessUnit":           this.popup75ObjHeader.businessUnit,
                "isDeleting":             false
            };
            this.tipSharedService.angularDataService.saveUpdateNcPopup75DetailData(params).pipe(map(response => response.body)).subscribe(result => {
                if (result.message) {
                    if (result.message == "PLEASE_ENTER_VALID_PART_NUMBER") {
                        let warningMessage = this.lang().PLEASE_ENTER_VALID_PART_NUMBER;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.ncTracePopupDetailPk != 0) {
                            this.loadPopup75PnData();
                        }
                    } else {
                        let warningMessage = result.message;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.relationDataEdited.set(false);
                    this.relationNewRecord.set(false);
                    this.popUp75PnList.set(result.popUp75PnList);
                    this.popUp75PnGrid().getGridInstance().refresh();
                }
            });
        }
    }

    rowCancelChanges(): void {
        if (this.relationNewRecord() == true) {
            this.popUp75PnList.update(list => {
                const newList = [...list];
                newList.splice(this.selectedRelationIndex, 1);
                return newList;
            });
            if (!listNullOrEmpty(this.popUp75PnList())) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.popUp75PnList()[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.popUp75PnList()[this.selectedRelationIndex];
                }
                let dataGrid = this.popUp75PnGrid().getGridInstance();
                dataGrid.selectRows([this.selectedRelation], false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.popUp75PnList.update(list => {
                const newList = [...list];
                newList[this.selectedRelationIndex] = this.selectedRelationCopy;
                return newList;
            });
        }

        this.relationDataEdited.set(false);
        this.relationNewRecord.set(false);
    }

    //Find Form Start
    openPnFindFormForPopup75(index: number): void {
        this.isFromPopup75.set(true);
        let datagrid = this.popUp75PnGrid().getGridInstance();
        this.gridKey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.popUp75PnList());
        this.oldRecord = this.gridKey;
        this.insertPartNumber();
    }

    fillPartNumberInPopup75(data: GItemMaster): void {
        this.gridKey.partNumber = data.partNumber;
        this.gridKey.partDesc = data.partDesc;
        this.gridKey.businessUnit = this.userData.businessUnit;
        this.gridKey.whoModified = this.userData.loginId;
        this.gridKey.dateModified = null;
        this.relationDataEdited.set(true);
        this.relationNewRecord.set(true);
    }
    //Find Form End

    setParamOnError(): void {
        this.relationDataEdited.set(true);
        this.relationNewRecord.set(true);
    }

    getCurrentDate(): string {
        return dateToFrmtDateDetailed(new Date());
    }

    getPopup75SerialNumGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'sn',
                "caption":      lang["TRACEABLE_SERIAL_NUMBER"],
                "allowEditing": false
            }
        ];
        return columns;
    }

    getPopup75GridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["DETAIL_SUBCOMPONENT_PART_NUMBER"],
                "cellTemplate": "partNumberViewTemplate",
                "editCellTemplate": "partNumberEditTemplate"},
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang["SERIAL_NUMBER"]},
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "caption":      lang["PART_DESCRIPTION"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'partCritDesc',
                "caption":      lang["PART_CRITICALITY_DESC"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang["DATE_REVISED"],
                "allowEditing": false
            }
        ];
        return columns;
    }

    // Save Serial Grid Qty Edit
    saveQtyEditClick(): void {
        this.serialAssignGrid().getGridInstance().saveEditData().then(() =>{
            if (this.validateQtyForSaving()) {
                let dataToSave = lodash.cloneDeep(this.serialAssignGridData());
                dataToSave.forEach((elem) => {
                    elem.transactSn = elem.ncTransactSn;
                });
                let params: UpdateTraceableQtyRequestDTO = {
                    "businessUnit":        this.ncRecord.businessUnit,
                    "traceGridDataToSave": dataToSave,
                    "screenName":          "NC_DESC",
                    "ncLetter":            this.ncLineItem.ncLetter,
                    "ncsn":                this.ncRecord.ncsn
                };
                this.ncDiscrepancyService.updateNcTraceQty(params).subscribe(data =>{
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.serialAssignGridData.set(lodash.cloneDeep(this.originalSerialAssignGridData));
                        this.saveCancelQtyDisable.set(true);
                        this.qtyError.set(false);
                        // super.ncDataWasSaved();
                    } else {
                        this.saveCancelQtyDisable.set(true);
                        this.qtyError.set(false);
                        // super.ncDataWasSaved();
                        this.originalSerialAssignGridData = lodash.cloneDeep(this.serialAssignGridData());
                        this.updateQuantityBasedOnGrid();
                        this.saveData(false, false);
                    }
                });
            }
        });
    }

    cancelQtyEditChanges(): void {
        this.serialAssignGridData.set(lodash.cloneDeep(this.originalSerialAssignGridData));
        this.saveCancelQtyDisable.set(true);
        this.qtyError.set(false);
        // super.ncDataWasSaved();
    }

    validateQtyForSaving(): boolean {
        for (let i = 0;i < this.serialAssignGridData().length;i++) {
            if (!this.serialAssignGridData()[i].quantity || this.serialAssignGridData()[i].quantity <= 0) {
                this.tipSharedService.messageDialogBoxService.show(this.lang().QUANTITY_CANNOT_BE_LESS_THAN_OR_EQUAL_TO_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.serialAssignGridData.set(lodash.cloneDeep(this.originalSerialAssignGridData));
                this.saveCancelQtyDisable.set(true);
                return false;
            } else if (this.qtyError()) {
                this.cancelQtyEditChanges();
                return false;
            }
        }
        return true;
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
        setHtmlConfigToComponent(this.standardDispCommentsComponent(), editorConfig);
    }

    openWcaComments(): void {
        this.caCommentsModel.set("");
        this.causeAttachmentSettings = { ...this.causeAttachmentSettings, attachmentGrp: 0 };
        this.caAttachmentSettings = { ...this.caAttachmentSettings, attachmentGrp: 0 };
        this.prevCauseAttachGrp = 0;
        this.prevCaAttachGrp = 0;
        showModal('#wcaCommentModel');

        let params: NcCaCoLetterRequestDTO = {
            "businessUnit": this.ncLineItem.businessUnit,
            "ncsn":         this.ncLineItem.ncsn,
            "ncLetter":     this.ncLineItem.ncLetter};
        this.ncDiscrepancyService.getNcCaCoLetter(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data && data.nclineC) {
                        this.causeAttachmentSettings = { ...this.causeAttachmentSettings, attachmentGrp: data.nclineC.attachGrpCause };
                        this.caAttachmentSettings = { ...this.caAttachmentSettings, attachmentGrp: data.nclineC.attachGrpCa };
                        this.prevCauseAttachGrp = data.nclineC.attachGrpCause;
                        this.prevCaAttachGrp = data.nclineC.attachGrpCa;
                        let params1: MemoRequestDTO = {
                            "moduleType":   "NC",
                            "rStatus":      "A",
                            "mtsn":         data.nclineC.causeMtsn,
                            "businessUnit": data.nclineC.businessUnit
                        };
                        if (params1.mtsn != null && params1.mtsn != 0) {
                            this.ncDiscrepancyService.getMemoText(params1).subscribe(data1 => {
                                if (data1.message) {
                                    this.tipSharedService.messageDialogBoxService.show(data1.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.causeCommentsModel.set(data1.text);
                                }
                            });
                        }
                        let params2: MemoRequestDTO = {
                            "moduleType":   "NC",
                            "rStatus":      "A",
                            "mtsn":         data.nclineC.correctMtsn,
                            "businessUnit": data.nclineC.businessUnit
                        };
                        if (params2.mtsn != null && params2.mtsn != 0) {
                            this.ncDiscrepancyService.getMemoText(params2).subscribe(data1 => {
                                if (data1.message) {
                                    this.tipSharedService.messageDialogBoxService.show(data1.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.caCommentsModel.set(data1.text);
                                }
                            });
                        }
                    }
                }
            });
    }

    saveWcaComments(): void {
        hideModal('#wcaCommentModel');
        this.ncLineItem.causeCommentText = this.causeCommentsModel();
        this.ncLineItem.caCommentText = this.caCommentsModel();
        this.ncLineItem.wcaCommentsEdited = true;
        this.ncLineItem.attachGrpCause = this.causeAttachmentSettings.attachmentGrp;
        this.ncLineItem.attachGrpCa = this.caAttachmentSettings.attachmentGrp;
        this.saveData();
    }

    cancelWcaComments(): void {
        this.ncLineItem.wcaCommentsEdited = false;
    }

    saveCauseAttachment(attach: number): void {
        this.causeAttachmentSettings = { ...this.causeAttachmentSettings, attachmentGrp: attach };
    }

    saveCaAttachment(attach: number): void {
        this.caAttachmentSettings = { ...this.caAttachmentSettings, attachmentGrp: attach };
    }

    setEditorConfigCa(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.caCommentsComponent(), editorConfig);
    }

    setEditorConfigCo(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.causeCommentsComponent(), editorConfig);
    }

    disableCaGenerate(): void {
        if (this.ncLineItem && !isNullOrEmpty(this.ncLineItem.canumber)) {
            this.domain.hasCaNumber.set(true);
        } else {
            this.domain.hasCaNumber.set(false);
        }
    }

    traceableHistoryClick(): void {
        let params: NcSerialCreateDTO = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "ncLetter":     this.ncLineItem.ncLetter,
            "lineNumber":   this.ncLineItem.lineNumber
        };
        this.ncDiscrepancyService.getAllocatedBasedOnLetter(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.ncSerialMasterList) {
                        this.openTraceableHistory(data.ncSerialMasterList);
                    }
                }
            });
    }

    openTraceableHistory(serialList: NcSerialMaster[]): void {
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
        this.ncDiscrepancyService.getNcTraceableHistory(params).subscribe(data =>{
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
                "cellTemplate": "ncNumberTraceableHistory"},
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
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   lang["LOT_CODE"]
            },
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
            this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": ncsn, "parentncsn": this.ncRecord.ncsn });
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
        if (this.ncRecord && this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F') {
            return true;
        }
        return false;
    }

    defectLocationChanged(): void {
        this.loadDefectCodeBasedOnDefLocation();
        this.dataModified();
    }

    processCodeChanged(): void {
        this.loadDefectCodeBasedOnProc();
        this.dataModified();
    }

    expendOrHideSubAssyPanel(): void {
        if (this.ncLineItem && (this.ncLineItem.referenceDesignator || this.ncLineItem.dispPn || this.ncLineItem.dispPnSn)) {
            ($('#subAssayCollapse') as any).collapse('show');
        } else {
            this.getCollapsiblePanelState('#subAssayCollapse', this.enums.GRID_CONTAINERS_GENERIC_NAMES.NC_DISCREPANCY_SUBASSY_PANEL);
        }
    }

    isEligibleToInitUpdateConfigFromDiscrepancy(ncType: NcTypeExtDTO, ncLineItem: any): boolean {
        let dispCodeList = lodash.get(ncLineItem, 'ncPreDispCodes', []);
        return this.isEligibleToInitUpdateTC(ncLineItem, dispCodeList) && lodash.get(ncType, 'allowConfigUpdateNew', null) == 'T';
    }

    saveConfigFromNcDiscrepancy(): Promise<void> {
        let promise = new Promise<void>(resolve => this.domain.updateConfigFromModalPromise = resolve);
        let ncType = this.ncType;
        let ncLineItem = this.ncLineItem;
        if (this.isEligibleToInitUpdateConfigFromDiscrepancy(ncType, ncLineItem)) {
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

    prepateDefectCodes(): void {
        if (this.ncData && this.ncData.ncDefectCodes) {
            this.ncLineItem.ncDefectCodes = lodash.cloneDeep(this.ncData.ncDefectCodes);
            this.ncLineItem.ncDefectCodes.forEach(code => code.disabled = false);
            this.ncLineItem.ncDefectCodes.sort((a, b) => (a.defectCode > b.defectCode) ? 1 : -1);
            this.ncLineItem.ncDefectCodes.unshift({"defectCode": ""});
        }

        this.addDeletedItemToListIfSelected(this.ncLineItem, 'ncDefectCodes', 'defectCode', ['defectCode']);
        let selectedDefectCode: GDefectCodesExtended = this.ncLineItem.ncDefectCodes.find(x => x.defectCode == this.ncLineItem.defectCode);
        if (selectedDefectCode && isNullOrUndefined(selectedDefectCode.defLongDesc)) {
            selectedDefectCode.defLongDesc = this.ncData.allNcDefectCodes?.find(x => x.defectCode == this.ncLineItem.defectCode)?.defLongDesc;
        }
    }

    updateDefectCodeIfInactive(): Promise<void> {
        if (this.lineItemDefectCodeNotInDropdown()) {
            let params: DefectCodeFindFormRequestDTO = {
                "defectCode":   this.ncLineItem.defectCode,
                "businessUnit": this.ncLineItem.businessUnit,
                "rStatus":      "I"
            };
            return firstValueFrom(this.ncDiscrepancyService.getInactiveDefectCode(params))
                .then(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.defectRecord) {
                        this.inactiveDefectCode = data.defectRecord;
                        this.inactiveDefectCode.disabled = true;
                        this.ncLineItem.ncDefectCodes.push(this.inactiveDefectCode);
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    lineItemDefectCodeNotInDropdown(): boolean {
        return this.ncLineItem.defectCode &&
            this.ncLineItem.ncDefectCodes.findIndex(code => code.defectCode == this.ncLineItem.defectCode) == -1;
    }

    detailTaskPlanReqValue(disposition) {
        if (!this.isVisibleDetailTaskPlanReq()) return 'F';
        return (this.ncType.activatePre === 'T' && this.ncType.activateTaskPlanningDis === 'T') ? 'T'
            : (this.ncType.activateDis === 'F' && this.checkDispositionCodeTaskPlanRelExists(disposition, this.ncTypeTaskPlanTemplates) === 'T') ? 'T' : 'F';
    }

    changeDisposition(): void {
        this.ncLineItem.detailTaskPlanReq = this.detailTaskPlanReqValue(this.ncLineItem.disposition);
        if (this.ncLineItem.detailTaskPlanReq === 'T'
        && this.isNCDescriptionTaskPlanTextRequired(this.ncLineItem.detailTaskPlanReq, this.ncLineItem.disposition, this.ncTypeTaskPlanTemplates)
        && !(this.ncType.activatePre === 'T' && this.ncType.activateTaskPlanningDis === 'T'))  {
            this.ncLineItem.ncDesc = this.getNcDescText();
            this.ncLineItem.isTextRevised = 'T';
        } else if (this.ncLineItem.ncDesc && (this.ncLineItem.ncDesc.includes(this.lang().NC_DESCRIPTION_TASK_PLAN) || this.ncLineItem.ncDesc === this.lang().NC_DESCRIPTION_TASK_PLAN)) {
            let formattedTaskPlanText = '<p>' + this.lang().NC_DESCRIPTION_TASK_PLAN + '</p>';
            if (this.ncLineItem.ncDesc.includes(formattedTaskPlanText)) {
                this.ncLineItem.ncDesc = this.ncLineItem.ncDesc.replace(formattedTaskPlanText, '');
            } else {
                this.ncLineItem.ncDesc = this.ncLineItem.ncDesc.replace(this.lang().NC_DESCRIPTION_TASK_PLAN, '');
            }
            this.ncLineItem.ncDesc = this.ncLineItem.ncDesc.replace('<p><br></p>', '');
            this.ncLineItem.isTextRevised = 'T';
        }
        this.checkForTaskPlan.set((this.ncLineItem.detailTaskPlanReq === 'T'));
        this.dataModified();
    }

    isSameDispositionCodeTaskPlanTemplates(): Promise<boolean> {
        if (this.shouldCheckDispositionTaskPlanTemplates()) {
            let oldDispTaskPlansPromise = this.getTaskPlanTemplates(this.ncLineItemOrig.disposition);
            let currDispTaskPlansPromise = this.getTaskPlanTemplates(this.ncLineItem.disposition);
            return new Promise((resolve) => {
                Promise.all([ oldDispTaskPlansPromise, currDispTaskPlansPromise ])
                    .then(([ oldDispTaskPlans, currDispTaskPlans ]) => {
                        if (this.shouldCompareTaskPlanTemplates(oldDispTaskPlans, currDispTaskPlans)) {
                            let taskPlanMatchFound = true;
                            oldDispTaskPlans.forEach(oldtaskPlanTemplates => {
                                taskPlanMatchFound = taskPlanMatchFound
                                    && currDispTaskPlans.some((currTaskPlanTemplates) => {
                                        resolve(this.compareTaskPlanTemplates(oldtaskPlanTemplates, currTaskPlanTemplates));
                                    });
                            });
                            this.showOverWriteTaskPlan.set(!taskPlanMatchFound);
                        }
                    });
            });
        }
        return Promise.resolve(true);
    }

    shouldCheckDispositionTaskPlanTemplates(): boolean {
        return this.ncLineItemOrig &&  !isNullOrEmpty(this.ncLineItemOrig.disposition)
        && this.ncLineItem && !isNullOrEmpty(this.ncLineItem.disposition)
        && this.ncLineItemOrig.disposition != this.ncLineItem.disposition && this.ncLineItem.detailTaskPlanReq === 'T';
    }

    shouldCompareTaskPlanTemplates(oldDispTaskPlans, currDispTaskPlans): boolean {
        return !listNullOrEmpty(oldDispTaskPlans) && !listNullOrEmpty(currDispTaskPlans);
    }

    compareTaskPlanTemplates(oldtaskPlanTemplates: NcTaskPlanTemplateResponseDTO, currTaskPlanTemplates: NcTaskPlanTemplateResponseDTO) {
        return lodash.isEqual(oldtaskPlanTemplates, currTaskPlanTemplates);
    }

    checkAddTaskTemplate(): Promise<void> {
        this.taskPlanTemplates.set([]);
        this.taskPlanTemplateLower.set([]);
        this.taskPlanTemplateUpperGridConfig.set(this.getTaskPlanTemplateUpperGridConfig());
        this.taskPlanTemplateLowerGridConfig.set(this.getTaskPlanTemplateLowerGridConfig());
        let request = {
            "ncType":       this.ncRecord.ncType,
            "disposition":  this.ncLineItem.disposition,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.ncDiscrepancyService.getTaskPlanTemplate(request))
            .then(data => {
                if (data.message) {
                    this.navigate(['/error'], { "data": data.message });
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
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateUpperGridContainer)
        gridConfig.columns = this.ncDiscrepancyService.getTaskPlanGridTemplateUpperColumns(this.lang());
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
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateLowerGridContainer)
        gridConfig.columns = this.ncDiscrepancyService.getTaskPlanGridTemplateLowerColumns(this.lang());
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.taskPlanTemplateLowerGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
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
        setHtmlConfigToComponent(this.templateSelectCommentsComponent(), editorConfig);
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
                this.ncDiscrepancyService.getMemoText(ncTaskTemplateCodeTextReqDto)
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

    updateAttachmentAndMemoText(selectedRows: NcTaskPlanTemplateLower[], lastSequence: number) {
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
                let promise = this.tipSharedService.angularDataService.copyAttachments(copyAttachmentsDTO)
                    .subscribe(result => {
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
                    let promise = this.ncDiscrepancyService.getMemoText(ncTaskCodeTextReqDto)
                        .subscribe(data => {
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

    insertTask(selectedRows, lastSequence) {
        this.ncTaskPlanGridData = [];
        if (!selectedRows) {
            return;
        }

        for (let i = 0; i < selectedRows.length; i++) {
            let taskObject: NcTaskPlanExtended = {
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
                "preventPriorTaskEditSeq": selectedRows[i].preventPriorTaskEditSeq,
                "isInspectionCompleteViewOnly": false,
                "isTaskCompleteViewOnly": false
            };
            this.ncTaskPlanGridData.push(taskObject);
        }
        this.saveTaskPlans();
    }

    saveTaskPlans(): Promise<void> {
        let ncLettersList = [ this.ncLineItem.ncLetter ];
        let lineNumbers = [ 1 ];
        let request: NcTaskPlanUpdateDTO = {
            "businessUnit": this.userData.businessUnit,
            "ncsn":         this.ncRecord.ncsn,
            "loginId":      this.userData.loginId,
            "ncTaskPlans":  this.ncTaskPlanGridData,
            "letters":      ncLettersList,
            "lineNumbers":  lineNumbers
        };

        return firstValueFrom(this.ncDiscrepancyService.saveNcTaskPlans(request))
            .then(data => {
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.lang()[message];
                    }
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (!listNullOrEmpty(data.ncTaskPlans)){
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

    isTaskCompleteEditable(taskPlanType: string): boolean {
        if ( (this.ncRecord.ncStatus.toLowerCase() == 'wpd' || this.ncRecord.ncStatus.toLowerCase() == 'wd' || this.ncRecord.ncStatus.toLowerCase() == 'wca' || this.ncRecord.ncStatus.toLowerCase() == 'wcl') ) {//&& request.ncPwadmin.allowMarkTaskComplete == 'T') {
            switch (taskPlanType.toLowerCase()) {
                case 't':
                    return true;
                case 'i':
                    return false;
                case 'b':
                    return true;
                default:
                    $log.error('isTaskCompleteEditable - invalid case: ', taskPlanType);
                    return false;
            }
        } else {
            return false;
        }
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
                    $log.error('isInspectionCompleteEditable - invalid case: ', taskCode);
                    return false;
            }
        } else {
            return false;
        }
    }

    updateNcLineItem(): void {
        if (this.currentNumber && this.currentNumber > -1) {
            this.setNcLIneItem(this.getNCLineDiscrepancy(this.currentNumber));
        } else {
            if (this.currentLetterScope.currentNumber > -1) {
                this.setNcLIneItem(this.getNCLineDiscrepancy(this.currentLetterScope.currentNumber));
            }
        }
        this.populateCodes();
    }

    cancelTasksUsingTemplate(): void {
        this.taskTemplateModalOpened.set(false);
        if (this.forceProcessChildNc()) {
            this.processChildNc();
        }
    }

    moveToTaskPlan(): void {
        let params = {
            "currentLetter":    this.ncLineItem.ncLetter,
            "fromState":        this.tipSharedService.stateInfoService.getCurrentState(),
            "recordIsViewOnly": !(this.domain.userHasEditAccess() && this.screenPerm() && this.domain.relatedNcTypeAllowsEdit()) || this.domain.lockedByOther(),
            "lineNumber":       1,
            "currentNumber":    this.currentLetterScope.currentNumber,
            "currentDisp":      this.ncLineItem.disposition
        };
        super.navigateToPage('nctaskplan', params);
    }

    isVisibleDetailTaskPlanReq(): boolean {
        let isVisible = this.lookUpUIElementById.get("detailTaskPlanReq").isVisible;
        lodash.forEach(this.NCDrawerView(), (element) => {
            if (element.id === 'detailTaskPlanReq') {
                isVisible = false;
            }
        });
        return isVisible;
    }

    allowNavNextLine(): boolean {
        if (!isNullOrEmpty(this.ncData) && !isNullOrEmpty(this.ncData.nclines)
        && (this.currentLetterScope.currentNumber != null || this.currentLetterScope.currentNumber != undefined)
        && this.ncData.nclines.length - 1 > this.currentLetterScope.currentNumber
        && !this.isFromNcUIConfig() && !this.domain.isNcUpdating()) {
            return false;
        }
        return true;
    }

    allowNavPreviousLine(): boolean {
        if (!isNullOrEmpty(this.ncData) && !isNullOrEmpty(this.ncData.nclines)
        && (this.currentLetterScope.currentNumber != null || this.currentLetterScope.currentNumber != undefined)
        && this.currentLetterScope.currentNumber > 0
        && !this.isFromNcUIConfig() && !this.domain.isNcUpdating()) {
            return false;
        }
        return true;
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

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        this.ncLineItem.responsibleUser = rows[0].loginId;
        // Trigger OnPush change detection for tip-qa-ui-signal components
        this.refreshDataSource.update(v => v + 1);
        this.dataModified();
    }

    responsibleUserChanged(): void {
        this.dataModified();
        this.acceptedWarning.set(false);
    }

    partNumberChanged(): void {
        this.dataModified();
        this.acceptedWarning.set(false);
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
            } else {
                this.clickSplittedWarningNo();
            }
        });
	}

    clickSplittedWarningYes(): void {
        this.splittedWarningMsgs.splice(0, 1);
        this.showNextSplittedWarningMessage();
    }

    clickSplittedWarningNo(): void {
        if (this.warningMessage == "RESPONSIBLE_USER_INVALID") {
            $("#responsibleUser").trigger("focus");
        } else if (this.warningMessage == "SUBASSY_COMPONENT_PART_NUMBER_WARN") {
            $("#dispPn").trigger("focus");
        }
    }

    getAllAttachments() {
        this.discrepancyAttachSettings = { ...this.discrepancyAttachSettings, attachmentGrp: this.ncLineItem.attachmentGrp, revision: (this.discrepancyAttachSettings?.revision ?? 0) + 1 };
        const ncDescEl = this.lookUpUIElementById?.get("ncDesc");
        if (ncDescEl) ncDescEl.attachmentSettings = this.discrepancyAttachSettings;

        this.investigationAttachSettings = { ...this.investigationAttachSettings, attachmentGrp: this.ncLineItem.attachmentGrpInvestigation, revision: (this.investigationAttachSettings?.revision ?? 0) + 1 };
        const ncInvestEl = this.lookUpUIElementById?.get("ncInvestigation");
        if (ncInvestEl) ncInvestEl.attachmentSettings = this.investigationAttachSettings;
    }

    updateDmWhereUsedListForNcDiscrepancy(): void {
        let dmAttachmentBarComponents: TipAttachmentBarComponent[] = [];
        if (this.ncLineItem.wcaCommentsEdited) {
            dmAttachmentBarComponents = [this.causeAttachment(), this.caAttachment()];
            const causeSettings = this.causeAttachment().settings();
            const caSettings = this.caAttachment().settings();

            this.causeAttachmentSettings = {
                ...causeSettings,
                prevAttachGrp: this.prevCauseAttachGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.ncData().ncPn, null, "Cause Description", this.ncRecord.ncsn)
            };
            this.caAttachmentSettings = {
                ...caSettings,
                prevAttachGrp: this.prevCaAttachGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.ncData().ncPn, null, "Corrective Action Description", this.ncRecord.ncsn)
            };
        }
        let discrepancyAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "ncDesc");
        if (discrepancyAttachment) {
            dmAttachmentBarComponents.push(discrepancyAttachment);
            const discSettings = discrepancyAttachment.settings();
            this.discrepancyAttachSettings = {
                ...discSettings,
                prevAttachGrp: discSettings.attachmentGrp,
                dmWhereUsedDTOList: []
            };
        }
        let investigationAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "ncInvestigation");
        if (investigationAttachment) {
            dmAttachmentBarComponents.push(investigationAttachment);
            const investSettings = investigationAttachment.settings();
            this.investigationAttachSettings = {
                ...investSettings,
                prevAttachGrp: investSettings.attachmentGrp,
                dmWhereUsedDTOList: []
            };
        }
        for (let savedLine of this.ncData.nclines) {
            let prevLine = this.ncDataCopy.nclines?.find(row => row.nclinePk == savedLine.nclinePk);
            if (discrepancyAttachment && (!prevLine || savedLine.attachmentGrp != prevLine.attachmentGrp)) {
                let tempObjForDmWhereDTO = {
                    moduleType:     this.discrepancyAttachSettings.moduleType,
                    businessUnit:   this.discrepancyAttachSettings.businessUnit,
                    partAssetNum:   this.domain.ncData().ncPn,
                    critTaskSerial: null,
                    seqSuppNum:     this.ncRecord.ncsn.toString(),
                    attachBarName:  "Nonconformance Description"};
                this.discrepancyAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevLine ? prevLine.attachmentGrp : 0,
                    attachmentGrp: savedLine.attachmentGrp ?? 0,
                    ...tempObjForDmWhereDTO});
            }
            if (investigationAttachment && (!prevLine || savedLine.attachmentGrpInvestigation != prevLine.attachmentGrpInvestigation)) {
                let tempObjForDmWhereDTO = {
                    moduleType:     this.investigationAttachSettings.moduleType,
                    businessUnit:   this.investigationAttachSettings.businessUnit,
                    partAssetNum:   this.domain.ncData().ncPn,
                    critTaskSerial: null,
                    seqSuppNum:     this.ncRecord.ncsn.toString(),
                    attachBarName:  "Discrepancy Investigation"};
                this.investigationAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevLine ? prevLine.attachmentGrpInvestigation : 0,
                    attachmentGrp: savedLine.attachmentGrpInvestigation ?? 0,
                    ...tempObjForDmWhereDTO});
            }
        };

        // Build settings array
        let dmAttachmentSettings: TipAttachmentSettings[] = [];
        if (this.ncLineItem.wcaCommentsEdited) {
            dmAttachmentSettings.push(this.causeAttachmentSettings, this.caAttachmentSettings);
        }
        if (discrepancyAttachment) {
            dmAttachmentSettings.push(this.discrepancyAttachSettings);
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
        const taskPlanSettings = this.ncTaskTemplateCodeAttach().settings();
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
            this.ncTaskTemplateCodeAttach().attachmentService,
            this.ncTaskTemplateCodeAttach().lang()
        );
    }

    getNcDescText() {
        let desc = '';
        if (this.ncType.activateDis === 'F') {
            if (this.ncLineItem.ncDesc && this.ncLineItem.ncDesc.includes(this.lang().NC_DESCRIPTION_TASK_PLAN)) {
                return this.ncLineItem.ncDesc;
            }
            desc = this.lang().NC_DESCRIPTION_TASK_PLAN;
            desc += (this.ncLineItem.ncDesc) ? ('<br><br>' + this.ncLineItem.ncDesc) : '';
        } else {
            desc = this.lang().NC_DESCRIPTION_TASK_PLAN;
        }
        return desc;
    }

    isQuantityGreaterThanActualTraceableQty(editingRow: NcSerialDiscrepancy, newQuantity: number) {
        let traceableRow = this.ncData.serialMaster.find(item => item.transactSn == editingRow.ncTransactSn);
        return newQuantity > traceableRow.quantity;
    }

    popupDataOkclicked(): void {
        if (this.isPopupRequired()) {
            let updatedNcLine = this.ncData.nclines.find(ncLine => ncLine.ncLetter == this.domain.popupOkClickedData().letter);
            updatedNcLine.isLetterUpdating = "T";
            updatedNcLine.popupComplete = 'T';
            this.saveData();
        }
    }

    checkAutoDisplayPopup(): void {
        let isAutoDisplayPopup = (this.ncType && this.ncType.frcDsplyPrePop == 'T' && (this.ncStatusPermitsAutoDisplay(this.domain.ncData().ncRecord.ncStatus))) ? true : false;
        if (isAutoDisplayPopup) {
           this.openPopup(this.ncType.typePrePopup);
        }
    }

    ncStatusPermitsAutoDisplay(ncStatus: string) {
        return ncStatus == 'NEW' || ncStatus == "WPD" || ncStatus == 'SPR';
    }

    isPopupRequired() {
        return (this.ncType?.frcCmpltNewPop == 'T' && (this.ncRecord?.ncStatus == 'NEW' || this.ncRecord?.ncStatus == "SPR"))
        || (this.ncType?.frcCmpltPrePop == 'T' && this.ncRecord?.ncStatus == 'WPD');
    }

    checkPopupDataCompleted(): Promise<void> {
        return new Promise((resolve,reject) => {
            if (this.ncType.typePrePopup == TIP_POPUP_IDS.NC_DEVICE_HISTORY_POPUP && this.isPopupRequiredIdn()) {
                if (this.ncRecord.popupComplete !== 'T') {
                    this.warningMessage = this.getVariMessage('POPUP_IS_INCOMPLETE');
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    reject();
                    return;
                }
            }

            if ( !this.isPopupRequired() || this.isPopupComplete('T', this.ncData.nclines, this.getPrePopupWarningMessage())) {
                resolve();
            } else {
                reject();
            }
        });
    }

    isPopupDetailsDisabled(): boolean {
        return !this.ncType?.typePrePopup || this.isFromNcUIConfig()
            || (this.isPopup75ModalReadOnly() && this.ncType?.typePrePopup === 75)
            || !this.domain.relatedNcTypeAllowsEdit() || !this.ncLineItem || !this.ncLineItem?.ncLetter;
    }

    getPrePopupWarningMessage(): string {
        switch (this.ncType.typePrePopup) {
            case TIP_POPUP_IDS.NC_PREDISP_POPUP_7:
                return this.getVariMessage('REQUIRED_FIELDS_NOT_POPULATED_FOR_POPUP');
            case TIP_POPUP_IDS.NC_DEVICE_HISTORY_POPUP:
                return this.getVariMessage('POPUP_IS_INCOMPLETE');
            default:
                return null;
        }
    }
}
