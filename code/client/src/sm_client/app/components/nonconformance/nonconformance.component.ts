'use strict';

import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, ViewChild, AfterViewInit, ElementRef, viewChild, effect, signal, inject } from '@angular/core';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { Router, RouterModule } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import NonconformanceDomain from './nonconformance.domain';
import NonconformanceService from './nonconformance.service';
import { ExtendedNonconformanceDTO, NcLineItem, NonconformanceCommonController } from './nonconformanceCommon.controller';
import lodash, { isNull } from 'lodash';
import { isNullOrUndefined, isNullOrEmpty, objectIsEmpty, isNullOrEmptyZeroAsNotNull, isNullOrUndefinedOrOnlySpaces } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from '../../utils/observableUtils';
import { frmtDateToDate } from '../../utils/dateUtils';
import { NcCustomData } from 'src/sm_client/app/common/dataservice/domain/ncCustomData.model';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { hideModal, showModal } from '../../utils/htmlComponentUtils';
import { SaveLabelDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLabelDataRequestDTO.model';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { EmailDataType, TipEmailReportComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.component';
import { NcReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncReportRequestDTO.model';
import { VendorContactInfoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/vendorContactInfoRequestDTO.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { NonconformanceGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model';
import { TipSfeClockComponent } from 'src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../utils/dxUtils/dxHtmlUtils';
import { NcReverseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncReverseRequestDTO.model';
import { GApprGroupsToLoginRel } from 'src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { TraceableElementDTO } from 'src/sm_client/app/common/dataservice/dto/traceableElementDTO.model';
import { NonconformSplitTraceRequestDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformSplitTraceRequestDTO.model';
import { NonconformSplitLetterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformSplitLetterRequestDTO.model';
import { NcKeyDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncKeyDataDTO.model';
import Query from "devextreme/data/query"
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { AuditTrailCustomDataParams, TipAuditTrailComponent } from '../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { NcTypeSetupDomain } from './ncAdministration/ncTypeSetup/ncTypeSetup.domain';
import { StepOrderFindFormComponent, StepOrderFindFormEventType } from 'src/sm_client/app/components/common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component';
import { SerialAssignFindFormComponent, SerialAssignFindFormEventType } from 'src/sm_client/app/components/common/findFormAngular/serialAssignFindForm/serialAssignFindForm.component';
import { NclineListDTO } from 'src/sm_client/app/common/dataservice/dto/nclineListDTO.model';
import { NcLineDDTO } from 'src/sm_client/app/common/dataservice/dto/ncLineDDTO.model';
import { NcPwadminExt } from 'src/sm_client/app/common/dataservice/domain/ncPwadminExt.model';
import { TipSfeIncompleteOperationComponent } from 'src/sm_client/app/components/common/tipSfeIncompleteOperation/tipSfeIncompleteOperation.component';
import { BaseNonconformanceDTO } from 'src/sm_client/app/common/dataservice/dto/baseNonconformanceDTO.model';
import { PurchasingDetailRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailRequestDTO.model';
import { PurchasingDetailReceipt } from 'src/sm_client/app/common/dataservice/domain/purchasingDetailReceipt.model';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { NonconformanceDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformanceDTO.model';
import { NcProcessReport } from 'src/sm_client/app/common/dataservice/domain/ncProcessReport.model';
import { NcSubscriptionComponent } from './nc-subscription/nc-subscription.component';
import { PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { listNullOrEmpty } from '../../utils/listUtils';
import { LinkedCaCreationParams, TipLinkedCaCreationPromptComponent } from '../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.component';
import { NcWorkFlowHoldStatusPromptComponent } from "../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.component";
import { ReassigneeFindFormComponent } from '../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { ShopFloorExecutionDomain } from '../shopFloorExecution/shopFloorExecution.domain';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX, REQUIRED_LINE_NUM_FOR_TIP_POPUP } from 'src/sm_client/app/components/common/enums-angular';
import { NonconformanceTaskLoadRequestDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformanceTaskLoadRequestDTO.model';
import { map } from 'rxjs/operators';
import { Popup5WhyComponent } from '../5WhyPopup/5WhyPopup.component';
import { copyLinkToClipboard } from '../../utils/clipboardUtils';
import { ClipboardLinkParamsType } from '../../utils/utilTypes';
import { priorStepOrdersIncomplete } from '../../utils/priorStepOrdersIncompleteUtils';
import { popupOkClickType, TipPopupComponent } from '../tipBasicComponents/tip-popup/tip-popup.component';
import { BaseRequestDTO } from '../../common/dataservice/dto/baseRequestDTO.model';
import { QueryBuilderQueryType, QuerySourceType } from '../tipBasicComponents/query-builder/query-builder.types';
import { NcSerialCreateListDTO } from '../../common/dataservice/dto/ncSerialCreateListDTO.model';
import { TaskPlanDataDTO } from '../../common/dataservice/dto/taskPlanDataDTO.model';
import { NcSerialDisp } from '../../common/dataservice/domain/ncSerialDisp.model';
import { NcSQMListDTO } from '../../common/dataservice/dto/ncSQMListDTO.model';
import { NcTypeListModal, NcTypeListParams } from '../common/ncTypeListModal/ncTypeListModal.component';
import { NcTypeRecResponseDTO } from '../../common/dataservice/dto/ncTypeRecResponseDTO.model';
import { NcTypeExtDTO } from '../../common/dataservice/dto/ncTypeExtDTO.model';
import { TipNavigationBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-nav-bar/tip-nav-bar.component';

class ProcessReportType implements NcReportRequestDTO {
	letters?: string[];
	reportType?: string;
    reportOption?: string;
    useEmail?: boolean;
    printRelatedAttachments?: boolean;
    showSqlQueryOnReport?: boolean;
    includePopUpInformation?: boolean;
    headerImage?: boolean;
    showSubassy?: boolean;
    includeSerials?: boolean;
    includeNonSerials?: boolean;
    onlySelectedLines?: boolean;
    customerReportable?: boolean;
    ncLabelVersion?: number;
    selectedLetters?: string[];
}
type SplitLetterDataType = {
    lineQty?: number;
    ncLetter?: string;
    disposition?: string;
    causeCode?: string;
    defectCode?: string;
    defectLocation?: string;
    onlyLetter?: string;
}

@Component({
	selector: 'nonconformance',
	templateUrl: './nonconformance.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        DxHtmlEditorModule,
        ReassigneeFindFormComponent,
        PartNumberFindFormComponent,
        TipDownloadFileComponent,
        TipAttachmentBarComponent,
        TipEmailReportComponent,
        TipAuditTrailComponent,
        TipSfeClockComponent,
        TipInfoDrilldownComponent,
        TipLinkedCaCreationPromptComponent,
        NcSubscriptionComponent,
        NcWorkFlowHoldStatusPromptComponent,
        GridComponent,
        StepOrderFindFormComponent,
        SerialAssignFindFormComponent,
        PartNumberFindFormComponent,
        ReassigneeFindFormComponent,
        Popup5WhyComponent,
        TipPopupComponent,
        NcTypeListModal,
        TipSfeIncompleteOperationComponent,
        TipNavigationBarComponent
    ]
  })
export class NonconformanceComponent extends NonconformanceCommonController  implements OnInit, OnDestroy, AfterViewInit {

	// TFS 2603931 — gates the spurious NC record-lock pop-up fix on BU switch.
	private readonly featureFlagService = inject(FeatureFlagService);

	purchasingDetailGridContainer: string;
	purchasingDetailGenericName: string;
    purchasingDetailGridConfig: TipGridConfig<PurchasingDetailReceipt>;
    purchasingDetailGridHelper: GridHelper;
	ncLetterListGridContainer: string;
	ncLetterListGenericName: string;
    ncLetterListGridConfig: TipGridConfig<NcLineDDTO>;
    ncLetterListGridHelper: GridHelper;
	ncCaTypeGridContainer: string;
	ncSubscriptionGridContainer: string;
	keyDataGridContainer: string;
	forceReassignContainer: string;
	splitGridContainer: string;
	splitLetterContainer: string;
	keyDataGridConfig: TipGridConfig<NcKeyDataDTO> = null;
	keyDataGridData: NcKeyDataDTO[] = [];
	keyDataCurrentData: NcKeyDataDTO[] = [];
	keyDataOriginalData: NcKeyDataDTO[] = [];
	keyDataModified: boolean = false;
	keyDataModifiedRow: NcKeyDataDTO = null;
	keyDataSavedRow: NcKeyDataDTO = null;
	subscriptionIdentifiers: any = [];
	includePopUpInfoDisable: boolean = false;
	printRelAttachDisable: boolean = false;
	useSupEmailDisable: boolean = true;
	partNumberMRUValues: string[];
	reportTypeList: string[] = [];
	reportTypeDisable: boolean = false;
	processReport: ProcessReportType;
    ncProcessReport: NcProcessReport;
    showSqlDisable: boolean;
    doExtendChecks: boolean;
    isWorkflowManaged: boolean;
    documentReversalAskComments: boolean;
    labelType: string;
    letterLists: Map<string, number[]>;
    filterNcTypeProccessReportListBystatus: NcProcessReport[];
    documentReversalNcStatus: string;
    documentReversalCommentModel: string;
    reassignComments: string;
    forceReassignGridData: GApprGroupsToLoginRel[];
    forceReassignGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
    thisContext: any;
    canSplitBySerial: boolean;
    canSplitByLot: boolean;
    canSplitByLetter: boolean;
    splitBySerial: boolean;
    splitByLot: boolean;
    splitByLetter: boolean;
    splitSelectCount: number;
    splitLabel: string;
    splitGridData: TraceableElementDTO[];
    splitGridConfig: TipGridConfig<TraceableElementDTO>;
    splitLetterConfig: TipGridConfig<SplitLetterDataType>;
    splitLetterData: SplitLetterDataType[];
    letterValues: string[];
    disabledValues: string[];
    deselecting: boolean;
    splitToSingle: string;
    isWorkflowReadOnly: boolean;
    originalNCDrawerView: TipQaUiElement[] = [];
    ncDiscDesc: string;
    ncDispInst: string;
    ncLetterListGridData: NcLineDDTO[];
    currentSelectedNcLetter: NcLineDDTO;
    ncDispInstAttachmentSettings: TipAttachmentSettings;
    ncDiscDescAttachmentSettings: TipAttachmentSettings;
    reassignmentSiteCode: string;
    reassignmentSupplier: string;
    ncTabUrlMap: Map<string, string> = new Map();
    isCreateApprovalGroup: boolean;

    tipDownloadFileComponent = viewChild.required<TipDownloadFileComponent>(TipDownloadFileComponent);
    tipEmailReportComponent = viewChild.required<TipEmailReportComponent>(TipEmailReportComponent);
    forceReassignGrid = viewChild.required<GridComponent>('forceReassignGrid');
    splitLetterGrid = viewChild.required<GridComponent>('splitLetterGrid');
    splitGrid = viewChild.required<GridComponent>('splitGrid');
    modifyKeyDataGrid = viewChild.required<GridComponent>('modifyKeyDataGrid');
    purchasingDetailGrid = viewChild.required<GridComponent>('purchasingDetailGrid');
    ncLetterListGrid = viewChild.required<GridComponent>('ncLetterListGrid');
    documentReversalCommentsContainer = viewChild.required<DxHtmlEditorComponent>('documentReversalCommentsContainer');
    ncDiscDescCommentsContainer = viewChild.required<DxHtmlEditorComponent>('ncDiscDescHtmlEditor');
    ncDispInstContainer = viewChild.required<DxHtmlEditorComponent>('ncDispInstHtmlEditor');
    refToMemoTextContainer = viewChild.required<DxHtmlEditorComponent>('refToMemoTextHtmlEditor');

    isWorkflowEnabled: boolean;
    workFlowStepFind: string;
    purchasingDetailsData: PurchasingDetailReceipt[];
    ncData: NonconformanceDTO;
    ncTaskPlanGridData: any;
    priorOpNotCompletedMsg: string;
    failedOpCodeList: any[];
    incompleteOpModal = viewChild.required<ElementRef>('incompleteOpModal');
    incompleteOpCodeGridId: string;

    reassignFindFormRef = viewChild(ReassigneeFindFormComponent);

    infoDrillDownRef = viewChild(TipInfoDrilldownComponent);

    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    auditTrailComponentRef = viewChild(TipAuditTrailComponent);

    stepOrderFindFormRef = viewChild(StepOrderFindFormComponent);

    serialAssignFindForm = new LazyLoadedChildHelper<SerialAssignFindFormComponent>();
    serialAssignFindFormRef = viewChild(SerialAssignFindFormComponent);

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormRef = viewChild<PartNumberFindFormComponent>("partNumberFindFormParent");

    linkedCaCreationPrompt = new LazyLoadedChildHelper<TipLinkedCaCreationPromptComponent>();
    linkedCaCreationPromptRef = viewChild(TipLinkedCaCreationPromptComponent);

    tipSfeClockRef = viewChild(TipSfeClockComponent);

    ncWorkFlowStatusRef = viewChild(NcWorkFlowHoldStatusPromptComponent);

    ncSubscriptionComponent = new LazyLoadedChildHelper<NcSubscriptionComponent>();
    ncSubscriptionComponentRef = viewChild(NcSubscriptionComponent);

    fiveWhyPopUpRef = viewChild(Popup5WhyComponent);

    tipPopupRef = viewChild(TipPopupComponent);

    ncTypeListModalRef = viewChild<NcTypeListModal>("ncTypeListModal");

    constructor(public domain: NonconformanceDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public ncTypeSetupDomain: NcTypeSetupDomain, public nonconformanceService: NonconformanceService, public shopfloorexecutiondomain: ShopFloorExecutionDomain, router: Router) {
        super('nonconformance', domain, tipSharedService, notificationService, nonconformanceService, router);

        // Setup effects for lazy-loaded components
        effect(() => {
            const comp = this.reassignFindFormRef();
            if (comp) this.reassignFindForm.componentSetter(comp);
        });
        effect(() => {
            const comp = this.infoDrillDownRef();
            if (comp) this.domain.infoDrillDown.componentSetter(comp);
        });
        effect(() => {
            const comp = this.auditTrailComponentRef();
            if (comp) this.auditTrailComponent.componentSetter(comp);
        });
        effect(() => {
            const comp = this.stepOrderFindFormRef();
            if (comp) this.domain.stepOrderFindForm.componentSetter(comp);
        });
        effect(() => {
            const comp = this.serialAssignFindFormRef();
            if (comp) this.serialAssignFindForm.componentSetter(comp);
        });
        effect(() => {
            const comp = this.partNumberFindFormRef();
            if (comp) this.partNumberFindForm.componentSetter(comp);
        });
        effect(() => {
            const comp = this.linkedCaCreationPromptRef();
            if (comp) this.linkedCaCreationPrompt.componentSetter(comp);
        });
        effect(() => {
            const comp = this.tipSfeClockRef();
            if (comp) this.domain.tipSfeClockComponent.componentSetter(comp);
        });
        effect(() => {
            const comp = this.ncWorkFlowStatusRef();
            if (comp) this.domain.ncWorkFlowStatus.componentSetter(comp);
        });
        effect(() => {
            const comp = this.ncSubscriptionComponentRef();
            if (comp) this.ncSubscriptionComponent.componentSetter(comp);
        });
        effect(() => {
            const comp = this.fiveWhyPopUpRef();
            if (comp) this.domain.popup5WhyComponent.componentSetter(comp);
        });
        effect(() => {
            const comp = this.tipPopupRef();
            if (comp) this.domain.tipPopupComponent.componentSetter(comp);
        });
        effect(() => {
            const comp = this.ncTypeListModalRef();
            if (comp) this.domain.ncTypeListModal.componentSetter(comp);
        });

        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.updateNcTabUrls();

        this.notificationService = notificationService;
        this.purchasingDetailGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PURCHASING_DETAILS_FOR_NC_CONTAINER;
        this.purchasingDetailGenericName = GRID_CONTAINERS_GENERIC_NAMES.PURCHASING_DETAILS_FOR_NC_GENERIC_NAME;
        this.ncLetterListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.NCLETTER_LIST_CONTAINER;
        this.ncLetterListGenericName = GRID_CONTAINERS_GENERIC_NAMES.NCLETTER_LIST_GENERIC_NAME;
        this.ncCaTypeGridContainer = "ncCaTypeGridContainer";
        this.ncSubscriptionGridContainer = 'ncSubscriptionGridContainer';
        this.keyDataGridContainer = 'keyDataGridContainer';
        this.forceReassignContainer = 'forceReassignContainer';
        this.splitGridContainer = 'splitGridContainer';
        this.splitLetterContainer = 'splitLetterContainer';
        this.subscriptionIdentifiers = [];
        this.thisContext = this;

        this.ncWorkflowUpdated.set(false);

        // Needed for NC Report
        this.reportTypeList = [];
        this.reportTypeDisable = false;
        this.processReport = {
            'reportType': '',
			letters: []
        };

    }

    ngOnInit(): void {

        // TFS 2603931 (feature-flagged): Record the current BU on the (singleton) domain so the next
        // component construction's baseComponent.controller shouldClear()/clear() can detect a
        // CBU switch (e.g. OTH -> MSD) and wipe the cached NC list/index/selection
        // before ncList.ngAfterViewInit auto-runs lockStatusCheck on a wrong-BU row.
        // Mirrors the pattern every ncAdministration component already follows.
        if (this.featureFlagService.isEnabled(FeatureFlagKeys.NC_BU_SWITCH_LOCK_FIX)) {
            this.domain.onBusinessUnitUpdated(this.userData);
        }

        this.domain.isShopFloorNc.set(this.tipSharedService.stateInfoService.getCurrentState().includes('shopfloorexecution'));
        // for standalone this should always be true, from external need to set according to their rules
        this.domain.externalCreateFlag.set((!this.domain.isShopFloorNc()));
        if (this.domain.isShopFloorNc()) {
            this.updateNcTabUrls(true);
        }
        this.moduleName = "NC";
        this.partNumberMRUValues = this.tipSharedService.angularDataService.getMRUList("partNumberMRU");
		
		this.subscribeToEventQueueService(this.domain, "CUSTOM_DATE_TIME_MODIFIED", () => {
			this.dataModified();
		});

        if (this.getValidPrevUrls().includes(this.tipSharedService.stateInfoService.getPreviousState())) {
            this.savePreviousState();
        }

        this.initModals();
        this.validateUnAuthorizedAccess('NCfrmNcProcess65');

        // as we add in more external links, we'll want to conditional assign of externalDomain
        if (this.domain.isShopFloorNc()) {
            this.domain.externalDomain = this.shopfloorexecutiondomain;
            if (this.domain.externalDomain) {
                this.domain.externalDomain.tab = 'NC';
                if (this.domain.externalDomain.sfeViewOnly) {
                    this.domain.userHasEditAccess.set(false);
                }
            }
        } else {
            this.domain.externalDomain = null;
        }

        //Clearing process report type lists so that they are freshly fetched when visiting from different screen.
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/shopfloorexecution/sfenonconformance")
                && !this.tipSharedService.stateInfoService.getPreviousState().includes("/app/nonconformance")) {
            this.domain.clearProcessReportTypeLists();
        }

        

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'CUSTOM_DATE_TIME_MODIFIED', () => {
            this.dataModified();
        });
        this.fiveWhyPopUpTitle = this.enums.POP_UP_5_WHY_TITLES.NC_5_WHY_POPUP_TITLE;
        this.incompleteOpCodeGridId = "incompleteOpModal";

        if (this.domain.isShopFloorNc() && this.domain.externalDomain
            && this.getMenuAccessMatch('NCfrmNcProcess65') != 'N'
            && !this.objectIsEmpty(this.domain.externalDomain.selectedWorkOrderData)) {
            this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
        }
    }

    ngAfterViewInit() {
        this.purchasingDetailGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.purchasingDetailGridContainer, this.purchasingDetailGenericName, this.purchasingDetailGrid()?.getGridInstance());
        this.ncLetterListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.ncLetterListGridContainer, this.ncLetterListGenericName, this.ncLetterListGrid()?.getGridInstance());
        this.setEditorConfigDocRev();
        this.auditTrailComponent.loadComponent();
        this.loadPopupCodeSetupData();
        this.loadManufacturerList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

	getValidPrevUrls(): string[] {
		return [ "/sfetcmanageindenturenc",  "/sfetcmanageindentureconfig", "/nontraceableresult",
			"/traceableresult", "/dmparentdocument", "/assetrepairformview",
			"/traceableelementtransactionsformview", "/sfeipinspectresult", "/ipinspectresult" ];
	}

    savePreviousState(): void {
        this.domain.previousState = this.tipSharedService.stateInfoService.getPreviousState();
    }

    initModals(): void {
        ($('#workflowModal').find('.modal-content') as any).resizable({"minWidth": 400, "handles": 'e'});
    }

    setReassignButton(): void {
        this.domain.setReassignEnabled(this.domain.userHasEditAccess() &&
            this.domain.getNcData() &&
            this.domain.getNcData().ncRecord &&
            this.domain.getNcData().ncRecord.ncStatus != 'VD' &&
            this.domain.getNcData().ncRecord.ncStatus != 'CLS' &&
            this.domain.relatedNcTypeAllowsEdit());
    }

    canSupEmail(): boolean {
        let res = false;
        if (this.processReport) {
            if (this.domain.getPwAdmin() && this.domain.getPwAdmin().allowMassEmail === 'T' &&
                    this.ncProcessReport && this.ncProcessReport.ncEnableSupEmailDest === 'T' &&
                    this.processReport && this.processReport.reportOption === "selectedNc" &&
                    this.checkMultipleRecordsWithSameSupplierSelected())  {
                res = true;
            } else {
                this.processReport.useEmail = false;
            }
        }
        return res;
    }

    checkMultipleRecordsWithSameSupplierSelected(): boolean {
        let allSelectedListRows: NcSQMListDTO[] = this.domain.getAllSelectedListRows();
        return allSelectedListRows.length >= 1 &&
            !allSelectedListRows.some(record =>
                record.ncSupplier != allSelectedListRows[0].ncSupplier
                || record.siteCode != allSelectedListRows[0].siteCode);
    }

    useSupplierEmailChanged(): void {
        if (this.processReport && this.processReport.useEmail) {
            this.printRelAttachDisable = true;
            this.processReport.printRelatedAttachments = false;
            this.showSqlDisable = true;
            this.processReport.showSqlQueryOnReport = false;
        } else {
            this.printRelAttachDisable = this.reportTypeList.length > 0 ? false : this.printRelAttachDisable;
            this.showSqlDisable = false;
        }
    }

    openReportModal(): void {
        this.processReport = {
            'reportOption':            'selectedCurNc',
            'includePopUpInformation': false,
            'printRelatedAttachments': false,
            'showSqlQueryOnReport':    false,
            'useEmail':                false,
            'headerImage':             true,
            'showSubassy':             true,
            'includeSerials':          true,
            'includeNonSerials':       true,
            'onlySelectedLines':       false,
            'customerReportable':      false
        };
        this.ncReportOptionChanged();
        this.processReport.letters = [];
        let ncData = this.domain.getNcData();
        if (ncData && !listNullOrEmpty(ncData.ncline)) {
            this.processReport.letters = ncData.ncline.map(item => item.ncLetter);
        }
        showModal('#processReport')
    }

    handlePrintLabelOption(): void {
        if (this.userData.businessUnitObj.printCsvLblFile == 'C') {
            this.createCsv();
        } else if (this.userData.businessUnitObj.printCsvLblFile == 'P') {
            showModal('#ncLabel')
            if (!this.labelType) {
                this.labelType = "v1";
            }
        } else {
            this.saveLabelData();
        }
    }

    saveLabelData(): void {
        if (!this.validateRequestData("Label")) {
            this.tipSharedService.messageDialogBoxService.show(this.lang().INVALID_REQUEST, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let ncDfctCSVData = this.prepParamsForCsv();
        let params: SaveLabelDataRequestDTO = {
            "businessUnit":  this.userData.businessUnit,
            "ncDfctCSVData": ncDfctCSVData
        };

        this.nonconformanceService.saveLabelData(params).subscribe(data => {
            if ( data.message ) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.tipSharedService.messageDialogBoxService.show(this.lang().NC_DFCT_LABEL_RECORD_SAVED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    prepParamsForCsv() {
        let ncData = this.domain.getNcData();
        return {
            "ncnumber":       ncData.ncRecord.ncnumber,
            "ncPn":           ncData.ncRecord.ncPn,
            "partDesc":       ncData.ncRecord.ncPnDesc,
            "ncPo":           ncData.ncRecord.ncPo,
            "ncQtyNc":        ncData.ncRecord.ncQtyNc,
            "loginid":        ncData.ncRecord.ncWhoResp,
            "ncSummary":      ncData.ncRecord.ncSummary,
            "ncReferenceDoc": ncData.ncRecord.ncReferenceDoc,
        };
    }

    createCsv(): void {
        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('CSV_CREATED'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            this.tipDownloadFileComponent()?.downloadFileFromServer({method: "POST",
                name: 'nc/downloadCSV',
                fields: {
                    "data": JSON.stringify(this.prepParamsForCsv())
                }
            });
        });
    }

    async downloadReport(reportType: string): Promise<void> {
        if (this.validateRequestData(reportType)) {
            let fields = await this.prepParamsForReport(reportType);
            const listContainer = (fields.reportOption != "listOfAllNc") ? "ncsnList" : null;
            this.tipDownloadFileComponent()?.downloadFileFromServer({method: "POST", name: 'nc/get' + reportType, fields: fields, listContainer: listContainer});
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("REQUESTED_FILE_CAN_NOT_BE_GENERATED_AS_NO_RECORD_IN_HEADER"), this.enums.MESSAGE_DIALOG_BOX.OK)
        }
    }

    /**
     *
     * @param reportType: "Report" or "Label"
     * @returns boolean value
     * To print list report, application requires at least one query to be performed.
     * To print Process report or Label for current NC, header needs to have the NCSN. Labels are not allowed to print for other options.
     * To print Process report for currently selected NCs, grid needs to have some record selected.
     * Due to pagination, new records are not added to grid.
     */
    validateRequestData(reportType: string): boolean {
        let isValid = true;
        if (isNullOrUndefinedOrOnlySpaces(this.userData.businessUnit)
            || (reportType == "Report" && ["listOfAllNc", "allNcInCq"].includes(this.processReport.reportOption) && !this.domain?.lastQuery?.queryType)
            || (("selectedCurNc" == this.processReport.reportOption || reportType == "Label") && !this.domain.headerInfo().ncsn)
            || ("selectedNc" == this.processReport.reportOption && listNullOrEmpty(this.domain.getAllSelectedListRows()))
        ) {
            isValid = false;
        }
        return isValid;
    }

    async emailReport() {
        if (this.processReport.useEmail) {
            this.getVendorContactAndSend();
        } else {
            let emailParams = await this.prepParamsForReport("Report");
            const listContainer = (emailParams.reportOption != "listOfAllNc") ? "ncsnList" : null;
            this.tipEmailReportComponent()?.openEmailReport({emailClass: "NcReportRequestDTO", emailParams: emailParams, listContainer: listContainer});
        }
    }

    populateLineNumReqParams (params: NcReportRequestDTO) {
        params.reqiuredLineInCaCo = this.handleNullValue(this.getLineIfPopupDisplaysMultiTabs(this.domain.getNcType().typeCaPopup));
        params.reqiuredLineInPre = this.handleNullValue(this.getLineIfPopupDisplaysMultiTabs(this.domain.getNcType().typePrePopup));
        params.reqiuredLineInDisp = this.handleNullValue(this.getLineIfPopupDisplaysMultiTabs(this.domain.getNcType().typeDisPopup));
        params.reqiuredLineInCls = this.handleNullValue(this.getLineIfPopupDisplaysMultiTabs(this.domain.getNcType().typeClsPopup));
    }

    handleNullValue(value) {
        return isNull(value) ? REQUIRED_LINE_NUM_FOR_TIP_POPUP.DEFAULT_VALUE : value;
    }

    async prepParamsForReport(reportType: string): Promise<NcReportRequestDTO> {
        this.processReport.ncLabelVersion = this.labelType == "v2" ? 2 : 1;
        let params: NcReportRequestDTO = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
        };
        this.populateLineNumReqParams(params);
        if (this.processReport.reportOption == "selectedCurNc" || reportType == "Label") {
            params.ncsnList = [];
            if (this.domain.headerInfo().ncsn) {
                params.ncsnList.push(this.domain.headerInfo().ncsn);
            }
        } else if (this.processReport.reportOption == "selectedNc") {
            let selectedRows: NcSQMListDTO[] = this.domain.getAllSelectedListRows();
            params.ncsnList = selectedRows.map(item => item.ncsn);
        } else if (!this.processReport || !this.processReport.reportOption) {
            params.ncsn = this.domain.headerInfo().ncsn;
        } else {
            if (this.domain.lastQuery) {
                await this.loadListForNcReportDownload(this.domain.lastQuery, undefined, true);
                params.ncsnList = this.domain.ncListForDownload().map(item => item.ncsn);
            }
        }
        if(!isNullOrEmptyZeroAsNotNull(this.domain.headerInfo().ncsn)) {
            params.ncsn = this.domain.headerInfo().ncsn;
        }
        return params;
    }

    ncReportOptionChanged(): void {
        this.reportTypeList = [];
        this.processReport.reportType = '';
        this.processReport.onlySelectedLines = false;
        this.processReport.selectedLetters = [];
        if (this.processReport.reportOption == "listOfAllNc") {
            this.reportTypeDisable = true;
            this.includePopUpInfoDisable = true;
            this.printRelAttachDisable = true;
        } else if (this.processReport.reportOption == "selectedCurNc") {
            this.reportTypeDisable = false;
            this.includePopUpInfoDisable = false;
            this.printRelAttachDisable = false;
            this.setNcTypeToNcProcessReportType();
        } else if (this.processReport.reportOption == "allNcInCq") {
            this.reportTypeDisable = false;
            this.includePopUpInfoDisable = false;
            this.printRelAttachDisable = false;
            this.setNcTypeToNcProcessReportType();
        } else if (this.processReport.reportOption == "selectedNc") {
            this.reportTypeDisable = false;
            this.includePopUpInfoDisable = false;
            this.printRelAttachDisable = false;
            this.setNcTypeToNcProcessReportType();
        }
        this.useSupplierEmailChanged();
    }

    setNcTypeToNcProcessReportType(): void {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.ncProcessTypeList() == null || this.domain.ncProcessTypeList().length < 1) {
            this.nonconformanceService.getNcProcessReportTypeList(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let tempNcProcessTypeList: NcProcessReport[] = [];
                    if (data.processReportList) {
                        tempNcProcessTypeList = data.processReportList.sort((a, b) => a.ncRptTypeOrder - b.ncRptTypeOrder);
                    }
                    this.domain.ncProcessTypeList.set(tempNcProcessTypeList);
                    if (this.domain.ncTypeToNcProcessReportList() == null || this.domain.ncTypeToNcProcessReportList().length < 1) {
                        this.nonconformanceService.getNcTypeToNcProcessReportType(params).subscribe(data => {
                            if (data.message) {
                                let warningMessage = data.message;
                                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.domain.ncTypeToNcProcessReportList.set(data.ncTypeToNcProcessReportList);
                                this.filterReportSetup();
                            }
                            let processReportSetup = this.domain.ncProcessTypeList().find(item => item.ncRptType == this.processReport.reportType);
                            this.processReport.customerReportable = processReportSetup ? processReportSetup.dfltCustomerReportable == 'T' : false;
                        });
                    }
                }
            });
        } else {
            this.filterReportSetup();
        }
    }

    filterReportSetup(): void {
        let allSelectedListRows: NcSQMListDTO[] = this.domain.getAllSelectedListRows();
        let selectedNcType = [];
        if (this.processReport.reportOption == "selectedCurNc") {
            selectedNcType.push(this.domain.getNcData()?.ncType ?? this.domain.headerInfo()?.ncType);
        } else if (this.processReport.reportOption == "selectedNc") {
            selectedNcType = allSelectedListRows.map(item => item.ncType);
        } else {
            selectedNcType = this.domain.ncResults().map(item => item.ncType);
        }

        this.filterNcTypeProccessReportListBystatus = this.domain.ncProcessTypeList();
        for (let i = 0; i < allSelectedListRows.length; i++) {
            this.checkNcReportStyleAvailableAtStatus(allSelectedListRows[i].ncStatus);
        }

        let reportTypeRelList = this.domain.ncTypeToNcProcessReportList()
            .filter(item => selectedNcType.includes(item.ncType))
            .map(item => item.ncRptType);

        this.reportTypeList = this.filterNcTypeProccessReportListBystatus.map(item => item.ncRptType);
        if (!listNullOrEmpty(reportTypeRelList)) {
            this.reportTypeList = this.reportTypeList.filter(item => reportTypeRelList.includes(item));
        }

        if (!listNullOrEmpty(this.reportTypeList)) {
            this.processReport.reportType = this.reportTypeList[0];
        }
        this.ncProcessReportTypeChanged();
    }

    checkNcReportStyleAvailableAtStatus (ncStatus: string): void {
        let statusToReportMap = {
            "NEW": "allowReportNew", "SPR": "allowReportSpr", "WPD": "allowReportWpd", "WCA": "allowReportWca", "WD": "allowReportWd",
            "WA": "allowReportWa", "WCL": "allowReportWcl", "CLS": "allowReportCls", "VD": "allowReportVd"
        }
        this.filterNcTypeProccessReportListBystatus = this.filterNcTypeProccessReportListBystatus.filter(item => item[statusToReportMap[ncStatus]] === 'T');
    }

    ncProcessReportTypeChanged(): void {
        let processReportSetup = this.domain.ncProcessTypeList().find(item => item.ncRptType == this.processReport.reportType);
        this.ncProcessReport = processReportSetup ? processReportSetup : {};
        this.processReport.includePopUpInformation = processReportSetup ? processReportSetup.defaultPopupCheckbox == 'T' : false;
        this.processReport.customerReportable = processReportSetup ? processReportSetup.dfltCustomerReportable == 'T' : false;
    }

    getVendorContactAndSend(): void {
        let allSelectedListRows: NcSQMListDTO[] = this.domain.getAllSelectedListRows();
        let params: VendorContactInfoRequestDTO = {
            "supplier":     allSelectedListRows[0].ncSupplier,
            "siteCode":     allSelectedListRows[0].siteCode,
            "contactType":  this.ncProcessReport.massEmailSelection,
            "businessUnit": this.userData.businessUnit
        };

        this.nonconformanceService.getVendorContactInfoForMassEmail(params)
            .subscribe( async data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let emailData: EmailDataType = {
                        "emailTo":      this.ncProcessReport.massEmailSelection == "R" ? data.vQualEmail : data.contact2Email,
                        "emailSubject": this.ncProcessReport.ncHeaderSubject,
                        "bodyHeader":   this.ncProcessReport.ncHeaderMessage,
                        "emailFrom":    this.ncProcessReport.ncHeaderFrom
                    };
                    let emailParams = await this.prepParamsForReport("Report");
                    const listContainer = (emailParams.reportOption != "listOfAllNc") ? "ncsnList" : null;
                    this.tipEmailReportComponent()?.openEmailReport({emailClass: "NcReportRequestDTO", emailParams: emailParams, listContainer: listContainer}, emailData);
                }
            } );
    }

    isEditingRecord(): boolean {
        return (this.domain.isNcUpdating() || this.domain.isNcCreating());
    }

    allowPrev(): boolean {
       return !this.isEditingRecord();
    }

    allowNext(): boolean {
        return !this.isEditingRecord();
    }

    allowReverse(): boolean {
        let row = this.domain.getNcData();
        if (!row || this.domain.isNCOnHold()) {
            return false;
        }
        if (this.domain.ncData() && this.domain.lockedByOther()) {
            return false;
        }

        // Use the correct status field from ncRecord
        let currentStatus = row.ncRecord?.ncStatus || row.ncStatus;

        if (currentStatus === 'NEW' || currentStatus === 'VD') {
            return false;
        }
        let ncData = this.domain.getNcData();
        if ((this.domain.getPwAdmin().alwRvrsRvsCls !== 'T' || (ncData && ncData.ncTypeObject && ncData.ncTypeObject.alwRvrsFromCls !== 'T')) && currentStatus === 'CLS') {
            return false;
        }
        if (this.isShopFloorNcViewOnly()) {
            return false;
        }

        // Check status activation settings for the target reverse status
        let targetReverseStatus = this.targetNcStatusForPage();
        if (targetReverseStatus && !this.isStatusActivatedForReverse(targetReverseStatus)) {
            return false;
        }

        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && currentStatus === 'WCL' &&
            !(this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && currentStatus === 'WA' &&
            !(this.checkCurrentPage('approvals') || this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')
        || (this.domain.getNcType().moveCcaToCls === 'T' && this.checkCurrentPage('causecorrectiveaction')))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && currentStatus === 'WD' &&
            !(this.checkCurrentPage('disposition') || this.checkCurrentPage('approvals') || this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')
        || (this.domain.getNcType().moveCcaToCls === 'T' && this.checkCurrentPage('causecorrectiveaction')))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && currentStatus === 'WCA' &&
            !(this.checkCurrentPage('causecorrectiveaction')
                || this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')
                || (this.domain.getNcType().moveCcaToCls === 'F' && (this.checkCurrentPage('disposition') || this.checkCurrentPage('approvals'))))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && (currentStatus === 'SPR' || currentStatus === 'WPD') &&
            !(this.checkCurrentPage('discrepancy') || this.checkCurrentPage('causecorrectiveaction') || this.checkCurrentPage('disposition') || this.checkCurrentPage('approvals') ||
                this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsCls === 'T' && currentStatus === 'CLS' &&
            !(this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')) &&
            this.domain.getNcData() && this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.alwRvrsFromCls === 'T') {
            return true;
        }
        return false;
    }

    isStatusActivatedForReverse(targetStatus: string): boolean {
        if (!this.domain.ncType()) {
            return true; // If no NC type, allow reverse (fallback behavior)
        }

        switch (targetStatus) {
            case 'WCA': // Waiting for Corrective Action
                return this.domain.getNcType().activateNca === 'T';
            case 'WD': // Waiting for Disposition
                return this.domain.getNcType().activateDis === 'T';
            case 'WA': // Waiting for Approval
                return this.domain.getNcType().activateApp === 'T';
            case 'WCL': // Waiting for Closure
                return this.domain.getNcType().activateCls === 'T';
            case 'SPR': // SPR
                return this.domain.getNcType().activateSpr === 'T';
            case 'WPD': // Waiting for Preliminary Disposition
                return this.domain.getNcType().activatePre === 'T';
            case 'NEW': // NEW status is always allowed for reverse
                return true;
            default:
                return true; // For unknown statuses, allow reverse (fallback behavior)
        }
    }

    allowSubscription(): boolean {
        return !this.domain.isNCOnHold() && this.domain.headerInfo().ncSubscriptionNcsn && (this.domain.getPwAdmin().allowSubscribeOwnLogin === 'T' || this.domain.getPwAdmin().allowSubscribeAllLogin === 'T');
    }

    allowModifyKeyData(): boolean {
        let headerInfo = this.domain.headerInfo();
        let ncData = this.domain.getNcData();
        return !this.domain.isNCOnHold() && headerInfo.keyDataNcsn && this.domain.getPwAdmin().allowEditKeyData === 'T' && ncData && ncData.seralized && !this.domain.lockedByOther();
    }

    allowPrintLabel(): boolean {
        return (
            !this.domain.isNCOnHold() &&
            this.domain.headerInfo().keyDataNcsn &&
            this.domain.getNcData() &&
            this.domain.getNcData().ncTypeObject &&
            (this.domain.getNcData().ncTypeObject.printLabels === 'T')
        );
    }

    allowPrintReport(): boolean {
        return (
            this.domain.getPwAdmin() &&
            (this.domain.getPwAdmin().alwProcessRptPrint == 'T')
        );
    }

    checkCurrentPage(pageName: string): boolean {
        return this.tipSharedService.stateInfoService.getCurrentState().indexOf(pageName) != -1;
    }

    canDelete(): boolean {
        return false;
    }

    canCreate(): boolean {
        //aef 8/7/2018
        //added (this.domain.externalDomain && lodash.has(this.domain.externalDomain, 'currentOperationInfo.woOperationStepRecord.launchExternalType')) ? this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' : false)
        //this is for when we are coming from shop floor:
        //since the nc tab should always be available, but the create button should be disabled if the current record launchExternalType != "N"
        //if this is not coming from shop floor, just default allowNcCreation to "true"
        let allowNcCreation = false;
        if (this.domain.isShopFloorNc()) {
            allowNcCreation = (this.domain.externalDomain && lodash.has(this.domain.externalDomain, 'currentOperationInfo.woOperationStepRecord.launchExternalType') ? this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' : false);
        } else {
            allowNcCreation = true;
        }
        return (this.domain.userHasEditAccess() && this.domain.getPwAdmin().allowDocumentCreation == 'T' && !this.isEditingRecord()
                    && this.domain.externalCreateFlag() && allowNcCreation);
    }

    saveOrCancelData(): boolean {
        return this.isEditingRecord();
    }

    cancelChanges(): void {
        // Display confirmation message if there are unsaved changes
        if (this.isEditingRecord() && this.domain.isNcCreating()) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("WARN_ON_NAVIGATION"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.processCancelChanges(true);
                }
            });
        } else {
            this.processCancelChanges();
        }
    }

    processCancelChanges(isNewRecord?: boolean): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents()).then(() => {
			this.domain.isNcUpdating.set(false);
			this.domain.isNcCreating.set(false);
			this.domain.isNcCreateInit.set(false);
			this.dmWhereUsedDataChanged.set(false);
			this.domain.dispositionManagerDispositionChanged.set(false);

            if(!isNewRecord) {
                this.setRecord(this.domain.getNcData());
            }

            let ncData = this.domain.getNcData();
            if (ncData && ncData.ncRecord && ncData.ncRecord.ncsn) {
                this.unlockNc(ncData.ncsn);
            }
            this.clearSelectedLetterAndLine();

            if(isNewRecord) {
                if(this.domain.childNcNotSaved()) {
                    this.processNcToNxtState();
                } else {
                    // Check if NC was created from another module (like IP Inspection) and navigate back appropriately

                    if (this.domain.stateToReturn && this.domain.stateToReturn !== "/app/nonconformance/nclist" &&
                        objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData) &&
                        (isNullOrUndefined(this.domain.getNcData()?.ncRecord?.ncsn) || this.domain.getNcData()?.ncRecord?.ncsn < 1)) {
                        // Navigate back to the originating module (like IP Inspection)
                        let params = { "ncsn": null, "ncNumber": null, "ncStatus": null };
                        let stateToGo = this.domain.stateToReturn;
                        const routePath = stateToGo;
                        this.navigate([routePath], params);
                        this.domain.stateToReturn = null;
                        this.domain.previousStateToReturn = null;
                        this.domain.previousState = null;
                        this.domain.siState = null;
                    } else {
                        this.navigateToPage('nclist');
                    }
                }
            }
        });
        this.domain.dispatchEvent("CANCEL_DATA_ACTION_HISTORY");
    }

    navigateNcRecord(data): void {
        this.selectNcGridRow(data)
    }

    selectNcGridRow(data): void {
        if (data.index > -1) {
            this.unlockNc(this.domain.getNcData().ncsn);
            this.domain.currentNcRecordIndex.set(data.index);
            this.clearSelectedLetterAndLine();
            this.setRecord(this.domain.getListGridHeaderPageResults()[data.index]);
        }
    }

    saveData(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents()).then(() => {
            this.domain.dispatchEvent("NC_RECORD_SAVE");
        });
    }

    process(): void {
        this.ncRecord = this.domain.getNcData().ncRecord;
        if(this.ncRecord && this.ncRecord.ncsn){
            this.getNcTaskPlanGridDataAndValidate();
        }else{
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents()).then(() => {
                this.domain.dispatchEvent("NC_RECORD_PROCESS");
            });
        }
    }

    childNcCreationDone() {
        const routePath = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.previousState;
        this.navigate([routePath], {});
    }

    /**
     * Loads and sets the current NC record in the domain.
     *
     * Performance Optimization (TFS-2528864): Smart caching to prevent duplicate API calls
     * - Checks if the requested record is already loaded in domain.ncData
     * - If the same NCSN is already loaded, skips API call entirely
     * - Prevents duplicate calls when user double-clicks (list loads + parent loads)
     *
     * @param record - The NC record to load (can be from list or navigation)
     */
    setRecord(record): void {
        if (record) {
            this.domain.setSelectedListRow(record);
            this.domain.relatedNcTypeAllowsEdit.set(this.getNcTypeAllowEdit());

            // Performance optimization: Check if record is already loaded
            const currentNcData = this.domain.getNcData();
            const isAlreadyLoaded = currentNcData &&
                                   currentNcData.ncRecord &&
                                   currentNcData.ncRecord.ncsn === record.ncsn &&
                                   currentNcData.ncRecord.businessUnit === record.businessUnit;

            if (isAlreadyLoaded) {
                // Record already loaded - skip API call
                return;
            }

            // Record not loaded or different record - make API call
            let request: NonconformanceGetRequestDTO = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           record.ncsn,
                "ncnumber":       record.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode":       this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isNcViewOnly":   record.isNcViewOnly
            };

            this.nonconformanceService.getNcRecord(request)
                .subscribe(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setNcData(data);
                        this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                        this.domain.ncTypeObject.set(data.ncTypeObject);
                        this.setHeaderInfo(data.ncRecord);
                        this.clearSelectedLetterAndLine();
                        this.domain.dispatchEvent("NC_RECORD_CHANGED");
                        this.splitByChoices();
                        this.letterLists = null;
                    }
                });
        }
    }

    createNc(): void {
        if (this.domain.isShopFloorNc()) {
            this.checkClockOnAndPriorOperations();
        } else {
            this.showNcTypeListModal();
        }
    }

    targetNcStatusForPage(): string {
        if (this.checkCurrentPage('identification')) {
            return 'NEW';
        } else if (this.checkCurrentPage('discrepancy')) {
            if (this.domain.getNcType().activatePre == 'T') {
                return 'WPD';
            } else {
                return 'NEW';
            }
        } else if (this.checkCurrentPage('causecorrectiveaction')) {
            return 'WCA';
        } else if (this.checkCurrentPage('disposition')) {
            return 'WD';
        } else if (this.checkCurrentPage('approvals')) {
            return 'WA';
        } else if (this.checkCurrentPage('closure')) {
            return 'WCL';
        } else {
            return null;
        }
    }

    reverseNc(confirmWorkflowUpdate: boolean): void {
        if (this.isEditingRecord()) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        this.documentReversalNcStatus = this.targetNcStatusForPage();

        let ncData = this.domain.getNcData();
        this.isWorkflowManaged = !listNullOrEmpty(ncData.serialMaster) &&
                    (!isNullOrEmpty(ncData.holdOperationCode) || !isNullOrEmpty(ncData.reworkOperationCode));

        if (this.domain.isShopFloorNc() && !confirmWorkflowUpdate && this.isWorkflowManaged && this.documentReversalNcStatus == 'NEW') {
            let message = this.getVariMessage("NC_WORKFLOW_WILL_BE_CLEARED");
            message = message.replace('%1%', ncData.ncnumber);
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reverseNc(true);
                }
            });
        } else {
            if (this.documentReversalNcStatus) {
                this.documentReversalCommentModel = "";
                this.documentReversalAskComments = this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.rvrsCmntPrmpt === 'T';
                showModal('#ncDocumentReversalMess');
            }
        }
    }

    documentReversalClickRestore(): void {
        this.documentReversalCommentModel = "";
    }

    documentReversalClickOk(): void {
        let comments = this.documentReversalCommentModel;
        let test = false;
        if (this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.rvrsCmntPrmpt === 'T') {
            if (this.domain.getNcData().ncTypeObject.forceReverseComment === 'T' && comments.trim() === '') {
                showModal('#ncDocumentReversalOk');
                return;
            } else {
                test = true;
                hideModal('#ncDocumentReversalMess');
            }
        } else {
            test = true;
            hideModal('#ncDocumentReversalMess');
        }
        if(test) this.doReverseNc(comments);
    }

    documentReversalClickCancel() {
        if(this.isEditingRecord()) {
            this.documentReversalCommentModel = "";
            this.domain.isNcUpdating.set(false);
        }
    }

    ncDocumentReversalOkClickOk() {
        hideModal('#ncDocumentReversalOk');
    }

    doReverseNc(comments: string, forceReassignLogin?: string, approvalGroup?: string, newWhoResp?: string): void {
        let documentReversalNcStatus = this.targetNcStatusForPage();
        if (documentReversalNcStatus) {
            let selectedListRow = this.domain.getSelectedListRow();
            let ncType = this.domain.getNcType();
            let params: NcReverseRequestDTO = {
                "ncsn":         this.domain.getNcData().ncsn,
                "businessUnit": selectedListRow?.businessUnit ? selectedListRow.businessUnit : this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "newNcStatus":  documentReversalNcStatus,
                "comments":     comments,
                "enableApprovalByLocateCode": ncType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 selectedListRow?.ncLocation,
                "groupId":                    approvalGroup ? approvalGroup : newWhoResp,
                "ncWhoResp":                  newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup": approvalGroup || newWhoResp ? true : false,
            };

            if (this.isWorkflowManaged && this.domain.isShopFloorNc() && documentReversalNcStatus == 'NEW') {
                params = {
                    ...params,
                    "clearNcWorkflow": true,
                    "operationCode":   this.domain.sfeOperation.woOperationStepRecord.operationCode,
                    "stepOrder":       this.domain.sfeOperation.woOperationStepRecord.stepOrder,
                    "stepOrderSub":    this.domain.sfeOperation.woOperationStepRecord.stepOrderSub
                };
            }
            params.forceReassignTo = forceReassignLogin;
            this.nonconformanceService.reverseNc(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.loginIdList != null && data.loginIdList.length > 1) {
                    this.reassignComments = comments;
                    this.forceReassignGridData = data.loginIdList;
                    this.forceReassignGridConfig = this.getForceReassignGridConfig();
                    showModal('#forceReassignModal');
                } else {
                    if (data.createApprovalGroup) {
                        this.isCreateApprovalGroup = data.createApprovalGroup;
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
                        let params1: NonconformanceGetRequestDTO = {
                            "loginId":        this.userData.loginId,
                            "businessUnit":   this.userData.businessUnit,
                            "ncsn":           this.domain.headerInfo().ncsn,
                            "securityGroups": this.userData.securityGroups,
                        };
                        this.nonconformanceService.getNcRecord(params1).subscribe(record => {
                            if (record.message) {
                                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(record.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.clearSelectedLetterAndLine();
                                this.domain.setNcData(record);
                                this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                                let ncData = this.domain.getNcData();
                                this.setHeaderInfo( this.domain.getNcData().ncRecord);
                                this.updateWithNcRecord(ncData.ncRecord);
                                this.domain.isNcUpdating.set(false);
                                // Bug Fix 2650168: This ensures Disposition tab updates its editability state
                                this.domain.dispatchEvent('NC_RECORD_CHANGED');
                                const currentRoute = this.tipSharedService.stateInfoService.getCurrentState();
                                this.navigate([currentRoute], {});
                                this.domain.setProcessEnabled(true);
                                if (this.isWorkflowManaged && this.domain.isShopFloorNc() && documentReversalNcStatus == 'NEW') {
                                    this.loadWoOperationsListIfWorkFlowUpdatedFromSFE();
                                }
                            }
                        });
                        if (selectedListRow) {
                            selectedListRow.ncStatus = documentReversalNcStatus;
                        }
                        let headerInfo = this.domain.headerInfo();
                        this.domain.headerInfo.set({...headerInfo, ncStatus: documentReversalNcStatus});

                    }

                }
            });
        }
    }

    getForceReassignGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.forceReassignContainer);
        gridConfig.columns = this.nonconformanceService.getForceReassignGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes([0]);
            } else {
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

    forceReassignClickCancel(): void {
        hideModal('#forceReassignModal');
    }

    forceReassignClickOk(): void {
        let dataGrid = this.forceReassignGrid()?.getGridInstance();
        let selectedRow = dataGrid.getSelectedRowsData()[0];
        if (selectedRow && selectedRow != null && selectedRow.loginid && selectedRow.loginid != null) {
            hideModal('#forceReassignModal');
            this.doReverseNc(this.reassignComments, selectedRow.loginid);
        }
    }

    checkClockOn(): void {
        this.doExtendChecks = true;
        this.domain.tipSfeClockComponent.loadComponent().then(element => {
            element.runClockOn(this.userData.loginId, this.domain.externalDomain, this.userData, false).then(result => {
                if (result.clockedOn) {
                    this.getClockState();
                }
                this.ncTypeSelectCreate();
            });
        });
    }

    setEditorConfigDocRev(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = false;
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
        setHtmlConfigToComponent(this.documentReversalCommentsContainer(), editorConfig);
    }

    isProcessEnabled(): boolean {
        if (this.domain.isNcUpdating() || this.isShopFloorNcViewOnly()) {
            return false;
        }
        return this.domain.getProcessEnabled();
    }

    isRelatedNCTypeAllowsToProcess () {
        let isNCTypeAlwToClose: boolean = false;
        if (this.domain.getNcData() && this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncStatus == 'WCL') {
            isNCTypeAlwToClose = this.userData.allowDenyMap.NCTypesClose.includes(this.domain.getNcData().ncRecord.ncType);
        }
        return this.domain.relatedNcTypeAllowsEdit() || isNCTypeAlwToClose;
    }

    isReassignEnabled(): boolean {
        if (this.isShopFloorNcViewOnly()) {
            return false;
        }
        return this.domain.getReassignEnabled();
    }

    isPurchasingDetailEnabled(): boolean {
        return this.domain.getNcData() && this.domain.getNcData().ncStatus && this.domain.getPwAdmin() && this.domain.getPwAdmin().allowViewPurchDetailsBtn == 'T' && !isNullOrUndefined(this.domain.getNcData().ncRecord?.ncRecNum) && !isNullOrEmpty(this.domain.getNcData().ncRecord?.ncRecNum);
    }

    reassignNcPrompt(): void {
        this.ncRecord = this.domain.getNcData().ncRecord;
        this.ncType = this.domain.getNcType();
        if (!isNullOrEmpty(this.ncRecord.ncsn)) {
            this.getDefaultContacts().then(() => {
                this.lockNc(this.domain.getNcData().ncsn).then(data => {
                    if (this.domain.lockedNcsn == this.ncRecord.ncsn) {
                        this.reassignmentSupplier = this.ncRecord.ncSupplier;
                        this.reassignmentSiteCode = this.ncRecord.siteCode;
                        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.ncRecord.ncSupplier, this.ncRecord.siteCode, true, true, true);
                        this.reassignFindFormSettings = {
                            fromModule: "NC",
                            parentType: this.ncType,
                            showCCLoginFld: this.domain.getPwAdmin().allowReassignEmailCc == 'T',
                            supplierRestObj
                        }

                        this.reassignFindForm.loadComponent()
                            .then(element => {
                                element.openReassignModal(false, supplierRestObj);
                            })
                    } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                        this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            });
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_NC_FIRST"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    isSplitEnabled(): boolean {
        let result = false;
        let pwa = this.domain.getPwAdmin();
        let ncData = this.domain.getNcData();

        if (pwa && (pwa.allowSplitNcFromCreate == 'T' || pwa.allowSplitNcFromDisp == 'T') &&
                ncData && ncData.ncStatus) {
            switch (ncData.ncStatus) {
                case 'WD':
                case 'WA':
                case 'WCA':
                    result = (pwa.allowSplitNcFromDisp == 'T' ? true : false);
                    break;
                case 'NEW':
                case 'SPR':
                case 'WPD':
                    result = (pwa.allowSplitNcFromCreate == 'T' ? true : false);
                    break;
                default:
                    result = false;
                    break;
            }
            if (result) {
                let nc = this.domain.getNcData();
                if (this.domain.lockedByOther()) {
                    result = false;
                } else if (nc && nc.ncsn == this.domain.getNcData().ncsn) {
                    //multiple work orders?
                    if (nc.workOrderList && nc.workOrderList.length > 1) {
                        result = false;
                    }
                    //multiple receivers?
                    if (result && nc.receiverList && nc.receiverList.length > 1) {
                        result = false;
                    }
                    if (result) {
                        this.splitByChoices();
                        if (!this.canSplitBySerial && !this.canSplitByLot && !this.canSplitByLetter) {
                            result = false;
                        }
                    }
                    //Mod linked NC
                    // if (result && !this.canSplitByLetter && nc.modLinkSn) {
                    //     result = false;
                    // }
                } else {
                    result = false;
                }
            }
        }
        return result;
    }

    splitByChoices(): void {
        // what should be enabled?
        this.canSplitBySerial = false;
        this.canSplitByLot = false;
        this.canSplitByLetter = false;
        let nc = this.domain.getNcData();
        if (nc && nc.nclines && (nc.nclines.length > 1 || (nc.nclinesD && nc.nclinesD.length > 1))
            && (!nc.serialMaster || nc.serialMaster.length == 0) && (!nc.nclinesCls || nc.nclinesCls.length == 0)) {
            this.canSplitByLetter = true;
        }
        if (nc && nc.serialMaster && nc.serialMaster.length > 1) {
            if (nc.serialMaster[0].serialNumber) {
                this.canSplitBySerial = true;
            } else {
                this.canSplitByLot = true;
            }
        }
    }

    splitNcPrompt(): void {
        this.splitBySerial = false;
        this.splitByLot = false;
        this.splitByLetter = false;

        let ncData = this.domain.getNcData();
        this.lockNc(ncData.ncsn).then( data => {
            if (this.domain.lockedNcsn == ncData.ncsn) {
                showModal("#splitTypeChoice");
            }
        });
    }

    ncSplitTypeCancel(): void {
        this.unlockNc(this.domain.getNcData().ncsn, false);
    }

    splitChange(type: string): void {
        switch (type) {
            case "serial":
                if (this.splitBySerial) {
                    this.splitByLot = false;
                    this.splitByLetter = false;
                }
                break;
            case "lot":
                if (this.splitByLot) {
                    this.splitBySerial = false;
                    this.splitByLetter = false;
                }
                break;
            case "letter":
                if (this.splitByLetter) {
                    this.splitBySerial = false;
                    this.splitByLot = false;
                }
                break;
            default:
                break;
        }
    }

    ncSplitTypeClickOK(): void {
        hideModal("#splitTypeChoice");
        if (this.splitBySerial) {
            // prep and open serial/lot split
            this.splitSelectCount = 0;
            this.splitLabel = this.lang().SELECT_SERIAL_TO_SPLIT;
            // Filter out already-split serials (those with modLinkFrom property indicating they came from a split)
            let allSerials = lodash.cloneDeep(this.domain.getNcData().serialMaster);
            this.splitGridData = this.filterAvailableSerialsForSplit(allSerials);
            if (!this.splitGridConfig) {
                this.splitGridConfig = this.getTraceableSplitGridConfig(false);
            } else {
                let datagrid = this.splitGrid()?.getGridInstance();
                datagrid.clearSelection();
            }
            showModal("#splitTraceChoose");
        } else if (this.splitByLot) {
            // prep and open serial/lot split
            this.splitSelectCount = 0;
            this.splitLabel = this.lang().SELECT_TRACEABLE_TO_SPLIT;
            // Filter out already-split traceables
            let allTraceables = lodash.cloneDeep(this.domain.getNcData().serialMaster);
            this.splitGridData = this.filterAvailableSerialsForSplit(allTraceables);
            if (!this.splitGridConfig) {
                this.splitGridConfig = this.getTraceableSplitGridConfig(false);
            } else {
                let datagrid = this.splitGrid()?.getGridInstance();
                datagrid.clearSelection();
            }
            showModal("#splitTraceChoose");
        } else if (this.splitByLetter) {
            // prep and open serial/lot split
            this.splitSelectCount = 0;
            this.splitLabel = this.lang().SELECT_LETTERS_TO_SPLIT;
            this.splitLetterData = this.prepareSplitLetterList();
            if (!this.splitLetterConfig) {
                this.splitLetterConfig = this.getTraceableSplitGridConfig(true);
            } else {
                let datagrid = this.splitLetterGrid()?.getGridInstance();
                datagrid.clearSelection();
            }
            this.letterValues = [];
            for (let i = 0; i < this.splitLetterData.length; i++) {
                let line = this.splitLetterData[i];
                this.letterValues.push(line.ncLetter);
            }
            this.disabledValues = this.letterValues.length > 1 ? this.letterValues.slice(0, this.letterValues.length - 1) : this.letterValues;
            showModal("#splitLetterChoose");
        }
    }

    /**
     * Filter out serials/traceables that have already been split
     * Bug Fix 2497413: Prevent selecting already-split serial numbers
     * @param serials - Array of TraceableElementDTO to filter
     * @returns Filtered array containing only serials available for splitting
     */
    filterAvailableSerialsForSplit(serials: TraceableElementDTO[]): TraceableElementDTO[] {
        if (listNullOrEmpty(serials)) {
            return [];
        }

        // Get all serials that have been allocated to serialCreate
        // These are the serials currently assigned to letters in the NC
        let allocatedSerials = new Set<number>();
        if (this.domain.getNcData().serialCreate && this.domain.getNcData().serialCreate.length > 0) {
            this.domain.getNcData().serialCreate.forEach(serial => {
                if (serial.ncTransactSn) {
                    allocatedSerials.add(serial.ncTransactSn);
                }
            });
        }

        // Filter serials to only include those currently allocated to this NC (exist in serialCreate)
        return serials.filter(serial => {
            // Only show serials that are currently allocated to letters in this NC
            // If transactSn exists in serialCreate, it's allocated and can be split
            if (serial.transactSn && allocatedSerials.has(serial.transactSn)) {
                return true;
            }

            // If no serialCreate records yet (early in process), show all unlinked serials
            if (allocatedSerials.size === 0) {
                return true;
            }

            return false;
        });
    }

    getTraceableSplitGridConfig(splitLetter: boolean): TipGridConfig<SplitLetterDataType|TraceableElementDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(splitLetter ? this.splitLetterContainer : this.splitGridContainer);
        gridConfig.columns = splitLetter ? this.letterSplitColumns() : this.traceableSplitColumns();
        gridConfig.allowColumnReordering = false;
        gridConfig.export = {
            "enabled":                 false
        },
        gridConfig.grouping = null,
        gridConfig.groupPanel =  {
            "visible": false
        },
        gridConfig.filterRow = {
            "visible": false
        },
        gridConfig.columnChooser = {
            "enabled": false
        };
        gridConfig.stateStoring = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.selection = {
            "mode": "multiple",
            "allowSelectAll": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.editing = {
            "allowAdding":   false,
            "allowDeleting": false,
            "allowUpdating": false
        };
        gridConfig.height = 350;
        if (splitLetter) {
            gridConfig.onEditorPreparing = (e) => {
                if (e.parentType === 'dataRow' && this.disabledValues.indexOf(e.row.data.ncLetter) > -1) {
                    e.editorOptions.disabled = true;
                }
            };
            gridConfig.onSelectionChanged = (e) => {
                if (!listNullOrEmpty(e.currentSelectedRowKeys) && this.disabledValues.indexOf(e.currentSelectedRowKeys[0].ncLetter) > -1) {
                    let disabledKeys = e.selectedRowKeys.filter(i => this.disabledValues.indexOf(i.ncLetter) > -1);
                    if (!listNullOrEmpty(disabledKeys)) {
                        this.deselecting = true;
                        e.component.deselectRows(disabledKeys);
                    }
                } else {
                    this.splitSelectCount = e.selectedRowsData.length;
                    if (!listNullOrEmpty(e.currentSelectedRowKeys)) {
                        this.updateDisabled(e.currentSelectedRowKeys[0].ncLetter, true);
                    } else if (!this.deselecting) {
                        this.updateDisabled(e.currentDeselectedRowKeys[0].ncLetter, false);
                    } else {
                        this.deselecting = false;
                    }
                    let disabledKeys = e.selectedRowKeys.filter(i => this.disabledValues.indexOf(i.ncLetter) > -1);
                    if (!listNullOrEmpty(disabledKeys)) {
                        this.deselecting = true;
                        e.component.deselectRows(disabledKeys);
                    }
                    e.component.repaint();
                }

            };
        } else {
            gridConfig.onSelectionChanged = (e) => {
                this.splitSelectCount = e.selectedRowsData.length;
            };
        }
        return gridConfig;
    }

    traceableSplitColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   this.lang().QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   this.lang().SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   this.lang().LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   this.lang().DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   this.lang().HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   this.lang().TRACE_CODE
            }
        ];
        return columns;
    }

    letterSplitColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'lineQty',
                "caption":   this.lang().QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   this.lang().LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'disposition',
                "caption":   this.lang().DISPOSITION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'causeCode',
                "caption":   this.lang().CAUSE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   this.lang().DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   this.lang().DEFECT_LOCATION
            }
        ];
        return columns;
    }

    prepareSplitLetterList(): SplitLetterDataType[] {
        let response = [];
        if (!listNullOrEmpty(this.domain.getNcData().nclinesD)) {
            response = this.domain.getNcData().nclinesD.map(line => {
                let ncline = this.domain.getNcData().nclines.find(letter => letter.ncLetter == line.ncLetter);
                return {
                    "lineQty":        line.lineQty,
                    "ncLetter":       line.letterAndLine,
                    "disposition":    line.disposition,
                    "causeCode":      line.causeCode,
                    "defectCode":     ncline.defectCode,
                    "defectLocation": ncline.defectLocation,
                    "onlyLetter":     ncline.ncLetter
                };
            });
        } else {
            response = this.domain.getNcData().nclines.map(letter => {
                return {
                    "lineQty":        letter.lineQty,
                    "ncLetter":       letter.ncLetter + "1",
                    "disposition":    "",
                    "causeCode":      letter.causeCode,
                    "defectCode":     letter.defectCode,
                    "defectLocation": letter.defectLocation,
                    "onlyLetter":     letter.ncLetter
                };
            });
        }
        return response;
    }

    updateDisabled(letter: string, selecting: boolean): void {
        let idx = this.letterValues.indexOf(letter);
        if (idx > 1) {
            if (selecting) {
                idx--;
            }
            if (idx < 1) {
                idx = 1;
            }
            if (idx > this.letterValues.length - 1) {
                idx = this.letterValues.length - 1;
            }
            this.disabledValues = this.letterValues.slice(0, idx);
        }
    }

    ncTraceSplitClickOK() {
        let grid = this.splitGrid()?.getGridInstance();
        let selected = grid.getSelectedRowsData();
        // validate
        if (this.splitGridData.length == this.splitSelectCount) {
            let message = this.lang().AT_LEAST_ONE_UNSELECTED;
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.unlockNc(this.domain.getNcData().ncsn, false);
            return;
        }

        let message = this.emptyLetterCheck(selected);
        if (message) {
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.unlockNc(this.domain.getNcData().ncsn, false);
            return;
        }

        // validations passed, moving on
        hideModal("#splitTraceChoose");
        //
        this.splitToSingle = 'F';
        if (selected.length > 1) {
            let message;
            if (this.splitBySerial) {
                message = this.lang().SERIAL_TO_SINGLE_QUESTION;
            } else {
                message = this.lang().TRACEABLE_TO_SINGLE_QUESTION;
            }
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.splitToSingle = 'T';
                } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    this.splitToSingle = 'F';
                } else {
                    // they cancelled, so do nothing.
                    this.unlockNc(this.ncRecord.ncsn, false);
                    return;
                }
                this.promptUserForTaskPlanCopy(selected, null, false);
            });
        } else {
            this.promptUserForTaskPlanCopy(selected, null, false);
        }
    }

    ncSplitBySerial(selected) {
        this.ncTraceableSplit(selected);
    }

    ncSplitByLot(selected) {
        this.ncTraceableSplit(selected);
    }

    ncTraceableSplit(selected: TraceableElementDTO[]): void {
        let params: NonconformSplitTraceRequestDTO = {};
        let selectedListRow = this.domain.getSelectedListRow();
        // Bug Fix: Use ncData.ncsn (current NC) instead of selectedListRow.ncsn (list grid)
        // This matches the pattern used in ncLetterSplit() at line 1782
        params.ncsn = this.domain.getNcData().ncsn;
        params.businessUnit = this.userData.businessUnit;
        params.splitToSingle = this.splitToSingle;
        params.splitList = selected;
        params.copyNcTaskPlan = this.domain.copyNcTaskPlan();
        // Bug Fix: Use nclinesD existence (same as ncLetterSplit) instead of ncStatus === 'WD'
        // ncStatus 'WD' is too narrow - NC may have disposition lines in other statuses
        if (!listNullOrEmpty(this.domain.getNcData().nclinesD)) {
            params.splitFromDisposition = true;
        } else {
            params.splitFromDisposition = false;
        }
        this.nonconformanceService.splitNcTraceable(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // Bug Fix 2497413: Process createdNC array and update split references
                if (data.createdNC && data.createdNC.length > 0) {
                    this.updateSplitReferences(data.nonconformanceDTO, data.createdNC, selected);
                }

                this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
                this.domain.setNcData(data.nonconformanceDTO);
                this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                this.setHeaderInfo(data.nonconformanceDTO.ncRecord);
                this.clearSelectedLetterAndLine();
                this.domain.dispatchEvent('NC_RECORD_CHANGED');
                this.splitByChoices();
                this.letterLists = null;
            }
            this.unlockNc(this.domain.getNcData().ncsn, false);
        });
    }

    /**
     * Update split references in parent NC after successful split
     * Bug Fix 2497413: Populate splitToNcnumber field with child NC references
     * @param parentNC - Updated parent NC data from backend
     * @param createdNCs - Array of created child NCs
     * @param splitSerials - Array of serials that were split
     */
    updateSplitReferences(parentNC: NonconformanceDTO, createdNCs: NonconformanceDTO[], splitSerials: TraceableElementDTO[]): void {
        if (!createdNCs || createdNCs.length === 0) {
            return;
        }

        // Build comma-separated list of child NC numbers
        const childNcNumbers = createdNCs.map(nc => nc.ncnumber).join(', ');

        // Get the transact SNs of serials that were split
        const splitTransactSns = new Set(splitSerials.map(s => s.transactSn));

        // Determine which letters these serials belonged to
        const affectedLetters = new Set<string>();
        if (parentNC.serialCreate && parentNC.serialCreate.length > 0) {
            parentNC.serialCreate.forEach(serial => {
                if (serial.ncTransactSn && splitTransactSns.has(serial.ncTransactSn)) {
                    affectedLetters.add(serial.ncLetter);
                }
            });
        }

        // Update Disposition lines (nclinesD) with split references
        if (parentNC.nclinesD && parentNC.nclinesD.length > 0) {
            parentNC.nclinesD.forEach(line => {
                if (affectedLetters.has(line.ncLetter)) {
                    // Append to existing splitToNcnumber if present, otherwise set it
                    if (line.splitToNcnumber && line.splitToNcnumber.trim() !== '') {
                        line.splitToNcnumber += ', ' + childNcNumbers;
                    } else {
                        line.splitToNcnumber = childNcNumbers;
                    }

                    // Also update Instruction field (dispDescription) with split reference note
                    const splitNote = '\n[Split to: ' + childNcNumbers + ']';
                    if (line.dispDescription && line.dispDescription.trim() !== '') {
                        // Append to existing instruction text if not already present
                        if (!line.dispDescription.includes('[Split to:')) {
                            line.dispDescription += splitNote;
                        }
                    } else {
                        // Set as new instruction if field is empty
                        line.dispDescription = 'NC split.' + splitNote;
                    }
                }
            });
        }

        // Update Discrepancy lines (nclines) with split references for instruction field
        if (parentNC.nclines && parentNC.nclines.length > 0) {
            parentNC.nclines.forEach(line => {
                if (affectedLetters.has(line.ncLetter)) {
                    // Update splitToNcnumber in discrepancy lines as well
                    if (line.splitToNcnumber && line.splitToNcnumber.trim() !== '') {
                        line.splitToNcnumber += ', ' + childNcNumbers;
                    } else {
                        line.splitToNcnumber = childNcNumbers;
                    }
                }
            });
        }
    }

    ncLetterSplitClickOK() {
        let grid = this.splitLetterGrid()?.getGridInstance();
        let selected = grid.getSelectedRowsData();

        this.validateSplitByLetter(selected).then(newNcQty => {
            hideModal("#splitLetterChoose");
            // show NEW message
            let warningMessage = this.getVariMessage("SPLIT_NC_REVERSED_TO_NEW");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.promptUserForTaskPlanCopy(selected, newNcQty, true);
            });
        });
    }

    ncLetterSplit(selected, newNcQty) {
        let params: NonconformSplitLetterRequestDTO = {};
        params.ncsn = this.domain.getNcData().ncsn;
        params.businessUnit = this.userData.businessUnit;
        if (!listNullOrEmpty(this.domain.getNcData().nclinesD)) {
            params.splitFromDisposition = true;
        } else {
            params.splitFromDisposition = false;
        }
        params.splitList = selected;
        params.newNcQuantity = newNcQty;
        params.copyNcTaskPlan = this.domain.copyNcTaskPlan();
        this.nonconformanceService.splitNcLetter(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
                this.domain.setNcData(data.nonconformanceDTO);
                this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                this.setHeaderInfo(data.nonconformanceDTO.ncRecord);
                this.clearSelectedLetterAndLine();
                this.domain.dispatchEvent('NC_RECORD_CHANGED');
                this.navigateToIdentification({ "ncsn": data.nonconformanceDTO.ncsn }, true);
                this.splitByChoices();
                this.letterLists = null;
            }
            this.unlockNc(this.domain.getNcData().ncsn, false);
        });
    }

    getLetterLists() {
        this.letterLists = new Map();
        let nc = this.domain.getNcData();
        if ( nc && nc.serialCreate && nc.serialCreate.length) {
            for (let i = 0; i < nc.serialCreate.length; i++) {
                let item = nc.serialCreate[i];
                if (this.letterLists.has(item.ncLetter)) {
                    this.letterLists.get(item.ncLetter).push(item.ncTransactSn);
                } else {
                    this.letterLists.set(item.ncLetter, [item.ncTransactSn]);
                }
            }
        }
    }

    emptyLetterCheck(selected) {
        let message = null;
        //
        this.getLetterLists();
        let tsn = null;
        let letter = null;
        let reduceLists = lodash.cloneDeep(this.letterLists);
        let keys = Object.keys(reduceLists).sort();
        for (let i = 0; i < selected.length; i++) {
            let item = selected[i].transactSn;
            for (let j = 0; j < keys.length; j++) {
                let key = keys[j];
                let arr = reduceLists.get(key);
                let ai = arr.findIndex( (val) => {
                    return val == item;
                });
                if (ai > -1) {
                    arr.splice(ai, 1);
                }
            }
        }
        for (let i = 0; i < keys.length - 1; i++) {
            let key = keys[i];
            if (reduceLists[key].length < 1) {
                tsn = this.letterLists.get(key)[this.letterLists.get(key).length - 1];
                letter = key;
                break;
            }
        }
        if ( tsn ) {
            let nc = this.domain.getNcData();
            let sm = nc.serialMaster.find( (item) => {
                return item.transactSn == tsn;
            });
            message = this.lang().SERIAL_SELECTED_CANNOT_BE_SPLIT;
            let tname;
            if (sm.serialNumber) {
                tname = sm.serialNumber;
            } else {
                let arr = [];
                arr.push(sm.lotCode ? sm.lotCode : "");
                arr.push(sm.dateCode ? sm.dateCode : "");
                arr.push(sm.heatCode ? sm.heatCode : "");
                arr.push(sm.traceCode ? sm.traceCode : "");
                tname = arr.join(":");
            }
            message = message.replace("%1%", tname);
            message = message.replace("%2%", letter);
        }
        return message;
    }

    validateSplitByLetter(selectedLetters: SplitLetterDataType[]): Promise<number> {
        let splitQty = selectedLetters.map(o=>o.lineQty).reduce((a, b)=>a + b);
        let origNcQty = this.domain.getNcData().ncRecord.ncQtyNc;
        let newNcQty = origNcQty - splitQty;
        let failed = newNcQty < 1;

        if (!failed) {
            for (let i in this.domain.getNcData().nclines) {
                let letter = this.domain.getNcData().nclines[i];
                let index = selectedLetters.findIndex(l => l.onlyLetter == letter.ncLetter);
                if ( (index == -1 && letter.lineQty > newNcQty && letter.lineQty != origNcQty)
                    || (index > -1 && letter.lineQty - splitQty > newNcQty)) {
                    failed = true;
                    break;
                }
            }
        }

        if (!failed && !listNullOrEmpty(this.domain.getNcData().nclinesD)) {
            for (let i in this.domain.getNcData().nclinesD) {
                let line = this.domain.getNcData().nclinesD[i];
                let index = selectedLetters.findIndex(l => l.ncLetter == line.letterAndLine);
                if (index == -1 && line.lineQty > newNcQty && line.lineQty != origNcQty) {
                    failed = true;
                    break;
                }
            }
        }

        if (failed) {
            let message = this.getVariMessage("CANNOT_SPLIT_NC_LETTER_WILL_LEAVE_PARTIAL_QTY");
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            return Promise.reject();
        } else {
            return Promise.resolve(newNcQty);
        }
    }

    ncTypeSelectCreate(): void {
        this.showNcTypeListModal();
    }

    canClickDone(): boolean {
        return Boolean(this.domain.stateToReturn) || !objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData);
    }

        processNcToNxtState(): void {
        let request = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "ncsn":           this.domain.getNcData().ncRecord.modLinkSn,
            "isNcViewOnly":   false,
            "securityGroups": this.userData.securityGroups,
        };
        this.nonconformanceService.getNcRecord(request)
            .subscribe(data => {
                if (!data.message || data.messageType === 'INFO') {
                    this.domain.setNcData(data);
                    let editingLineItem: NcLineItem = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineItem;
                    let ncData = this.domain.getNcData();

                    switch(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.previousState) {
                        case "/app/nonconformance/ncdiscrepancy":
                        case "/app/shopfloorexecution/sfenonconformance/sfencdiscrepancy":
                            if(!isNullOrEmpty(ncData.nclines)) {
                                let index: number = ncData.nclines.findIndex(lineItem => lineItem.ncLetter === editingLineItem.ncLetter);
                                if(index == -1) {
                                    ncData.nclines.push(editingLineItem);
                                } else if(this.domain.childNcNotSaved()) {
                                    ncData.nclines[index] = editingLineItem;
                                } else {
                                    this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineItem = ncData.nclines[index];
                                }
                            } else {
                                ncData.nclines.push(editingLineItem);
                            }
                            break;

                        case "/app/nonconformance/ncdisposition":
                        case "/app/shopfloorexecution/sfenonconformance/sfencdisposition":
                            if(!isNullOrEmpty(ncData.nclinesD)) {
                                let index: number = ncData.nclinesD.findIndex(lineItem => lineItem.ncLetter === editingLineItem.ncLetter && lineItem.lineNumber === editingLineItem.lineNumber);
                                if(index == -1) {
                                    ncData.nclinesD.push(editingLineItem);
                                } else if(this.domain.childNcNotSaved()) {
                                    ncData.nclinesD[index] = editingLineItem;
                                } else {
                                    this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineItem = ncData.nclinesD[index];
                                }
                            } else {
                                ncData.nclinesD.push(editingLineItem);
                            }
                            break;

                        default:
                            break;
                    }

                    this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                    let ncTypeObj = this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType();
                    this.domain.setNcType(ncTypeObj);
                    this.domain.ncTypeObject.set(ncTypeObj);
                    this.domain.setSelectedListRow(data);
                    this.setHeaderInfo(this.domain.getNcData().ncRecord);
                    this.updateWithNcRecord(this.domain.getNcData().ncRecord); // TESTING THIS
                    this.domain.isFromChildNc.set(!objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData));
                    let params = { 'ncsn': this.domain.getNcData().ncRecord.ncsn };
                    let stateToGo = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.previousState;
                    const routePath = stateToGo;
                    this.navigateWithReload(routePath, params);
                    if(this.domain.previousStateToReturn) {
                        this.domain.stateToReturn = this.domain.previousStateToReturn;
                    } else {
                        this.domain.stateToReturn = null;
                    }
                    this.domain.previousStateToReturn = null;
                    this.domain.previousState = null;
                    this.domain.siState = null;
                }
            });
    }

    onDoneClick(): void {
        this.domain.isDoneButtonClicked.set(true);
        if (this.domain.externalDomain) {
            this.domain.externalDomain.preventOpStepSelectionChangeDueToLinkedNCInProgress = false;
            // Dispatch UPDATE_OP_STATUS event to refresh operation grid in SFE
            // This ensures the ncFlagCount values are updated after NC operations
            if (this.domain.isShopFloorNc() && this.domain.externalDomain.dispatchEvent) {
                this.dispatchSfeUpdateOpStatusGuarded();
            }
        }
        let ncRec = this.domain.getNcData();
        if (this.domain.fromPartSerialModal()) {
            let stateToGo = '/app/nonconformance/ncidentification';
            if (this.domain.isShopFloorNc()) {
                stateToGo = '/app/shopfloorexecution/sfenonconformance/sfencidentification';
            }

            this.domain.stateToReturn = null;
            if (!isNullOrEmpty(this.domain.modLinkNc) && this.domain.modLinkNc != "SFE") {
                this.domain.stateToReturn = this.domain.parentStateToReturn;
            }

            let params = {"ncsn": this.domain.partSerialModalParentNc, "fromPartSerialModal": true, "stateToReturn":  this.domain.stateToReturn};
            const routePath = stateToGo;
            this.navigate([routePath], params);
            this.domain.fromPartSerialModal.set(false);
            this.domain.partSerialModalParentNc = 0;
        } else if (this.domain.previousState && isNullOrUndefined(this.domain.parentncsn) && objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData)) {
            let params = {
                "ncsn": null,
                "risn": null,
                "ncNumber": null,
                "ncStatus": null
            };
            if (ncRec) {
                params.ncsn = ncRec.ncsn;
                params.ncNumber = ncRec.ncnumber;
                params.ncStatus = ncRec.ncStatus;
                if (ncRec.modLinkFrom == "RI" && ncRec.modLinkSn) {
                    params.risn = ncRec.modLinkSn;
                }
            }
            let stateToGo = this.domain.previousState;
            const routePath = stateToGo;
            this.navigate([routePath], params);
            this.domain.previousState = null;
        } else if (this.domain.stateToReturn && this.domain.getNcData().ncRecord.modLinkFrom != "NC" && objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData)) {
            let params = { "ncsn": ncRec.ncsn,  "ncNumber": ncRec.ncnumber, "ncStatus": ncRec.ncStatus, "isHistoryModalOpen": this.domain.isHistoryModalOpen() };
            let stateToGo = this.domain.stateToReturn;

            // Trigger grid refresh when returning to SFE from NC completion
            if (this.domain.isShopFloorNc() && this.domain.externalDomain && this.domain.externalDomain.dispatchEvent) {
                this.dispatchSfeUpdateOpStatusGuarded();
            }

            this.navigate([stateToGo], params);
            this.domain.stateToReturn = null;
            this.domain.previousStateToReturn = null;
            this.domain.previousState = null;
            this.domain.siState = null;
            this.domain.isHistoryModalOpen.set(null);
        } else {
            if ((this.domain.getNcData().ncRecord.modLinkFrom == "NC" || objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData)) && isNullOrUndefined(this.domain.parentncsn)) {
                if (this.isEditingRecord()) {
                    let message = this.lang()["UNSAVED_QUERIES"];
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.domain.childNcNotSaved.set(true);
                            this.processNcToNxtState();
                        }
                    });
                } else {
                    this.processNcToNxtState();
                }
            } else if (this.domain.getNcData().ncRecord.modLinkFrom == "CH") {
                let params = { 'chsn': this.domain.getNcData().ncRecord.modLinkSn };
                let stateToGo = '/app/complainthandling/chidentification';
                const routePath = stateToGo;
            this.navigate([routePath], params);
            } else if (this.domain.parentncsn != null) {
                this.navigateToParentNc(this.domain.parentncsn);
            }
        }
    }

    /**
     * Bug 2706514 (reopen): the SFE subscriber for UPDATE_OP_STATUS calls startOperationIfNotStarted(),
     * which uses domain.currentOperationInfo.woOperationStepRecord — i.e., the op step the operator
     * has currently selected in the SFE grid, NOT the step this NC was created against. If the operator
     * selected a different Waiting/Available step before clicking Done on the NC, dispatching the event
     * would silently auto-start that unrelated step (operation_status flipped from 'W' to 'S' server-side
     * with no actual work performed). Skip the dispatch when the operator has navigated away.
     *
     * On the same op step the dispatch is a no-op anyway (current step is now 'C' after closure, which
     * does not satisfy startOperationIfNotStarted's W/A gate), so this guard only changes behavior in
     * the broken case.
     */
    private dispatchSfeUpdateOpStatusGuarded(): void {
        const ncSfeOp     = lodash.get(this.domain, 'sfeOperation.woOperationStepRecord');
        const currentSfeOp = lodash.get(this.domain, 'externalDomain.currentOperationInfo.woOperationStepRecord');
        const sameStep = !!ncSfeOp && !!currentSfeOp
            && ncSfeOp.operationCode === currentSfeOp.operationCode
            && Number(ncSfeOp.stepOrder ?? 0)    === Number(currentSfeOp.stepOrder ?? 0)
            && Number(ncSfeOp.stepOrderSub ?? 0) === Number(currentSfeOp.stepOrderSub ?? 0);
        if (sameStep) {
            this.domain.externalDomain.dispatchEvent("UPDATE_OP_STATUS");
        }
    }

    navigateToParentNc(ncsn: number): void {
        let request: NonconformanceGetRequestDTO = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "ncsn":           ncsn,
            "isNcViewOnly":   false,
            "securityGroups": this.userData.securityGroups,
        };
        this.nonconformanceService.getNcRecord(request)
            .subscribe(data => {
                if (!data.message || data.messageType === 'INFO') {
                    this.domain.setNcData(data);
                    this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                    let ncTypeObj2 = this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType();
                    this.domain.setNcType(ncTypeObj2);
                    this.domain.ncTypeObject.set(ncTypeObj2);
                    this.setHeaderInfo( this.domain.getNcData().ncRecord);
                    this.updateWithNcRecord(this.domain.getNcData().ncRecord); // TESTING THIS
                    let params = {'ncsn': this.domain.getNcData().ncRecord.ncsn };
                    let stateToGo = this.domain.stateToReturn;
                    const routePath = stateToGo;
                    this.navigateWithReload(routePath, params);
                    this.domain.stateToReturn = null;
                    this.domain.previousState = null;
                    this.domain.siState = null;
                    this.domain.parentncsn = null;
                }
            });
    }

    showModifyKeyData(): void {
        let headerInfo = this.domain.headerInfo();
        let ncData = this.domain.getNcData();
        if (headerInfo.keyDataNcsn) {
            this.lockNc(ncData.ncsn).then( data => {
                if (this.domain.lockedNcsn == ncData.ncsn) {
                    if (!this.keyDataGridConfig) {
                        this.keyDataGridConfig = this.getKeyDataGridConfig();
                    }
                    this.keyDataGridData = [];
                    this.keyDataModified = false;
                    this.keyDataModifiedRow = null;
                    this.keyDataSavedRow = null;
                    let params = {
                        "ncsn":         headerInfo.keyDataNcsn,
                        "businessUnit": this.userData.businessUnit
                    };
                    this.nonconformanceService.getNcKeyData(params).subscribe(data => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.unlockNc(ncData.ncsn, false);
                        } else {
                            for (let i = 0; i < data.keyData.length; i++) {
                                data.keyData[i].index = i;
                            }
                            this.keyDataOriginalData = lodash.cloneDeep(data.keyData);
                            this.keyDataCurrentData = lodash.cloneDeep(data.keyData);
                            this.keyDataGridData = data.keyData;
                            showModal('#modifyKeyDataModal');
                            setTimeout(() => {
                                this.modifyKeyDataGrid()?.getGridInstance()?.refresh();
                            }, 100);
                        }
                    });
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    modifyKeyDataClickOk(): void {
        if(!this.saveKeyData()) {
            return;
        }
        for (let row of this.keyDataCurrentData) {
            if (row.fromHost) {
                this.tipSharedService.messageDialogBoxService.show("FROM_HOST_WARNING", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.tipSharedService.messageDialogBoxService.show("PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            this.saveKeyDataToDb();
                        });
                    }
                });
                return; // exit after 1st row.fromHost
            }
        }
        // no row.fromHost
        this.tipSharedService.messageDialogBoxService.show("PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
            this.saveKeyDataToDb();
        });
    }

    hasEmptySerials() : boolean {
        if(this.keyDataModified && isNullOrEmptyZeroAsNotNull(this.keyDataModifiedRow.serialNum)) {
            this.tipSharedService.messageDialogBoxService.show("ENTER_SN_NUMBER", this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    modifyKeyDataClickCancel(): void {
        hideModal('#modifyKeyDataModal');
        this.unlockNc(this.domain.getNcData().ncsn, false);
    }

    getFilteredKeyDataGridData() {
        let dataGrid = this.modifyKeyDataGrid()?.getGridInstance();
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = Query(this.keyDataGridData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getKeyDataGridConfig(): TipGridConfig<NcKeyDataDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.keyDataGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.nonconformanceService.getKeyDataGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !listNullOrEmpty(this.keyDataGridData)) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onRowUpdating = (e) => {
            if (!this.keyDataModified && !this.keyDataSavedRow) {
                this.keyDataSavedRow = e.oldData;
            }
        };
        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.keyDataModified = true;
                this.keyDataModifiedRow = data;
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType === 'dataRow') {
                if (this.keyDataModified && e.row.data.index != this.keyDataModifiedRow.index) {
                    e.editorOptions.disabled = true;
                } else {
                    e.editorOptions.disabled = false;
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        e.setValue(args.value.toUpperCase());
                    };
                    e.component.selectRowsByIndexes([e.row.data.index]);
                }
            }
        };
        return gridConfig;
    }

    allowKeyDataFirst(): boolean {
        let dataGrid = this.modifyKeyDataGrid()?.getGridInstance();
        if (dataGrid && !this.canSaveKeyData()) {
            let keys = dataGrid.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index > 0;
            } else {
                return this.getFilteredKeyDataGridData().length > 0;
            }
        } else {
            return false;
        }
    }

    allowKeyDataPrev(): boolean {
        let dataGrid = this.modifyKeyDataGrid()?.getGridInstance();
        if (dataGrid && !this.canSaveKeyData()) {
            let keys = dataGrid.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index > 0;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    allowKeyDataNext(): boolean {
        let dataGrid = this.modifyKeyDataGrid()?.getGridInstance();
        if (dataGrid && !this.canSaveKeyData()) {
            let keys = dataGrid.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index < this.getFilteredKeyDataGridData().length - 1;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    allowKeyDataLast(): boolean {
        let dataGrid = this.modifyKeyDataGrid()?.getGridInstance();
        if (dataGrid && !this.canSaveKeyData()) {
            let keys = dataGrid.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index < this.getFilteredKeyDataGridData().length - 1;
            } else {
                return this.getFilteredKeyDataGridData().length > 0;
            }
        } else {
            return false;
        }
    }

    canSaveKeyData(): boolean {
        return this.keyDataModified;
    }

    canCancelKeyData(): boolean {
        return this.keyDataModified;
    }

    firstKeyData(): void {
        let dataGrid = this.modifyKeyDataGrid()?.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(0), false);
    }

    prevKeyData(): void {
        let dataGrid = this.modifyKeyDataGrid()?.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (!listNullOrEmpty(keys)) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) - 1), false);
        }
    }

    nextKeyData(): void {
        let dataGrid = this.modifyKeyDataGrid()?.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (!listNullOrEmpty(keys)) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) + 1), false);
        }
    }

    lastKeyData(): void {
        let dataGrid = this.modifyKeyDataGrid()?.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredKeyDataGridData().length - 1), false);
    }

    saveKeyData(): boolean {
        if(this.hasEmptySerials()) {
            return false;
        }
        if (this.canSaveKeyData()) {
            for (let i = 0; i < this.keyDataCurrentData.length; i++) {
                if (this.keyDataCurrentData[i].index === this.keyDataModifiedRow.index) {
                    this.keyDataCurrentData[i] = lodash.cloneDeep(this.keyDataModifiedRow);
                }
            }
            this.keyDataModified = false;
            this.keyDataModifiedRow = null;
            this.keyDataSavedRow = null;
        }
        return true;
    }

    cancelKeyDataChanges(): void {
        if (this.canCancelKeyData()) {
            if (this.keyDataSavedRow) {
                for (let i = 0; i < this.keyDataGridData.length; i++) {
                    if (this.keyDataGridData[i].index === this.keyDataSavedRow.index) {
                        this.keyDataGridData[i] = lodash.cloneDeep(this.keyDataCurrentData[i]);
                    }
                }
            }
            this.keyDataModified = false;
            this.keyDataModifiedRow = null;
            this.keyDataSavedRow = null;
            this.firstKeyData();
        }
    }

    saveKeyDataToDb(): void {
        let params = {
            "updates":      [],
            "businessUnit": this.userData.businessUnit
        };
        for (let row1 of this.keyDataOriginalData) {
            for (let row2 of this.keyDataCurrentData) {
                if (row1.index === row2.index) {
                    let different = false;
                    for (let name of Object.getOwnPropertyNames(row1)) {
                        if (row1[name] !== row2[name]) {
                            different = true;
                            break;
                        }
                    }
                    if (different) {
                        let saveRow = {
                            "ncsn":         row2.ncsn,
                            "oldSerialNum": row1.serialNum,
                            "newSerialNum": row2.serialNum,
                            "dateCode":     row2.dateCode,
                            "heatCode":     row2.heatCode,
                            "lotCode":      row2.lotCode,
                            "traceCode":    row2.traceCode
                        };
                        params.updates.push(saveRow);
                    }
                    break;
                }
            }
        }
        this.nonconformanceService.updateNcKeyData(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.dispatchEvent('NC_MODIFY_KEY_DATA_UPDATED');
                hideModal('#modifyKeyDataModal');
            }
            this.unlockNc(this.domain.getNcData().ncsn, false);
        });
    }

    drilldownAssignedTo(): void {
        this.showInfoDrillDown(this.lang().ASSIGNED_TO, {
            drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: this.domain.headerInfo().ncWhoResp,
            businessUnit: this.userData.businessUnit
        });
    }

    drilldownRevisedBy(): void {
        this.showInfoDrillDown(this.lang().REVISED_BY, {
            drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: this.domain.headerInfo().whoModified,
            businessUnit: this.userData.businessUnit
        });
    }

    allowCopyToClipboard(): boolean {
        let ncData = this.domain.getNcData();
        return ncData && ncData.ncsn && !this.domain.isNcCreating();
    }

    copyToClipboard(): void {
        const ncRecord: ExtendedNonconformanceDTO = this.domain.getNcData();
        const params: ClipboardLinkParamsType = {
            "state"        : "/app/nonconformance/ncidentification",
            "snKey"        : "ncsn",
            "snValue"      : ncRecord.ncsn.toString(),
            "businessUnit" : ncRecord.businessUnit
        };
        copyLinkToClipboard(params);
    }

    showNcAuditTrails(): void {
        let customDataParams: AuditTrailCustomDataParams = {
            moduleFk: this.domain.getNcType().ncTypePk,
            moduleRev: this.domain.getNcType().typeRev,
            moduleSn: this.domain.headerInfo().ncsn,
            filterConditions: (elementData: NcCustomData, selectedAuditRecord: any) => {
                return (!elementData.ncLetter || elementData.ncLetter == selectedAuditRecord.ncLetter) &&
                    (!elementData.ncLine || elementData.ncLine == selectedAuditRecord.lineNumber);
            }
        }
        this.auditTrailComponent.loadComponent().then(element => {
            element.showAuditTrail("NC", this.domain.headerInfo().ncsn, this.domain.headerInfo().businessUnit, customDataParams);
        });
    }

    canViewDiscrepancy(): boolean {
        let selectedListRow = this.domain.getSelectedListRow();
        if (selectedListRow) {
            let stat = selectedListRow.ncStatus;
            switch ( stat ) {
                case "NEW":
                    if (this.objectIsEmpty(this.userData.menuAccessMap.NCtsCreatePreNew349) || this.userData.menuAccessMap.NCtsCreatePreNew349.accessType == 'N') {
                        return false;
                    }
                    break;
                case "SPR":
                    if (this.objectIsEmpty(this.userData.menuAccessMap.NCtsCreatePreSupRvw349) || this.userData.menuAccessMap.NCtsCreatePreSupRvw349.accessType == 'N') {
                        return false;
                    }
                    break;
                case "WPD":
                    if (this.objectIsEmpty(this.userData.menuAccessMap.NCtsCreatePrePredis349) || this.userData.menuAccessMap.NCtsCreatePrePredis349.accessType == 'N') {
                        return false;
                    }
                    break;
                default:
                    break;
            }
        }
        return true;
    }

    saveNcType(): Promise<boolean> {
        let params = this.ncTypeSetupDomain.getSaveNcTypeReqDto();
        return firstValueFrom(this.nonconformanceService.saveOrUpdateNcType(params)).then(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                if (data.ncType) {
                    this.ncTypeSetupDomain.saveNcTypeCallback(data.ncType, params.newNcType);
                    this.domain.setNcType(data.ncType);
                    this.domain.ncTypeObject.set(data.ncType);
                    let ncData = this.domain.getNcData();
                    this.ncType = ncData.ncTypeObject ? ncData.ncTypeObject : this.domain.getNcType();
                }
                return true;
            }
        });
    }

    createCa(): void {
        let propertyMapObj = {
            "caPn":                 "ncPn",
            "caPnRev":              "ncPnRev",
            "partDescription":      "ncPnDesc",
            "caSupplier":           "ncSupplier",
            "siteCode":             "siteCode",
            "workOrder":            "workOrder",
            "caCommodity":          "ncCommodity",
            "caContract":           "ncContract",
            "caModelNumber":        "ncModelNumber",
            "caProject":            "ncProject",
            "caPo":                 "ncPo",
            "caQtyNc":              "ncQtyNc",
            "caLotQty":             "ncLotQty",
            "caQtyInsp":            "ncQtyInsp",
            "caLn":                 "ncLn",
            "releaseNum":           "releaseNum",
            "mslLevel":             "mslLevel",
            "caPartCriticality":    "ncPartCriticality",
            "caPriority":           "ncPriority",
            "modLinkSn":            "ncsn",
            "caLocation":           "ncLocation",
            "caFactoryCode":        "ncFactoryCode",
            "fracasIdentifier":     "fracasIdentifier",
            "caProgramCode":        "ncProgramcode",
            "caSummary":            "ncSummary",
            "caBuyer":              "ncBuyer",
            "caSupPn":              "ncSupPn",
            "mfgPartNumber":        "mfgPartNumber",
            "caDrawNum":            "ncDrawNum",
            "caDrawRev":            "ncDrawRev",
            "workCenter":           "workCenter",
            "planner":              "planner",
            "lotNumber":            "lotNumber",
            "productGroup":         "productGroup",
            "productSubgroup":      "productSubgroup",
            "customerNumber":       "customerNumber",
            "salesOrderNumber":     "salesOrderNumber",
            "salesOrderLineNumber": "salesOrderLineNumber",
            "workSupervisor":       "workSupervisor"
        };
        let ncData = this.domain.getNcData();
        let ncType = this.domain.getNcType();
        let params: LinkedCaCreationParams = {
            "parentRecord":             ncData.ncRecord,     //Object from where you want to copy data to CA identification
            "parentLines":              ncData.nclines,       //Object(s) from where you want to copy data to CA Discrepancy
            "propertyMap":              new Map<string, string>(Object.entries(propertyMapObj)),      //Map which map properties of two module
            "currentModule":            'NC',           //Module in which you are currently in
            "letterFieldName":          'ncLetter',    //Filed name of letter eg: ncLetter, chLetter
            "allowLetterSelect":        true,     //If you want to create CA using multiple letter then true, else false
            "defaultLine":              null,     //allowLetterSelect is false than set the current line as default line
            "caDataField":              'canumber',       //casn or canumber in defaultLine/parentLines
            "moduleFk":                 ncType.ncTypePk,
            "moduleRev":                ncType.typeRev,
            "moduleName":               "NC",
            "moduleSn":                 ncData.ncRecord.ncsn,
            "screenName":               "ncIdentification",
            "stateToReturnFromParent":  this.domain.stateToReturn
        };

        if (ncData.nclines.length == 1) {
            params.allowLetterSelect = false;
            params.defaultLine = ncData.nclines[0];
        }
        this.lockNc(ncData.ncRecord.ncsn).then( data => {
            if (this.domain.lockedNcsn == ncData.ncRecord.ncsn && !this.domain.lockedByOther()) {
                this.linkedCaCreationPrompt.loadComponent().then(element => {
                    element.openLinkedCaCreationPrompt(params)
                });
            } else if (objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    cancelCreationUnlock(): void {
        this.unlockNc(this.domain.lockedNcsn);
    }

    openNcLetterModal(): void {
        this.ncDiscDesc = "";
        this.ncDispInst = "";
        this.ncLetterListGridData = [];
        this.currentSelectedNcLetter = null;
        this.ncLetterListGridConfig = this.getNcLetterListGridConfig();
        this.setNcLetterModalEditorConfig();
        let ncData = this.domain.getNcData();
        if (ncData) {
            this.ncLetterListGridData = lodash.cloneDeep(ncData.viewLetterList);
            this.hideNcLineDFields();
        }
        this.initNcLetterAttachmentSettings();
        showModal("#selectNcLetterModal");
    }

    hideNcLineDFields(): void {
        let ncData = this.domain.getNcData();
        if (this.domain.getPwAdmin().allowViewWdPriorToWcl === "F" && ncData.ncStatus !== "WCL" && ncData.ncStatus !== "CLS") {
            this.ncLetterListGridData = this.ncLetterListGridData.map(item => {
                item.lineNumber = null;
                item.dispCauseCode = null;
                item.dispDisposition = null;
                item.dispLineQty = null;
                item.costOfQuality = null;
                return item;
            });
        }
    }

    initNcLetterAttachmentSettings(): void {
        this.ncDispInstAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.ncDiscDescAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
    }

    getNcLetterListGridConfig(): TipGridConfig<NcLineDDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncLetterListGridContainer);
        gridConfig.columns = this.getNcLetterListGridColumns();
        gridConfig.showBorders = true;
        gridConfig.height = 300;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (!listNullOrEmpty(this.ncLetterListGridData)) {
                e.component.selectRowsByIndexes([0]);
                this.currentSelectedNcLetter = this.ncLetterListGridData[0];
                this.getAllMemoTextForNcLetter();
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.currentSelectedNcLetter = this.ncLetterListGridData[this.ncLetterListGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedNcLetter = e.data;
                this.getAllMemoTextForNcLetter();
            }
        };

        gridConfig.stateStoring = this.ncLetterListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.ncLetterListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getAllMemoTextForNcLetter(): void {
        if (this.currentSelectedNcLetter) {
            this.ncDispInstAttachmentSettings.attachmentGrp = this.currentSelectedNcLetter.dispAttachmentGrp;
            this.ncDiscDescAttachmentSettings.attachmentGrp = this.currentSelectedNcLetter.discAttachmentGrp;
            this.ncGetMemoText(this.currentSelectedNcLetter.nclineMtsn, "ncDiscDesc");
            this.ncGetMemoText(this.currentSelectedNcLetter.dispMtsn, "ncDispInst");
        }
    }

    ncGetMemoText(id: number, key: string): void {
        let params = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         id,
            "businessUnit": this.userData.businessUnit
        };
        this.nonconformanceService.getMemoText(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this[key] = data.text;
            }
        });
    }

    setNcLetterModalEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.readOnly = true;
        editorConfig.height = 400;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.ncDiscDescCommentsContainer(), editorConfig);
        setHtmlConfigToComponent(this.ncDispInstContainer(), editorConfig);
        setHtmlConfigToComponent(this.refToMemoTextContainer(), editorConfig);
    }

    getNcLetterListGridColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   this.lang().LETTER,
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   this.lang().LINE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'discLineQty',
                "caption":   this.lang().DISC_LINE_QTY,

            },
            {
                "alignment": 'center',
                "dataField": 'discCauseCode',
                "caption":   this.lang().DISC_CAUSE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'discDisposition',
                "caption":   this.lang().DISC_DISPOSITION,
            },
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   this.lang().DISC_DEFECT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'defectQty',
                "caption":   this.lang().DISC_DEFECT_QTY,
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   this.lang().DISC_DEFECT_LOCATION,
            },
            {
                "alignment": 'center',
                "dataField": 'complaintCode',
                "caption":   this.lang().DISC_COMPLAINT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   this.lang().DISC_PROCESS_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'corrCode',
                "caption":   this.lang().CACO_CORR_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'caCode',
                "caption":   this.lang().CACO_CA_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'dispCauseCode',
                "caption":   this.lang().DISP_CAUSE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'dispDisposition',
                "caption":   this.lang().DISP_DISPOSITION,
            },
            {
                "alignment": 'center',
                "dataField": 'dispLineQty',
                "caption":   this.lang().DISP_LINE_QTY,
            },
            {
                "alignment": 'center',
                "dataField": 'costOfQuality',
                "caption":   this.lang().DISP_COST_OF_QUALITY,
            },
            {
                "alignment": 'center',
                "dataField": 'physicalQty',
                "caption":   this.lang().WCLS_PHYSICAL_QTY,
            }
        ];
        return columns;
    }

    workFlowActive(): boolean {
        let pwadminExt = this.getPwAdminExt();
        let ncType = this.domain.getNcType();
        let ncData = this.domain.getNcData();
        if (ncType && ncType.enableNcHold && ncData && ncData.ncStatus) {
            this.isWorkflowEnabled = (ncType.enableNcHold == "T" || ncType.activateOutboundWorkflow == "T") ? true : false;
        } else {
            this.isWorkflowEnabled = false;
        }
        if (ncData && ncData.ncStatus) {
            this.isWorkflowReadOnly = !(this.isWorkflowEnabled && ncData.ncStatus == "WD" && this.domain.userHasEditAccess() && this.domain.relatedNcTypeAllowsEdit())
                || ( !pwadminExt ||  pwadminExt.allowModifyNcWorkflow === "F");
        } else {
            this.isWorkflowReadOnly = true;
        }
        return this.isWorkflowEnabled;
    }

    getPwAdminExt(): NcPwadminExt {
        let ncPwadmin = lodash.cloneDeep(this.domain.getPwAdmin());
        if (!ncPwadmin) {
            return null;
        }
        if (!ncPwadmin.ncPwadminExt) {
            ncPwadmin.ncPwadminExt = {
                'allowModifyNcWorkflow': "T"
            };
        }
        return ncPwadmin.ncPwadminExt;
    }

    openWorkflowModal(): void {
        this.currentWorkflow = {};
        this.ncRecord = this.domain.getNcData().ncRecord;
        if (this.ncRecord.ncsn) {
            this.focusId = "";
            //set temp values for NC data for binding
            this.currentWorkflow.operationCode = this.ncRecord.operationCode;
            this.currentWorkflow.stepOrder = this.ncRecord.stepOrder;
            this.currentWorkflow.stepOrderSub = this.ncRecord.stepOrderSub;
            this.currentWorkflow.holdOperationCode = this.ncRecord.holdOperationCode;
            this.currentWorkflow.holdStepOrder = this.ncRecord.holdStepOrder;
            this.currentWorkflow.holdStepOrderSub = this.ncRecord.holdStepOrderSub;
            this.currentWorkflow.reworkOperationCode = this.ncRecord.reworkOperationCode;
            this.currentWorkflow.reworkStepOrder = this.ncRecord.reworkStepOrder;
            this.currentWorkflow.reworkStepOrderSub = this.ncRecord.reworkStepOrderSub;
            showModal('#workflowModal');
        }
    }

    cancelWorkflow(): void {
        hideModal('#workflowModal');
    }

    workflowWarningClickOk(): void {
        showModal('#workflowModal');
    }

    saveWorkflow(): void {
        let params: BaseNonconformanceDTO = {
            "businessUnit":        this.ncRecord.businessUnit,
            "workOrder":           this.ncRecord.workOrder,
            "holdOperationCode":   this.currentWorkflow.holdOperationCode,
            "holdStepOrder":       this.currentWorkflow.holdStepOrder,
            "holdStepOrderSub":    this.currentWorkflow.holdStepOrderSub,
            "reworkOperationCode": this.currentWorkflow.reworkOperationCode,
            "reworkStepOrder":     this.currentWorkflow.reworkStepOrder,
            "reworkStepOrderSub":  this.currentWorkflow.reworkStepOrderSub,
        };

        this.nonconformanceService.validateNcWorkFlow(params).subscribe(data => {
            if (data.message) {
                this.focusId = data.message;
                let field = (this.focusId == "reworkOperationCode") ? "REWORK" : "HOLD";
                this.warningMessage = this.getVariMessage("OP_DOES_NOT_EXIST_ROUTING");
                this.warningMessage = this.warningMessage.replace("%1%", this.getVariMessage(field));
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                hideModal('#workflowModal');
                if (this.ncRecord.operationCode != this.currentWorkflow.operationCode ||
                    this.ncRecord.stepOrder != this.currentWorkflow.stepOrder ||
                    this.ncRecord.holdOperationCode != this.currentWorkflow.holdOperationCode ||
                    this.ncRecord.holdStepOrder != this.currentWorkflow.holdStepOrder ||
                    this.ncRecord.holdStepOrderSub != this.currentWorkflow.holdStepOrderSub ||
                    this.ncRecord.reworkOperationCode != this.currentWorkflow.reworkOperationCode ||
                    this.ncRecord.reworkStepOrder != this.currentWorkflow.reworkStepOrder ||
                    this.ncRecord.reworkStepOrderSub != this.currentWorkflow.reworkStepOrderSub) {
                    this.ncRecord.operationCode = this.currentWorkflow.operationCode;
                    this.ncRecord.stepOrder = this.currentWorkflow.stepOrder;
                    this.ncRecord.holdOperationCode = this.currentWorkflow.holdOperationCode;
                    this.ncRecord.holdStepOrder = this.currentWorkflow.holdStepOrder;
                    this.ncRecord.holdStepOrderSub = this.currentWorkflow.holdStepOrderSub;
                    this.ncRecord.reworkOperationCode = this.currentWorkflow.reworkOperationCode;
                    this.ncRecord.reworkStepOrder = this.currentWorkflow.reworkStepOrder;
                    this.ncRecord.reworkStepOrderSub = this.currentWorkflow.reworkStepOrderSub;
                    this.domain.isNcUpdating.set(true);
                    if (this.domain.isShopFloorNc()) {
                        this.ncWorkflowUpdated.set(true);
                    }
                    this.saveNcData(this.ncRecord);
                }
            }
        });
    }

    stepOrderFindHold(): void {
        this.workFlowStepFind = "hold";
        this.showStepOrderFindForm();
    }

    stepOrderFindRework(): void {
        this.workFlowStepFind = "rework";
        this.showStepOrderFindForm();
    }

    showStepOrderFindForm() {
        this.domain.stepOrderOkClick = this.stepOrderFindFormGridClickOK.bind(this);
        this.domain.stepOrderFindForm.loadComponent().then(element => {
            element.showFindForm(this.ncRecord.workOrder);
        });
    }

    stepOrderFindFormGridClickOK(selectedRow: StepOrderFindFormEventType): void {
        if (!listNullOrEmpty(selectedRow) && selectedRow[0].workOrder) {
            if (this.workFlowStepFind == "hold") {
                this.currentWorkflow.holdStepOrder = selectedRow[0].stepOrder;
                this.currentWorkflow.holdOperationCode = selectedRow[0].operationCode;
                this.currentWorkflow.holdStepOrderSub = selectedRow[0].stepOrderSub;
            } else if (this.workFlowStepFind == "rework") {
                this.currentWorkflow.reworkStepOrder = selectedRow[0].stepOrder;
                this.currentWorkflow.reworkOperationCode = selectedRow[0].operationCode;
                this.currentWorkflow.reworkStepOrderSub = selectedRow[0].stepOrderSub;
            }
            this.workFlowStepFind = "";
        }
    }

    // Getting Purchasing Detail data

    getPurchasingDetailInfo(): void {
        this.purchasingDetailsData = [];
        let ncRecord = this.domain.getNcData().ncRecord;
        if (ncRecord && ncRecord.ncRecNum && ncRecord.ncPo && ncRecord.ncLn > 0) {
            let params: PurchasingDetailRequestDTO = {
                "businessUnit":   ncRecord.businessUnit,
                "receiverNumber": ncRecord.ncRecNum,
                "poNumber":       ncRecord.ncPo,
                "poLine":         ncRecord.ncLn
            };
            this.nonconformanceService.getPurchasingDetailForByReceiver(params).subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.purchasingDetailsData = data.receipts || [];
                    showModal("#purchasingDetailModal");
                    this.loadPurchasingDetailGrid();
                }
            });
        } else {
            this.tipSharedService.messageDialogBoxService.show("REQUIRED_FIELD_MISSING_FOR_GETTING_PURCHASING_DETAILS", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    loadPurchasingDetailGrid() {
        this.purchasingDetailGridConfig = this.getPuchasingDetailGridConfig();
        setTimeout(() => {
            this.purchasingDetailGrid().getGridInstance().refresh();
        }, 100);
    }

    getPuchasingDetailGridConfig(): TipGridConfig<PurchasingDetailReceipt> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.purchasingDetailGridContainer);
        gridConfig['columns'] = this.getReceiptsGridColumns();
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.height = 300;
        gridConfig.stateStoring = this.purchasingDetailGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.purchasingDetailGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getReceiptsGridColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   this.lang().RECEIVER_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   this.lang().PO_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   this.lang().PO_LINE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateRec',
                "dataType":  'date',
                "caption":   this.lang().DATE_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'transactionType',
                "caption":   this.lang().TRANSACTION_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   this.lang().PROJECT,
            },
            {
                "alignment": 'center',
                "dataField": 'poDistributionId',
                "caption":   this.lang().PO_DISTRIBUTION_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'projectId',
                "caption":   this.lang().PROJECT_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'taskId',
                "caption":   this.lang().TASK_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   this.lang().LOT_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOrdered',
                "caption":   this.lang().QUANTITY_ORDERED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyDelivered',
                "caption":   this.lang().QUANTITY_DELIVERED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyCancelled',
                "caption":   this.lang().QUANTITY_CANCELED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOpen',
                "caption":   this.lang().QUANTITY_OPEN,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   this.lang().QUANTITY_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyRejected',
                "caption":   this.lang().QUANTITY_REJECTED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   this.lang().QUANTITY_SCRAPPED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMrb',
                "caption":   this.lang().QUANTITY_MRB,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyDestroyed',
                "caption":   this.lang().QUANTITY_DESTROYED,
            },
            {
                "alignment": 'center',
                "dataField": 'hostMrpType',
                "caption":   this.lang().HOST_MRP_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'hostLastImportDate',
                "caption":   this.lang().HOST_LAST_IMP_DATE,
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   this.lang().HOST_ORGANIZATION,
            }
        ];
        return columns;
    }

    updateLockStatus(lockSn: number, lockByOther: boolean): void {
        this.domain.lockedNcsn = lockSn;
        this.domain.lockedByOther.set(lockByOther);
    }

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number): Promise<void> {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.nonconformanceService.updateRecordLockWithNewSession(params)).then(data => {
            if (data) {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockSn, false);
                }
            }
        });
    }

    startStampClickEvent(element: TipQaUiElement): void {
        if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.currentDate, true);
                    this.domain.dispatchEvent('CUSTOM_DATE_TIME_MODIFIED');
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
                this.domain.dispatchEvent('CUSTOM_DATE_TIME_MODIFIED');
            }
        }
    }

    isShopFloorNcViewOnly(): boolean {
        return this.domain.isShopFloorNc() && lodash.get(this, 'userData.menuAccessMap.SFEfrmSfeProcess822.accessType', 'V') !== 'E';
    }

    openPartNumberFindFromUpdateTC() {
        this.domain.updateTcModalRecord.isFromUpdateTcModal = true;
        this.partNumberFindForm.loadComponent().then(element => element.showFindForm());
    }

    partNumberFindFormGridClickOK (selectedRow: PartNumberFindFormEvent) {
        if (this.domain.updateTcModalRecord.isFromUpdateTcModal) {
            this.domain.updateTcModalRecord.replacePartNumber = selectedRow[0].partNumber;
            this.domain.updateTcModalRecord.isFromUpdateTcModal = false;
        }
    }

    openSerialAssignFindForm(): void {
        this.serialAssignFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    serialAssignFindFormGridClickOK(selectedRow: SerialAssignFindFormEventType): void {
        if (selectedRow[0] && selectedRow[0].serialnum) {
            this.domain.updateTcModalRecord.replaceSerialNumber = selectedRow[0].serialnum;
        }
    }

    showNcSubscription() {
        this.ncSubscriptionComponent.loadComponent()
            .then(element => {
                element.openNcSubscriptionPrompt(
                    this.domain.getNcData().ncRecord,
                    this.domain.getPwAdmin(),
                    this.domain.supplierRestrictionObj.supplierRestricted
                );
                this.refreshDataSource.update(v => v + 1);
                element.processSubscriptionComponent.subscriptionIdentifierLoaded
                    .then(() => setTimeout(() => this.refreshDataSource.update(v => v + 1), 0));
            });
    }

    updateNcTabUrls(fromSfe: boolean = false): void {
        // Direct URL mapping for Angular Router (no state conversion needed)
        this.ncTabUrlMap.set("ncList", fromSfe ? '/app/shopfloorexecution/sfenonconformance/sfenclist' : '/app/nonconformance/nclist');
        this.ncTabUrlMap.set("ncIdentification", fromSfe ? '/app/shopfloorexecution/sfenonconformance/sfencidentification' : '/app/nonconformance/ncidentification');
        this.ncTabUrlMap.set("ncDiscrepancy", fromSfe ? '/app/shopfloorexecution/sfenonconformance/sfencdiscrepancy' : '/app/nonconformance/ncdiscrepancy');
        this.ncTabUrlMap.set("ncCauseCorrectiveAction", fromSfe ? '/app/shopfloorexecution/sfenonconformance/sfenccausecorrectiveaction' : '/app/nonconformance/nccausecorrectiveaction');
        this.ncTabUrlMap.set("ncDisposition", fromSfe ? '/app/shopfloorexecution/sfenonconformance/sfencdisposition' : '/app/nonconformance/ncdisposition');
        this.ncTabUrlMap.set("ncApprovals", fromSfe ? '/app/shopfloorexecution/sfenonconformance/sfencapprovals' : '/app/nonconformance/ncapprovals');
        this.ncTabUrlMap.set("ncClosure", fromSfe ? '/app/shopfloorexecution/sfenonconformance/sfencclosure' : '/app/nonconformance/ncclosure');
        this.ncTabUrlMap.set("ncActionHistory", fromSfe ? '/app/shopfloorexecution/sfenonconformance/sfencactionhistory' : '/app/nonconformance/ncactionhistory');
    }

    navigateToTab(tabKey: string): void {
        const routeUrl = this.ncTabUrlMap.get(tabKey);
        if (routeUrl) {
            this.navigate([routeUrl], {});
        }
    }

    getDefaultContacts() {
        if (isNullOrEmpty(this.userData.restrictSupplier)) {
            return Promise.resolve();
        }
        let ncRecord = this.domain.getNcData().ncRecord;
        if (ncRecord && ncRecord.ncSupplier) {
            let params = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     isNullOrEmpty(this.ncRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            return firstValueFrom(this.nonconformanceService.getSupplierDefaultContacts(params)).then(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show("VIEW_PERSON_APPR_GRP", this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let contacts = [];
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

    createNCApprovalGroup(newWhoResp: string, approvalGroup: string): void {
        let comments = this.documentReversalCommentModel;
        if (newWhoResp) {
            this.doReverseNc(comments, null, approvalGroup, newWhoResp);
        }
    }

    getNcTaskPlanGridDataAndValidate(){
        let lineNumbers:any = null;
        let ncLetterList:any = null;
        let params: NonconformanceTaskLoadRequestDTO = {
            "businessUnit":       this.userData.businessUnit,
            "masterBusinessUnit": this.userData.masterBusinessUnit,
            "loginId":            this.userData.loginId,
            "ncsn":               this.ncRecord.ncsn,
            "lineNumber":         lineNumbers,
            "fromSQM":            "SQM",
            "ncLetterList":       ncLetterList //Don't send anything if tasks are consolidated into one letter
        };

        this.angularDataService.nonconformanceTaskLoad(params).pipe(map(result => result.body)).subscribe(result => {
            let message = result.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ncTaskPlanGridData = result.taskPlanData ? result.taskPlanData : [];
                this.validateDueDateAssignToForTaskCode();
            }
        });
       }

       validateDueDateAssignToForTaskCode(){
        let validationMessage = "";
        let dateAndAssgnToList:any[] = [];
        let dateList:any[] = [];
        let assignToList: any[] = [];
        let ncTypeObject = this.domain.ncTypeObject();
        for (let i = 0;i < this.ncTaskPlanGridData.length;i++) {
            if(((this.ncRecord.ncStatus == 'WD' && ncTypeObject.validateAssignedToDueDateWd == 'T') || (this.ncRecord.ncStatus == 'WCL' && ncTypeObject.validateAssignedToDueDateWcl == 'T')) && (isNullOrEmpty(this.ncTaskPlanGridData[i].assignTo) || isNullOrEmpty(this.ncTaskPlanGridData[i].dateActionDue))){
                if(isNullOrEmpty(this.ncTaskPlanGridData[i].assignTo) && isNullOrEmpty(this.ncTaskPlanGridData[i].dateActionDue))
                {
                    dateAndAssgnToList.push(this.ncTaskPlanGridData[i].taskCode +" Letter: [" +this.ncTaskPlanGridData[i].ncLetter +"]");
                }else if(isNullOrEmpty(this.ncTaskPlanGridData[i].assignTo) && !isNullOrEmpty(this.ncTaskPlanGridData[i].dateActionDue)){

                    assignToList.push(this.ncTaskPlanGridData[i].taskCode +" Letter: [" +this.ncTaskPlanGridData[i].ncLetter +"]");
                }else if(isNullOrEmpty(this.ncTaskPlanGridData[i].dateActionDue) && !isNullOrEmpty(this.ncTaskPlanGridData[i].assignTo))
                {
                    dateList.push(this.ncTaskPlanGridData[i].taskCode+" Letter: [" +this.ncTaskPlanGridData[i].ncLetter +"]");
                }
            }
        }

        if(dateAndAssgnToList.length > 0 || assignToList.length > 0  || dateList.length > 0){

            if(dateAndAssgnToList.length > 0){
                validationMessage +=  this.lang().DUE_DATE_AND_ASSIGNED_TO_REQUIRED_FOR_TASK_CODE + ":"
                                      + dateAndAssgnToList.toString() + "\n" ;
            }

            if(assignToList.length > 0){
                validationMessage += this.lang().ASSIGNED_TO_REQUIRED_FOR_TASK_CODE + ":"
                                     + assignToList.toString() + "\n";
            }

            if(dateList.length > 0 ){
                validationMessage += this.lang().DUE_DATE_REQUIRED_FOR_TASK_CODE + ":"
                                    + dateList.toString() + "\n" ;
            }

        }

        if(validationMessage.length > 0)
        {
            this.tipSharedService.messageDialogBoxService.show(validationMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }else if(isNullOrEmpty(validationMessage)){
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents()).then(() => {
                this.domain.dispatchEvent("NC_RECORD_PROCESS");
            });
        }
    }

    checkClockOnAndPriorOperations() {
        let failedOpCodeList = priorStepOrdersIncomplete(this.domain.externalDomain.currentOperationInfo.woOperationStepRecord, this.domain.externalDomain.originalOperationGridData());
        if (failedOpCodeList) {
            this.priorOpNotCompletedMsg = this.getVariMessage("WARN_COMPLETE_PRIOR_OPERATION_SIMPLE");
            this.failedOpCodeList =  failedOpCodeList;
            showModal(this.incompleteOpModal().nativeElement);
            return;
        }
        this.checkClockOn();
    }

    ncPopuDataClickOk(data: popupOkClickType) : void {
        this.domain.popupOkClickedData.set(data);
        this.domain.dispatchEvent("POP_UP_DATA_OK_CLICKED");
    }

    ncPopupDataClickCancel() : void {
        this.domain.dispatchEvent("POP_UP_DATA_CANCEL_CLICKED");
    }

    loadPopupCodeSetupData(): void {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.nonconformanceService.getPopupCodeSetupData(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.popupCodeSetupData = data;
                }
            });
    }

    loadManufacturerList(): void {
        let params = {
            "businessUnit":     this.userData.businessUnit
        };
        this.angularDataService.findManufacturerList(params)
            .subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.manufactuerList.set(data.gManufacturerList);
                }
            });
    }

    shouldWoBeVisibleInHeader() {
        return !isNullOrEmpty(this.domain.headerInfo().workOrder);
    }

    shouldRecNumBeVisibleInHeader() {
        return !isNullOrEmpty(this.domain.headerInfo().ncRecNum);
    }

	areNavigationButtonsHidden(): boolean {
		return this.tipSharedService.stateInfoService.getCurrentState() == '/app/nonconformance/nclist';
	}

    async loadListForNcReportDownload(params: QueryBuilderQueryType, qsource?: QuerySourceType, downloadReport?: boolean) {
        if (!isNullOrUndefined(qsource) && qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        this.domain.lastQuery = params;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        if (params) {
                if(!isNullOrUndefined(downloadReport) && downloadReport) {
                    params.exportingData = true;
                } else {
                    params.exportingData = false;
                }
                params.requireTotalCount = true;

                return firstValueFrom(this.angularDataService.queryNcList(params).pipe(
                    map(res => res.body)
                )).then((response)=>{
                    if(response){
                        if (response.message && response.messageType != "INFO") {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            return Promise.resolve({
                                "data":       [],
                                "totalCount": 0
                            });
                        } else {
                            if (response.message) {
                                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                            if (downloadReport) {
                                this.domain.ncListForDownload.set(response.ncList);
                            }
                            return Promise.resolve({
                                "data": this.domain.getNcList(),
                                "totalCount": response.totalCount
                            });
                        }
                    }
                });
         }
    }

    promptUserForTaskPlanCopy(selected: any, newNcQty: number, isLetterSplit: boolean): void {
        // prompt user for task planning copy based on nc type setup
        this.domain.copyNcTaskPlan.set(false);
        let ncData = this.domain.getNcData();
        if (ncData.nclinesD.length > 0) {
            let lineNumbers:any = null;
            let ncLetterList:any = null;
            let params: NonconformanceTaskLoadRequestDTO = {
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "loginId":            this.userData.loginId,
                "ncsn":               ncData.ncRecord.ncsn,
                "lineNumber":         lineNumbers,
                "fromSQM":            "SQM",
                "ncLetterList":       ncLetterList //Don't send anything if tasks are consolidated into one letter
            };

            this.angularDataService.nonconformanceTaskLoad(params).pipe(map(result => result.body)).subscribe(result => {
                let message = result.message;

                if (ncData.ncTypeObject.splitNcWithTaskPlan === "P" && !message) {
                    // Will prompt with yes/no and all lines associated
                    if(isLetterSplit) {
                        this.showMessageWithSelectedLineLetterAndTaskPlanForSplit(selected, selected, newNcQty, isLetterSplit, result.taskPlanData);
                    } else {
                        let params2: NcSerialCreateListDTO = {
                            "ncSerailCreateList": null
                        };
                        params2.ncSerailCreateList = selected.map(item => ({ ncsn: this.domain.getNcData().ncRecord.ncsn,
                                                                                                  businessUnit: this.userData.businessUnit,
                                                                                                  ncTransactSn: item.transactSn }));

                        this.nonconformanceService.getNcSerialDispListWithLetterLine(params2).subscribe(data => {
                            const uniqueLineLetter = new Set();
                            let ncSerialDispList: NcSerialDisp[] = data.ncSerialDispList.filter(item => {
                                const value: string = item.ncLetter + item.lineNumber.toString();
                                if (uniqueLineLetter.has(value)) {
                                    return false;
                                }
                                uniqueLineLetter.add(value);
                                return true;
                            });;

                            this.showMessageWithSelectedLineLetterAndTaskPlanForSplit(selected, ncSerialDispList, newNcQty, isLetterSplit, result.taskPlanData);
                        });
                    }

                } else if (ncData.ncTypeObject.splitNcWithTaskPlan === "A") {
                    this.domain.copyNcTaskPlan.set(true);
                    let message = this.getVariMessage("NONCONFORMANCE_SPLIT_AUTO");
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.ncSplit(selected, newNcQty, isLetterSplit);
                    });
                } else {
                    this.ncSplit(selected, newNcQty, isLetterSplit);
                }

            });
        } else {
            this.ncSplit(selected, newNcQty, isLetterSplit);
        }
    }

    ncSplit(selected: any, newNcQty: number, isLetterSplit: boolean): void {
        if(isLetterSplit) {
            this.ncLetterSplit(selected, newNcQty);
        } else {
            if (this.splitBySerial) {
                this.ncSplitBySerial(selected);
            } else {
                this.ncSplitByLot(selected);
            }
        }
    }

    showMessageWithSelectedLineLetterAndTaskPlanForSplit(selected: any, selectedLineLetters: any, newNcQty: number, isLetterSplit: boolean, taskPlanData: TaskPlanDataDTO[]): void {
        // Build replacement string based on ncLinesD with required task planning
        var linesWithTaskPlan = "";
        let ncData = this.domain.getNcData();
        for (var i = 0; i < ncData.nclinesD.length; i++) {
            let onlyLetterD: string = ncData.nclinesD[i].ncLetter;
            let onlyLineD: number = ncData.nclinesD[i].lineNumber;
            let lineAndLetterD: string = onlyLetterD + onlyLineD.toString();
            if(selectedLineLetters.some(item => item.ncLetter === lineAndLetterD || (item.ncLetter === onlyLetterD && item.lineNumber && item.lineNumber === onlyLineD))
                && taskPlanData.some(item => item.ncLetter === onlyLetterD && item.lineNumber === onlyLineD)) {
                if (linesWithTaskPlan.length != 0) {
                    linesWithTaskPlan += ", ";
                }
                linesWithTaskPlan += lineAndLetterD;
            }
        }

        // Display NC Split Yes/No prompt
        let message = this.getVariMessage("NONCONFORMANCE_SPLIT_ONE_OR_MORE_NC_LETTER").replace('%1%', linesWithTaskPlan);
        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.domain.copyNcTaskPlan.set(true);
            }
            this.ncSplit(selected, newNcQty, isLetterSplit)
        });
    }

    showNcTypeListModal(): void {
        this.domain.ncTypeListModalOkClick = (selectedRows) => this.ncTypeSelectOkClick(selectedRows);
        this.domain.ncTypeListModal.loadComponent().then(element => {
            let ncTypeListModalParams: NcTypeListParams = {
                "modLinkFrom": "NC",
                "typeSrClass": this.domain.isShopFloorNc() ? "P" : "",
                "modalTitle": "PLEASE_ENTER_NC_TYPE",
                "filterCurrentNcType": false,
                "isAppliedToShopFloor": this.domain.isShopFloorNc() ? true : false
            }
            element.showModal(ncTypeListModalParams);
        });
    }
    ncTypeSelectOkClick(selectedRows: NcTypeRecResponseDTO[]): void {
        let pass = true;

        if (!listNullOrEmpty(selectedRows)) {
            if (this.domain.getNcData().ncRecord?.ncsn) {
                this.unlockNc(this.domain.getNcData().ncsn);
            }
            let ncType: NcTypeExtDTO = selectedRows[0];
            this.domain.setSelectedListRow(null);
            this.domain.clearSelectedData();

            this.domain.isNcCreating.set(true);
            this.domain.isNcCreateInit.set(true);
            if (this.domain.getPwAdmin().allowViewWdPriorToWcl == 'F') {
                $('#ncDisposition').hide();
            }

            // WR-II-35481-0174.04, WR-II-35481-0174.05
            if (this.domain.isShopFloorNc()) {
                if (ncType.forceSerialUse == 'T' && ncType.invokeTraceControl != 'N' && this.domain.sfeWorkOrder.traceBySerialNumber == 'T' && this.domain.sfeWorkOrder.woSerialCount == 0) {
                    pass = false;
                    this.domain.isNcCreating.set(false);
                    this.warningMessage = this.lang().NC_REQUIRES_SERIAL_NUMBERS;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("NC_REQUIRES_SERIAL_NUMBERS"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
            if (pass) {
                this.domain.setNcType(ncType);
                this.domain.ncTypeObject.set(ncType);
                this.clearSelectedLetterAndLine();
                this.navigateToIdentification(null, true);
            }
        }
    }

    getCurrentTabName(): string {
        const currentState = this.tipSharedService.stateInfoService.getCurrentState();

        if (currentState.includes('ncidentification')) {
            return 'Identification';
        } else if (currentState.includes('ncdiscrepancy')) {
            return 'Discrepancy';
        } else if (currentState.includes('ncdisposition')) {
            return 'Disposition';
        } else if (currentState.includes('nccausecorrectiveaction')) {
            return 'CauseCorrectiveAction';
        } else if (currentState.includes('ncclosure')) {
            return 'Closure';
        } else if (currentState.includes('ncapprovals')) {
            return 'Approvals';
        } else {
            // Default fallback
            return 'Identification';
        }
    }
}
