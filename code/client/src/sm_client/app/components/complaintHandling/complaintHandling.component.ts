
import { AfterViewInit, Component, OnDestroy, OnInit, signal, WritableSignal, viewChild, ChangeDetectionStrategy, effect } from "@angular/core";
import { Router, RouterModule } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Query from "devextreme/data/query"
import { DxHtmlEditorComponent } from "devextreme-angular";
import { ValueChangedEvent } from "devextreme/ui/filter_builder";
import lodash from "lodash";
import $log from 'hlog';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ChType } from "src/sm_client/app/common/dataservice/domain/ChType.model";
import { GSubscriptionIdent } from "src/sm_client/app/common/dataservice/domain/gSubscriptionIdent.model";
import { ChProcessReportRequestDTO } from "src/sm_client/app/common/dataservice/dto/chProcessReportRequestDTO.model";
import { ChSubscriptionInfoDTO } from "src/sm_client/app/common/dataservice/dto/chSubscriptionInfoDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { StateInfoService } from "src/sm_client/app/common/stateInfoService/stateInfoService.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import MessageDialogBoxService from "../messageDialogBox/messageDialogBox.service";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { ComplaintHandlingDomain } from "./complaintHandling.domain";
import { ComplaintHandlingService } from "./complaintHandling.service";
import { ComplaintHandlingCommonController } from "./complaintHandlingCommon.controller";
import { ChListDTO } from "src/sm_client/app/common/dataservice/dto/chListDTO.model";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { ChReverseRequestDTO } from "src/sm_client/app/common/dataservice/dto/chReverseRequestDTO.model";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { ReassigneeFindFormComponent, ReassignFindFormReassignEvent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { firstValueFrom } from "../../utils/observableUtils";
import { ChSubscriptionDeleteRequestDTO } from "../../common/dataservice/dto/chSubscriptionDeleteRequestDTO.model";
import { ChSubscriptionSaveRequestDTO } from "../../common/dataservice/dto/chSubscriptionSaveRequestDTO.model";
import { ChSubscriptionUpdateRequestDTO } from "../../common/dataservice/dto/chSubscriptionUpdateRequestDTO.model";
import { ChSubscriptionListRequestDTO } from "../../common/dataservice/dto/chSubscriptionListRequestDTO.model";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { FindFormLoginIdDTO } from "../../common/dataservice/dto/findFormLoginIdDTO.model";
import { BusinessUnitOnlyRequestDTO } from "../../common/dataservice/dto/businessUnitOnlyRequestDTO.model";
import { TipLinkedCaCreationPromptComponent } from "../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.component";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "../../utils/dxUtils/dxHtmlUtils";
import { FindFormLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model";
import { SubscriptionIdentifierListRequestDTO } from "src/sm_client/app/common/dataservice/dto/subscriptionIdentifierListRequestDTO.model";
import { ChTypeDomain } from "./chAdministration/chModuleSetup/chType/chType.domain";
import { TipAuditTrailComponent } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.component";
import { StandardTextFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/standardTextFindForm/standardTextFindForm.component";
import { TipLinkedNcCreationPromptComponent } from "../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.component";
import { TipSfeClockComponent } from "src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.component";
import { Popup5WhyComponent } from "../5WhyPopup/5WhyPopup.component";
import { TipNavigationEvent, TipNavigationBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-nav-bar/tip-nav-bar.component";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { ChListResponseDTO } from "src/sm_client/app/common/dataservice/dto/chListResponseDTO.model";

@Component({
    selector: 'complainthandling',
    templateUrl: './complaintHandling.html',
    // changeDetection: ChangeDetectionStrategy.OnPush,  // TODO: Re-enable after child components are OnPush-compatible
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        DxHtmlEditorModule,
        ReassigneeFindFormComponent,
        TipDownloadFileComponent,
        TipAuditTrailComponent,
        TipInfoDrilldownComponent,
        GridComponent,
        StandardTextFindFormComponent,
        TipSfeClockComponent,
        TipNavigationBarComponent,
        Popup5WhyComponent,
        LoginIdFindFormComponent,
        TipLinkedCaCreationPromptComponent,
        TipLinkedNcCreationPromptComponent
    ],
})
export class ComplaintHandlingComponent extends ComplaintHandlingCommonController implements OnInit, OnDestroy, AfterViewInit {

    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    stateInfoService: StateInfoService;

    chTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    chTypeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    chTypeListGridHelper: GridHelper;
    chTypeListGridConfig = signal<TipGridConfig<ChType>>(null);
    chTypeListGridData = signal<ChType[]>([]);

    chSubscriptionGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    chSubscriptionGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    chSubscriptionGridConfig = signal<TipGridConfig<ChSubscriptionInfoDTO>>(null);
    chSubscriptionGridHelper: GridHelper;
    chSubscriptionGridData = signal<ChSubscriptionInfoDTO[]>([]);
    chSubscriptionModified = signal<boolean>(false);
    chSubscriptionModifiedRow = signal<ChSubscriptionInfoDTO>(null);
    chSubscriptionSavedRow = signal<ChSubscriptionInfoDTO>(null);
    currentChSubIndex = signal<number>(0);

    keyDataGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    keyDataGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    chKeyDataGridHelper: GridHelper;
    keyDataGridConfig = signal<TipGridConfig<any>>(null);
    keyDataGridData = signal<any[]>([]);
    keyDataCurrentData = signal<any[]>([]);
    keyDataOriginalData = signal<any[]>([]);
    keyDataModified = signal<boolean>(false);
    keyDataModifiedRow = signal<any>(null);
    keyDataSavedRow = signal<any>(null);
    chTypeObject: ChType;
    loginIdList: FindFormLoginIdDTO[];
    thisContext: any;

    documentReversalChStatus = signal<string>('');
    documentReversalCommentModel = signal<string>('');
    documentReversalAskComments = signal<boolean>(false);

    caIdentificationStateRedirectionParams: {
        casn?: number;
        caReturnState?: string
    } = {};

    warningMessage = signal<string>('');
    clockStatePromise: Promise<any>;
    loginIdRowIndex = signal<number>(0);

    subscriptionIdentifiers: GSubscriptionIdent[];
    processParams: ChProcessReportRequestDTO;
    moduleName: string;

    fiveWhyPopUp = viewChild<Popup5WhyComponent>(Popup5WhyComponent);

    chTypeDataGrid = viewChild.required<GridComponent>('chTypeGrid');
    chSubscriptionDataGrid = viewChild.required<GridComponent>('chSubscriptionGrid');
    chKeyDataGrid = viewChild.required<GridComponent>('chKeyDataGrid');

    tipDownloadFileComponent = viewChild<TipDownloadFileComponent>(TipDownloadFileComponent);

    reassigneeFindForm = viewChild<ReassigneeFindFormComponent>(ReassigneeFindFormComponent);

    infoDrillDownForm = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);

    loginIdFindForm = viewChild<LoginIdFindFormComponent>(LoginIdFindFormComponent);

    linkedCaCreationPrompt = viewChild<TipLinkedCaCreationPromptComponent>(TipLinkedCaCreationPromptComponent);

    linkedNcCreationPrompt = viewChild<TipLinkedNcCreationPromptComponent>(TipLinkedNcCreationPromptComponent);

    documentReversalCommentEditor = viewChild<DxHtmlEditorComponent>('documentReversalCommentsContainer');

    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    auditTrailComponentRef = viewChild<TipAuditTrailComponent>(TipAuditTrailComponent);

    standardTextFindForm = viewChild<StandardTextFindFormComponent>('chStandardTextFindForm');

    tipSfeClockComponent = viewChild<TipSfeClockComponent>(TipSfeClockComponent);
    constructor(public domain: ComplaintHandlingDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public chTypeDomain: ChTypeDomain, public complainthandlingservice: ComplaintHandlingService, router: Router) {

        super("complainthandling", domain, tipSharedService, notificationService, complainthandlingservice, chTypeDomain, router);
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.stateInfoService = tipSharedService.stateInfoService;
        this.domain.thisContext = this;

        effect(() => {
            const fiveWhyPopUpComponent = this.fiveWhyPopUp();
            if (fiveWhyPopUpComponent) {
                this.domain.popup5WhyComponent.componentSetter(fiveWhyPopUpComponent);
            }

            const reassigneeFindFormComponent = this.reassigneeFindForm();
            if (reassigneeFindFormComponent) {
                this.domain.reassignFindFormComponent.componentSetter(reassigneeFindFormComponent);
            }

            const infoDrillDownFormComponent = this.infoDrillDownForm();
            if (infoDrillDownFormComponent) {
                this.domain.infoDrillDownComponent.componentSetter(infoDrillDownFormComponent);
            }

            const loginIdFindFormComponent = this.loginIdFindForm();
            if (loginIdFindFormComponent) {
                this.domain.loginIdFindFormComponet.componentSetter(loginIdFindFormComponent);
            }

            const linkedCaCreationPromptComponent = this.linkedCaCreationPrompt();
            if (linkedCaCreationPromptComponent) {
                this.domain.linkedCaCreationPrompt.componentSetter(linkedCaCreationPromptComponent);
            }

            const linkedNcCreationPromptComponent = this.linkedNcCreationPrompt();
            if (linkedNcCreationPromptComponent) {
                this.domain.linkedNcCreationPrompt.componentSetter(linkedNcCreationPromptComponent);
            }

            const auditTrailComponent = this.auditTrailComponentRef();
            if (auditTrailComponent) {
                this.auditTrailComponent.componentSetter(auditTrailComponent);
            }

            const standardTextFindFormComponent = this.standardTextFindForm();
            if (standardTextFindFormComponent) {
                this.domain.standardTextFindFormComponent.componentSetter(standardTextFindFormComponent);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.validateUnAuthorizedAccess("CHfrmChProcess502");
        this.initializeGridVariables();

        this.focusId = null;
        this.subscriptionIdentifiers = [];
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.processParams = {};

        super.activate();

        this.domain.isShopFloorCh = this.stateInfoService.getCurrentState().includes("shopfloorexecution");
        // for standalone this should always be true, from external need to set according to their rules
        this.domain.externalCreateFlag = (!this.domain.isShopFloorCh);

        this.resetEditFlags()

        this.subscribeToEventQueueService(this.domain, "CREATE_LINKED_CA", () => {
            this.createCa(this.domain.currentNumber());
        });

        this.subscribeToEventQueueService(this.domain, "REASSIGN_FIND_FORM_RETURNED", (payload) => {
            let reassigneeFindFormEvent: ReassignFindFormReassignEvent = payload.payload.event;
            this.reassignCh(reassigneeFindFormEvent);
        })

        this.subscribeToEventQueueService(this.domain, "LOGIN_ID_FIND_FORM_RETURNED", (payload) => {
            let loginIdFindFormEvent: LoginIdFindFormEvent = payload.payload.event;
            this.loginIdFindFormGridClickOK(loginIdFindFormEvent);
        })
        this.moduleName = 'CH';
        this.fiveWhyPopUpTitle = this.enums.POP_UP_5_WHY_TITLES.CH_5_WHY_POPUP_TITLE;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeGridHelpers();
        this.setEditorConfigReverseComm();
        this.domain.tipSfeClockComponent = this.tipSfeClockComponent();
    }

    initializeGridHelpers(): void {
        this.chTypeListGridHelper = new GridHelper(this.angularDataService, this.chTypeListGridContainer, this.chTypeListGenericName,
            this.chTypeDataGrid().getGridInstance());
        this.chSubscriptionGridHelper = new GridHelper(this.angularDataService, this.chSubscriptionGridContainer, this.chSubscriptionGridGenericName,
            this.chSubscriptionDataGrid().getGridInstance());
        this.chKeyDataGridHelper = new GridHelper(this.angularDataService, this.keyDataGridContainer, this.keyDataGridGenericName,
            this.chKeyDataGrid().getGridInstance());
    }

    initializeGridVariables(): void {
        this.initializeChTypeGridVariables();
        this.initializeChSubscriptionGridVariables();
        this.initializeChKeyDataGridVariables();
    }

    initializeChTypeGridVariables(): void {
        this.chTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_LIST_GRID_CONTAINER;
        this.chTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_LIST_GRID_GENERIC_NAME;
        this.chTypeListGridData.set([]);
    }

    initializeChSubscriptionGridVariables(): void {
        this.chSubscriptionGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_SUBSCRIPTION_GRID_CONTAINER;
        this.chSubscriptionGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_SUBSCRIPTION_GRID_GENERIC_NAME;
        this.chSubscriptionGridData.set([]);
        this.chSubscriptionGridConfig.set(null);
        this.chSubscriptionModified.set(false);
        this.chSubscriptionModifiedRow.set(null);
        this.chSubscriptionSavedRow.set(null);
    }

    initializeChKeyDataGridVariables(): void {
        this.keyDataGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_KEY_DATA_GRID_CONTAINER;
        this.keyDataGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_KEY_DATA_GRID_GENERIC_NAMES;
        this.keyDataGridConfig.set(null);
        this.keyDataGridData.set([]);
        this.keyDataCurrentData.set([]);
        this.keyDataOriginalData.set([]);
        this.keyDataModified.set(false);
        this.keyDataModifiedRow.set(null);
        this.keyDataSavedRow.set(null);
    }

    onChSubscriptionLoginIdValueChanged(e: ValueChangedEvent, options) {
        options.setValue(e.value);
        options.data.isEdited = "T";
        let loginId = e.value ? lodash.toLower(e.value) : "";
        this.validateLoginId(loginId);
    }

    changeReportOption(): void {
        if (this.processParams.reportOption == 'listOfAllCh') {
            this.processParams.printAttach = false;
            this.processParams.includePopUpInformation = false;
        }
    }

    typeGetProcessKey(type: string): string {
        let key: string = this.domain.typeMap.get(type);
        if (!key) {
            key = "ALL";
        }
        return key;
    }

    processReport(): void {
        this.processParams = {};
        if (this.domain.keyMap?.size) {
            return this.prepProcessDialog();
        }
        const params: BusinessUnitOnlyRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.complainthandlingservice.getChTypeReportLists(params).subscribe( data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.keyMap = new Map();
                data.keylist.forEach(key => this.domain.keyMap.set(key.left, key.right));
                this.domain.keyMap.set("ALL", data.alllist);
                this.domain.typeMap = new Map();
                data.typelist.forEach(type => this.domain.typeMap.set(type.left, type.right));
                this.prepProcessDialog();
            }
        });
    }

    prepProcessDialog(): void {
        this.setProcessParamsWithDefaults();
        if (this.domain.chData?.chRecord?.chsn) {
            this.domain.typeReportList = this.domain.keyMap.get(this.typeGetProcessKey(this.domain.chData.chRecord.chType));
        } else {
            this.domain.typeReportList = this.domain.keyMap.get("ALL");
        }
        showModal("#processReport");
    }

    setProcessParamsWithDefaults(): void {
        if (this.domain.getAllSelectedListRows()?.length < 1) {
            this.processParams.reportOption = "listOfAllCh";
        } else if (this.domain.getAllSelectedListRows()?.length == 1) {
            this.processParams.reportOption = "selectedCh";
        } else if (this.domain.getAllSelectedListRows()?.length > 1) {
            this.processParams.reportOption = "allSelected";
        }
        this.processParams.reportType = null;
        this.processParams.headerImage = true;
        this.processParams.printAttach = false;
        this.processParams.businessUnit = this.userData.businessUnit;
    }

    canPrintProcess(): boolean {
        let retval: boolean = false;
        if (this.processParams.reportOption) {
            if (this.processParams.reportOption == 'listOfAllCh') {
                retval = true;
            }
            if (this.processParams.reportType) {
                retval = true;
            }
        }
        return retval;
    }

    async printProcessReport(): Promise<void> {
        if (await this.isReportRequestValid()) {
            const listContainer = (this.processParams.reportOption != "listOfAllCh") ? "chList" : null;
            this.tipDownloadFileComponent()?.downloadFileFromServer({method: "PUT", name: 'ch/getProcessReport', fields: this.processParams, listContainer: listContainer});
            hideModal("#processReport");
        }
    }

    async isReportRequestValid(): Promise<boolean> {
        const reportOption = this.processParams.reportOption;
        const isPrintCurrentRecord = reportOption == "selectedCh";
        const isPrintSelectedRecords = reportOption == "allSelected";
        const isPrintAllRecords =
            reportOption == "allInQuery" ||
            reportOption == "listOfAllCh";
        const noCurrentRecord = !this.domain.chData?.chRecord?.chsn;
        const noSelectedRows = !this.domain.getAllSelectedListRows()?.length;
        const noGridData = !this.domain.gridStateInfo?.totalCount;

        if ((noCurrentRecord && isPrintCurrentRecord) || (noSelectedRows && isPrintSelectedRecords)) {
            this.showMessageBox('RECORD_SELECTION_REQUIRED_TO_PRINT_REPORT', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (noGridData && isPrintAllRecords) {
            this.showMessageBox('NO_DATA_TO_PRINT', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (isPrintCurrentRecord) {
            this.processParams.chList = [this.domain.chData.chRecord.chsn];
            return true;
        }

        let chList = await this.loadListForReportDownload();
        if (this.processParams.reportOption == "listOfAllCh") {
            this.processParams.chList = [...new Set(chList.map(ch => ch.chsn))];
            return true;
        } else if (isPrintSelectedRecords) {
            chList = this.domain.getAllSelectedListRows().filter(row =>
                chList.some(ch => ch[this.domain.getKeyName()] == row[this.domain.getKeyName()]));
            if (!chList?.length) {
                this.showMessageBox('RECORD_SELECTION_REQUIRED_TO_PRINT_REPORT', this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }

        if (this.isReportTypeValid(chList)) {
            this.processParams.chList = [...new Set(chList.map(ch => ch.chsn))];
            return true;
        }
        return false;
    }

    async loadListForReportDownload(): Promise<ChListDTO[]> {
        const params = {...this.domain.lastQuery, exportingData: true};
        const data = await firstValueFrom(this.complainthandlingservice.queryChList(params as QueryRequestDTO));
        if (data.message) {
            this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return data.chList ?? [];
    }

    isReportTypeValid(chList: ChListResponseDTO[]): boolean {
        let failSet: Set<string> = new Set();
        for (const rec of chList) {
            const reportTypeList = this.domain.keyMap.get(this.typeGetProcessKey(rec.chType));
            if (!reportTypeList.includes(this.processParams.reportType)) {
                failSet.add(rec.chType);
            }
        }
        if (failSet.size) {
            let warningMessage = this.getVariMessage("CH_TYPE_LIMITS_WHICH_CH_REPORT_TYPES");
            warningMessage = warningMessage.replace("%1%", [...failSet].join(", "));
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    isEditingRecord(): boolean {
        return this.domain.isChUpdating() || this.domain.isChCreating();
    }

    // allowModifyKeyData(): boolean {
    //     return this.keyDataChsn && this.domain.getPwadmin().allowEditKeyData === 'T' && (this.domain.chData && this.domain.chData.seralized);
    // }

    canDelete(): boolean {
        return false;
    }

    canCreate(): boolean {
        //aef 8/7/2018
        //added (this.domain.externalDomain && lodash.has(this.domain.externalDomain, 'currentOperationInfo.woOperationStepRecord.launchExternalType')) ? this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' : false)
        //this is for when we are coming from shop floor:
        //since the nc tab should always be available, but the create button should be disabled if the current record launchExternalType != "N"
        //if this is not coming from shop floor, just default allowChCreation to "true"
        let allowChCreation: boolean = false;
        if (this.domain.isShopFloorCh) {
            allowChCreation = (this.domain.externalDomain && lodash.has(this.domain.externalDomain, 'currentOperationInfo.woOperationStepRecord.launchExternalType') ? this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' : false);
        } else {
            allowChCreation = true;
        }
        return (this.domain.userHasEditAccess() && this.domain.getPwadmin().allowDocumentCreation == 'T' && !this.isEditingRecord() && this.domain.externalCreateFlag && allowChCreation);
    }

    saveOrCancelData(): boolean {
        return this.isEditingRecord();
    }

    cancelChanges(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.resetEditFlags();
            if (this.domain.chData?.chRecord?.chsn) {
                this.setRecord(this.domain.chData.chRecord);
                this.unlockCh(this.domain.chData.chRecord.chsn);
            } else {
                this.domain.clearRecordSpecificDomainData();
                this.navigateToPage('chlist');
            }
        });
    }

    areNavigationButtonsHidden(): boolean {
       return this.tipSharedService.stateInfoService.getCurrentState() == "/app/complainthandling/chlist";
    }

    setDataOnNavigation(data: TipNavigationEvent): void {
        this.unlockCh(this.domain.chData.chRecord.chsn);
        this.setRecord(data.record);
    }

    saveData() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent("CH_RECORD_SAVE");
        });
    }

    process(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent("CH_RECORD_PROCESS");
        });
    }

    createCh(): void {
        if (this.domain.isShopFloorCh) {
            this.checkClockOn();
        } else {
            this.chTypeListGridConfig.set(this.getChTypeListGridConfigs());

            this.complainthandlingservice.getChTypeList()
                .subscribe(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.chTypeListGridData.set(data.chTypeList);
                        this.domain.isChCreating.set(true);
                        showModal("#ChTypeSelect");
                    }
                });
        }
    }

    targetChStatusForPage(): string {
        if (this.checkCurrentPage('identification')) {
            return 'NEW';
        } else if (this.checkCurrentPage('productcomplaint')) {
            return 'NEW';
        } else if (this.checkCurrentPage('evaluation')) {
            return 'WE';
        } else if (this.checkCurrentPage('causecorrectiveaction')) {
            return 'WCA';
        } else if (this.checkCurrentPage('approvals')) {
            return 'WA';
        } else if (this.checkCurrentPage('closure')) {
            return 'WCL';
        } else {
            return null;
        }
    }

    reverseCh(): void {
        if (this.isEditingRecord()) {
            this.warningMessage.set(this.lang().SAVE_DATA_WARNING);
            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.documentReversalChStatus.set(this.targetChStatusForPage());
        if (this.documentReversalChStatus()) {
            this.documentReversalCommentModel.set("");
            this.documentReversalAskComments.set(this.domain.getChData().chTypeObject && this.domain.getChData().chTypeObject.rvrsCmntPrmpt === 'T');
            showModal("#documentReversalMess");
        }
    }

    documentReversalClickRestore(): void {
        this.documentReversalCommentModel.set("");
    }

    documentReversalClickOk(): void {
        let comments: string = this.documentReversalCommentModel();
        if (this.domain.getChData().chTypeObject && this.domain.getChData().chTypeObject.rvrsCmntPrmpt === 'T') {
            if (this.domain.getChData().chTypeObject.forceReverseComment === 'T' && comments.trim() === '') {
                this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING"), MESSAGE_DIALOG_BOX.OK);
                return;
            } else {
                hideModal("#documentReversalMess");
            }
        } else {
            hideModal("#documentReversalMess");
        }

        // Check if reversing from Product/Compliant page - show Remove Data modal
        if (this.checkCurrentPage('productcomplaint')) {
            showModal("#removeDataConfirmationModal");
        } else {
            this.doReverseCh(comments);
        }
    }

    documentReversalClickCancel(): void {
    }

    removeDataClickYes(): void {
        // Hide Remove Data modal
        hideModal("#removeDataConfirmationModal");

        // Execute reverse with stored comments AND flag to clear evaluation data on server
        this.doReverseCh(this.documentReversalCommentModel(), true);
    }

    removeDataClickNo(): void {
        // Hide Remove Data modal
        hideModal("#removeDataConfirmationModal");

        // Execute reverse with stored comments but do NOT clear evaluation data
        this.doReverseCh(this.documentReversalCommentModel(), false);
    }

    doReverseCh(comments: string, clearEvaluationData: boolean = false) {
        let documentReversalChStatus = this.targetChStatusForPage();
        if (documentReversalChStatus) {
            let selectedListRow: ChListDTO = this.domain.chData?.chRecord;
            let params: ChReverseRequestDTO = {
                "chsn":         selectedListRow.chsn,
                "businessUnit": selectedListRow.businessUnit ? selectedListRow.businessUnit : this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "newChStatus":  documentReversalChStatus,
                "comments":     comments,
                "clearEvaluationData": clearEvaluationData  // Flag to tell backend to clear evaluation data
            };
            this.complainthandlingservice.reverseCh(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    let params1: ChRecordGetRequestDTO = {
                        "loginId":        this.userData.loginId,
                        "businessUnit":   this.userData.businessUnit,
                        "chsn":           this.domain.headerInfo.chsn,
                        "securityGroups": this.userData.securityGroups,
                    };
                    this.complainthandlingservice.getChRecord(params1).subscribe(data1 => {
                        if (data1.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data1.message), MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.domain.setChData(data1);
                            let chData = this.domain.getChData();
                            this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
                            this.setHeaderInfo(chData.chRecord);
                            this.domain.dispatchEvent('CH_RECORD_CHANGED');
                        }
                    });
                    selectedListRow.chStatus = documentReversalChStatus;
                    this.domain.headerInfo.chStatus = documentReversalChStatus;
                }
            });
        }
    }

    getChTypeListGridConfigs(): TipGridConfig<ChType> {
        let self = this;
        let gridConfig: TipGridConfig<ChType> = GridComponent.getGridDefaultConfig(this.chTypeListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.complainthandlingservice.getChTypeListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = this.chTypeDataGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                // this.caType = e.component.getSelectedRowsData(0)[0];
                // if(this.caType){
                //     this.getCA(this.caType);
                // }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.chTypeSelectOkClick();
                }
            }
        };
        gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.event.key);
            switch (e.event.key) {
                case "Enter":
                    e.handled = true;
                    self.chTypeSelectOkClick();
                    break;
                case "Escape":
                    e.handled = true;
                    showModal("#ChTypeSelect");
                    break;
            }
        };
        gridConfig.stateStoring = this.chTypeListGridHelper.initGridStateStoring();
        return gridConfig;
    }

    chTypeSelectOkClick(): void {
        $log.info('Submit CH type');
        let dataGrid = this.chTypeDataGrid().getGridInstance();
        let selectedRows: ChType[] = dataGrid.getSelectedRowsData();
        let pass: boolean = true;

        if (selectedRows.length > 0) {
            this.domain.isChCreating.set(true);
            if (this.domain.getChData().chRecord && this.domain.getChData().chRecord.chsn) {
                this.unlockCh(this.domain.getChData().chRecord.chsn);
            }
            // if (this.domain.getPwadmin().allowViewWdPriorToWcl == 'F') {
            //     $('#chDisposition').hide();
            // }
            let chType: ChType = selectedRows[0];
            this.domain.clearRecordSpecificDomainData();
            hideModal("#ChTypeSelect");

            // WR-II-35481-0174.04, WR-II-35481-0174.05
            if (this.domain.isShopFloorCh) {
                if (chType.forceSerialUse == 'T' && this.domain.sfeWorkOrder.traceBySerialNumber == 'T' && this.domain.sfeWorkOrder.woSerialCount == 0) {
                    pass = false;
                    this.domain.isChCreating.set(false);
                    this.messageDialogBoxService.show(this.getVariMessage("CH_REQUIRES_SERIAL_NUMBERS"), MESSAGE_DIALOG_BOX.OK);
                }
            }
            if (pass) {
                this.domain.setChType(chType.chType);
                this.domain.setChTypeObject(chType);
                this.navigateToIdentification(null, true);
            }
        }
    }

    chTypeSelectCancelClick(): void {
        this.domain.isChCreating.set(false);
    }

    isProcessEnabled(): boolean {
        if (this.domain.isChUpdating()) {
            return false;
        }
        if (this.domain.lockedByOther()) {
            return false;
        }
        this.chRecord = (this.domain.chData && this.domain.chData.chRecord) ? this.domain.chData.chRecord : this.chRecord;
        if (this.domain.pwAdmin && this.chRecord) {
            if (this.domain.pwAdmin.allowProcWc == "F" && (this.chRecord.chStatus == 'NEW' || this.chRecord.chStatus == 'WC')) {
                return false;
            }
            if (this.domain.pwAdmin.allowProcWe == "F" && this.chRecord.chStatus == 'WE') {
                return false;
            }
            if (this.domain.pwAdmin.allowProcWca == "F" && this.chRecord.chStatus == 'WCA') {
                return false;
            }
            if (this.domain.pwAdmin.allowProcWcl == "F" && this.chRecord.chStatus == 'WCL') {
                return false;
            }
        }
        return this.domain.getProcessEnabled();
    }

    isReassignEnabled(): boolean {
        return this.domain.getReassignEnabled() && !this.isEditingRecord();
    }

    reassignChPrompt(): void {
        this.chRecord = (this.domain.chData && this.domain.chData.chRecord) ? this.domain.chData.chRecord : this.chRecord;
        this.chTypeObject = (this.domain.chData && this.domain.chData.chTypeObject) ? this.domain.chData.chTypeObject : this.chTypeObject;
        let chsn: number = lodash.get(this, "chRecord.chsn", null);
        if (chsn) {
            this.lockChRecord(this.chRecord.chsn).then(data => {
                if (this.chRecord.chsn == this.domain.lockedChsn() && !this.domain.lockedByOther()) {
                    let supplierRestObj = null;
                    if (this.userData.restrictSupplier) {
                        if (this.userData.businessUnitObj.activateSupplierBySiteCode == "T") {
                            supplierRestObj = this.getRestrictSupplierParamInfoObj(this.chRecord.chSupplier, this.chRecord.siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                        } else {
                            supplierRestObj = this.getRestrictSupplierParamInfoObj(this.chRecord.chSupplier, null, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                        }
                    }
                    this.domain.thisContext = this;
                    this.domain.reassignFindFormSettings = {
                        fromModule: "CH",
                        parentType: this.chTypeObject,
                        showCCLoginFld: this.domain.getPwadmin().allowReassignEmailCc == 'T'
                    }
                    this.domain.reassignFindFormComponent.loadComponent().then(reassignFindForm => {
                        reassignFindForm.openReassignModal(false);
                    });
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.messageDialogBoxService.show(this.getVariMessage("UNABLE_TO_GET_LOCK"), MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    cancelReassignModal(): void {
        this.domain.reassignFindFormComponent.unloadComponent();
        this.unlockCh(this.chRecord.chsn, false);
    }

    fullScreenModal():  void {
        if ($('#pageContent').hasClass("no-margin")) {
            $("#stickySidebar").show();
            $("#shopFloorUiTop").show();
            $('#pageContent').removeClass("no-margin");
            if (this.tipSharedService.stateInfoService.getCurrentState().includes("/app/shopfloorexecution/sfecomplainthandling")) {
                // showFirstPane("ShopFloorSplitter"); // need to work
            }
        } else {
            $("#stickySidebar").hide();
            $("#shopFloorUiTop").hide();
            $('#pageContent').addClass("no-margin");
            if (this.tipSharedService.stateInfoService.getCurrentState().includes("/app/shopfloorexecution/sfecomplainthandling")) {
                // hideFirstPane("ShopFloorSplitter");
            }
        }
    }

    chTypeSelectCreate(): void {
        this.chTypeListGridConfig.set(this.getChTypeListGridConfigs());
        let typeSrClass = this.domain.isShopFloorCh ? "P" : ""; // rjw: may or may not need to be assigned, depending on where/how we're creating CH.
        let modLinkFrom = ""; // rjw: this will need to be assigned in some places. ie. creating CH from RI should assign RI, CH from IP = IP, etc. Only use CH when we're doing a failchaing (creating child CH from existing CH)

        this.complainthandlingservice.getChTypeList()
            .subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.chTypeListGridData.set(data.chTypeList);
                    this.domain.isChCreating.set(true);
                    showModal("#ChTypeSelect");
                }
            });
    }

    checkClockOn(): void {
        if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T") {
            this.domain.tipSfeClockComponent.runClockOn(this.userData.loginId, this.domain.externalDomain, this.userData).then(result => {
                $log.info("checkClockOn: ", result.clockedOn);
                if (result.clockedOn) {
                    this.getClockState();
                }
                this.chTypeSelectCreate();
            });
        } else {
            this.chTypeSelectCreate();
        }
    }

    getClockState(): void {
        this.clockStatePromise = firstValueFrom(this.angularDataService.getSfeClockState()).then(data => {
            $log.info('getClockState: ', data);
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.sfeClockState = data.clock;
                this.domain.externalDomain.sfeClockState = data.clock;
            }
        });
    }

    showChSubscription(): void {
        this.chSubscriptionModified.set(false);
        this.chSubscriptionModifiedRow.set(null);
        this.chSubscriptionSavedRow.set(null);
        if (this.domain.headerInfo.chSubscriptionChsn) {
            let subscriptIndentifierPromise = this.getSubscriptionIdentifiers();
            if (!this.chSubscriptionGridConfig()) {
                this.chSubscriptionGridConfig.set(this.getChSubscriptionGridConfig());
            }
            subscriptIndentifierPromise.then(() => {
                this.loadChSubscriptionList();
            });
        }
    }

    chSubscriptionClickOk(): void {
        if (this.canCancelChSubscription()) {
            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            hideModal("#chSubscriptionModal");
        }
    }

    chSubscriptionClickCancel(): void {
        hideModal("#chSubscriptionModal");
    }

    getFilteredChSubscriptionData(): ChSubscriptionInfoDTO[] {
        let dataGrid = this.chSubscriptionDataGrid().getGridInstance();
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = Query(this.chSubscriptionGridData());
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getChSubscriptionGridConfig(): TipGridConfig<ChSubscriptionInfoDTO> {
        let self = this;
        let gridConfig: TipGridConfig<ChSubscriptionInfoDTO> = GridComponent.getGridDefaultConfig(this.chSubscriptionGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.complainthandlingservice.getChSubscriptionGridColumns(this.lang(), this.subscriptionIdentifiers);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = '350';
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
                this.domain.getPwadmin().allowSubscribeAllLogin === 'T'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.onRowUpdating = (e) => {
            if (!this.chSubscriptionModified() && !this.chSubscriptionSavedRow()) {
                this.chSubscriptionSavedRow.set(lodash.cloneDeep(e.oldData));
            }
            e.newData.subscriptionIdent = e.newData.subscriptionIdent ? lodash.toUpper(e.newData.subscriptionIdent) : null;
        };
        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.chSubscriptionModified.set(true);
                this.chSubscriptionModifiedRow.set(data);
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if (this.chSubscriptionModified() && (e.row.data.chsn != this.chSubscriptionModifiedRow().chsn ||
                    e.row.data.loginId != this.chSubscriptionModifiedRow().loginId ||
                    e.row.data.chSubscriptionRelationPk != this.chSubscriptionModifiedRow().chSubscriptionRelationPk)) {
                    e.editorOptions.disabled = true;
                } else if (e.dataField === 'loginId') {
                    if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
                        this.domain.getPwadmin().allowSubscribeAllLogin !== 'T') {
                        e.editorOptions.disabled = true;
                    }
                } else if (e.dataField === 'subscriptionIdent') {
                    if (!this.isAllowedToEditSubscriptionIdent(e)) {
                        e.editorOptions.disabled = true;
                    } else {
                        e.editorElement.classList.add('uppercase');
                        e.editorOptions.maxLength = 30;
                        this.columnValueChanged(e, 'subscriptionIdent');
                    }
                } else {
                    e.editorOptions.disabled = false;
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (!this.chSubscriptionModified() && e.selectedRowsData.length > 0) {
                this.currentChSubIndex.set(this.chSubscriptionGridData().findIndex(row => row.chSubscriptionRelationPk === e.selectedRowsData[0].chSubscriptionRelationPk));
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            let idx = this.chSubscriptionGridData().findIndex(row => row.chSubscriptionRelationPk === e.data.chSubscriptionRelationPk);
            if (!this.chSubscriptionModified()) {
                this.currentChSubIndex.set(idx);
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let idx = this.chSubscriptionGridData().findIndex(row => row.chSubscriptionRelationPk === e.data.chSubscriptionRelationPk);
            if (this.chSubscriptionModified() && idx != this.currentChSubIndex()) {
                e.cancel = true;
            }
        };
        return gridConfig;
    }

    columnValueChanged(e, fieldName: string) {
        e.editorOptions.onValueChanged = (args) => {
            $log.info('onValueChanged', args);
            this.keepOrigSubscriptionRowBeforeModify(e.row.data);
            e.row.data[fieldName] = args.value ? args.value.toUpperCase() : null;
            this.chSubscriptionModified.set(true);
            this.chSubscriptionModifiedRow.set(e.row.data);
        };
    }

    onChSubscriptionLoginIdKeyDown(e) {
        if (e.event.keyCode == 9 || e.event.keyCode == 13) {
            let loginId = e.event.target.value ? lodash.toLower(e.event.target.value): "";
            this.validateLoginId(loginId);
        }
    }

    allowChSubscriptionFirst(): boolean {
        try {
            const grid = this.chSubscriptionDataGrid();
            const dataGrid = grid?.getGridInstance();
            if (!dataGrid) return false;

            const keys: ChSubscriptionInfoDTO[] = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                const index: number = dataGrid.getRowIndexByKey(keys[0]);
                return index > 0;
            }
            return false;
        } catch {
            return false;
        }
    }

    allowChSubscriptionPrev(): boolean {
        try {
            const grid = this.chSubscriptionDataGrid();
            const dataGrid = grid?.getGridInstance();
            if (!dataGrid) return false;

            const keys: ChSubscriptionInfoDTO[] = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                const index: number = dataGrid.getRowIndexByKey(keys[0]);
                return index > 0;
            }
            return false;
        } catch {
            return false;
        }
    }

    allowChSubscriptionNext(): boolean {
        try {
            const grid = this.chSubscriptionDataGrid();
            const dataGrid = grid?.getGridInstance();
            if (!dataGrid) return false;

            const keys: ChSubscriptionInfoDTO[] = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                const index: number = dataGrid.getRowIndexByKey(keys[0]);
                return index < this.getFilteredChSubscriptionData().length - 1;
            }
            return false;
        } catch {
            return false;
        }
    }

    allowChSubscriptionLast(): boolean {
        try {
            const grid = this.chSubscriptionDataGrid();
            const dataGrid = grid?.getGridInstance();
            if (!dataGrid) return false;

            const keys: ChSubscriptionInfoDTO[] = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                const index: number = dataGrid.getRowIndexByKey(keys[0]);
                return index < this.getFilteredChSubscriptionData().length - 1;
            }
            return false;
        } catch {
            return false;
        }
    }

    canCreateChSubscription(): boolean {
        if (!this.chSubscriptionModified() && this.domain.getPwadmin() && (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
            this.domain.getPwadmin().allowSubscribeAllLogin === 'T')) {
            if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T') {
                for (let row of this.chSubscriptionGridData()) {
                    if (this.userData.loginId === row.loginId) {
                        return false;
                    }
                }
            }
            return true;
        } else {
            return false;
        }
    }

    canDeleteChSubscription(): boolean {
        if (!this.chSubscriptionModified() && this.domain.getPwadmin() && (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
            this.domain.getPwadmin().allowSubscribeAllLogin === 'T')) {
            try {
                const grid = this.chSubscriptionDataGrid();
                const dataGrid = grid?.getGridInstance();
                if (!dataGrid) return false;

                const keys: ChSubscriptionInfoDTO[] = dataGrid.getSelectedRowKeys();
                if (keys.length > 0) {
                    if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T') {
                        const index = dataGrid.getRowIndexByKey(keys[0]);
                        const row: ChSubscriptionInfoDTO = this.getFilteredChSubscriptionData()[index];
                        if (row) {
                            return row.loginId === this.userData.loginId;
                        }
                    } else {
                        return this.domain.getPwadmin().allowSubscribeAllLogin === 'T';
                    }
                }
                return false;
            } catch {
                return false;
            }
        } else {
            return false;
        }
    }

    canSaveChSubscription(): boolean{
        return this.chSubscriptionModified() && this.chSubscriptionModifiedRow() && !lodash.isEmpty(this.chSubscriptionModifiedRow().loginId);
    }

    canCancelChSubscription(): boolean {
        return this.chSubscriptionModified();
    }

    firstChSubscription(): void {
        let dataGrid = this.chSubscriptionDataGrid().getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(0), false);
    }

    prevChSubscription(): void {
        let dataGrid = this.chSubscriptionDataGrid().getGridInstance();
        let keys: ChSubscriptionInfoDTO[] = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) - 1), false);
        }
    }

    nextChSubscription(): void {
        let dataGrid = this.chSubscriptionDataGrid().getGridInstance();
        let keys: ChSubscriptionInfoDTO[] = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) + 1), false);
        }
    }

    lastChSubscription(): void {
        let dataGrid = this.chSubscriptionDataGrid().getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredChSubscriptionData().length - 1), false);
    }

    createChSubscription(): void {
        if (this.canCreateChSubscription()) {
            let dataGrid = this.chSubscriptionDataGrid().getGridInstance();
            let chSubscription: ChSubscriptionInfoDTO = {
                "chsn":                     this.domain.headerInfo.chSubscriptionChsn,
                "subscriptionIdent":        '',
                "loginId":                  '',
                "firstName":                '',
                "lastName":                 '',
                "deptNum":                  '',
                "deptName":                 '',
                "personnelTitle":           '',
                "phone":                    '',
                "phoneExtension":           '',
                "email":                    '',
                "dateModified":             null,
                "whoModified":              '',
                "chSubscriptionRelationPk": 0,
                "businessUnit":             this.userData.businessUnit
            };
            if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T') {
                for (let row of this.chSubscriptionGridData()) {
                    if (row.loginId === this.userData.loginId) {
                        this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_SUBSCRIBED_LOGIN_FOR_NS"), MESSAGE_DIALOG_BOX.OK);
                        return;
                    }
                }
                chSubscription.loginId = this.userData.loginId;
            }
            this.chSubscriptionGridData.set([...this.chSubscriptionGridData(), chSubscription]);
            this.chSubscriptionModified.set(true);
            this.chSubscriptionModifiedRow.set(chSubscription);
            this.chSubscriptionSavedRow.set(null);
            this.currentChSubIndex.set(this.chSubscriptionGridData().length - 1);
            dataGrid.refresh();
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredChSubscriptionData().length - 1), false);
        }
    }

    deleteChSubscription(): void {
        if (this.canDeleteChSubscription()) {
            let dataGrid = this.chSubscriptionDataGrid().getGridInstance();
            let keys: ChSubscriptionInfoDTO[] = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let rowIndex: number = dataGrid.getRowIndexByKey(keys[0]);
                let rows: ChSubscriptionInfoDTO[] = this.getFilteredChSubscriptionData();
                let row: ChSubscriptionInfoDTO = rows[rowIndex];
                let params: ChSubscriptionDeleteRequestDTO = {
                    "chsn":         row.chsn,
                    "loginId":      row.loginId,
                    "businessUnit": row.businessUnit ? row.businessUnit : this.userData.businessUnit
                };
                this.complainthandlingservice.deleteChSubscriptionRelation(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                        return;
                    } else {
                        const arr = [...this.chSubscriptionGridData()];
                        for (let i = 0; i < arr.length; i++) {
                            if (arr[i].loginId == row.loginId) {
                                arr.splice(i, 1);
                                this.chSubscriptionGridData.set(arr);
                                return;
                            }
                        }
                    }
                });
            }
        }
    }

    saveChSubscription(): void {
        if (this.canSaveChSubscription()) {
            if (this.chSubscriptionModifiedRow().chSubscriptionRelationPk === 0) {
                let params: ChSubscriptionSaveRequestDTO = {
                    "relation": {
                        "chSubscriptionRelationPk": 0,
                        "chsn":                     this.chSubscriptionModifiedRow().chsn,
                        "loginid":                  this.chSubscriptionModifiedRow().loginId,
                        "businessUnit":             this.chSubscriptionModifiedRow().businessUnit,
                        "subscriptionIdent":        this.chSubscriptionModifiedRow().subscriptionIdent
                    },
                    "businessUnit": this.userData.businessUnit
                };
                this.complainthandlingservice.saveChSubscriptionRelation(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let chsn: number = this.chSubscriptionModifiedRow().chsn;
                        let loginId: string = this.chSubscriptionModifiedRow().loginId;
                        let businessUnit: string = this.chSubscriptionModifiedRow().businessUnit;
                        this.chSubscriptionModified.set(false);
                        this.chSubscriptionModifiedRow.set(null);
                        this.chSubscriptionSavedRow.set(null);
                        this.getChSubscription(chsn, loginId, businessUnit);
                    }
                });
            } else {
                let params: ChSubscriptionUpdateRequestDTO = {
                    "chSubscriptionRelationPk": this.chSubscriptionModifiedRow().chSubscriptionRelationPk,
                    "chsn":                     this.chSubscriptionModifiedRow().chsn,
                    "loginId":                  this.chSubscriptionModifiedRow().loginId,
                    "subscriptionIdent":        this.chSubscriptionModifiedRow().subscriptionIdent,
                    "businessUnit":             this.userData.businessUnit
                };
                this.complainthandlingservice.updateChSubscriptionRelation(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let chsn: number = this.chSubscriptionModifiedRow().chsn;
                        let loginId: string = this.chSubscriptionModifiedRow().loginId;
                        let businessUnit: string = this.chSubscriptionModifiedRow().businessUnit;
                        this.chSubscriptionModified.set(false);
                        this.chSubscriptionModifiedRow.set(null);
                        this.chSubscriptionSavedRow.set(null);
                        this.getChSubscription(chsn, loginId, businessUnit);
                    }
                });
            }
        } else if (this.chSubscriptionModified() && !this.chSubscriptionModifiedRow().loginId) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_LOGIN_ID"), MESSAGE_DIALOG_BOX.OK).then(() => {
                let rows: ChSubscriptionInfoDTO[] = this.getFilteredChSubscriptionData();
                for (let i = 0; i < rows.length; i++) {
                    if (rows[i].chSubscriptionRelationPk === this.chSubscriptionModifiedRow().chSubscriptionRelationPk) {
                        this.chSubscriptionDataGrid().getGridInstance().editCell(i, 'loginId');
                        break;
                    }
                }
            });
        }
    }

    cancelChSubscriptionChanges(): void {
        if (this.canCancelChSubscription()) {
            if (this.chSubscriptionModifiedRow().chSubscriptionRelationPk === 0) {
                const arr = [...this.chSubscriptionGridData()];
                arr.splice(arr.length - 1, 1);
                this.chSubscriptionGridData.set(arr);
            } else if (!lodash.isEmpty(this.chSubscriptionSavedRow())) {
                const arr = [...this.chSubscriptionGridData()];
                for (let i = 0; i < arr.length; i++) {
                    if (arr[i].chSubscriptionRelationPk === this.chSubscriptionSavedRow().chSubscriptionRelationPk) {
                        arr[i] = this.chSubscriptionSavedRow();
                    }
                }
                this.chSubscriptionGridData.set(arr);
            }
            this.chSubscriptionModified.set(false);
            this.chSubscriptionModifiedRow.set(null);
            this.chSubscriptionSavedRow.set(null);
        }
    }

    getChSubscription(chsn: number, loginId: string, businessUnit: string): void {
        let params: ChSubscriptionListRequestDTO = {
            "chsn":         chsn,
            "loginId":      loginId,
            "businessUnit": businessUnit
        };
        this.complainthandlingservice.getChSubscriptionList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                if (lodash.size(data.subscriptions) > 0) {
                    const arr = [...this.chSubscriptionGridData()];
                    for (let i = 0; i < arr.length; i++) {
                        if (arr[i].chsn === data.subscriptions[0].chsn &&
                            arr[i].loginId === data.subscriptions[0].loginId &&
                            arr[i].businessUnit === data.subscriptions[0].businessUnit) {
                            arr[i] = data.subscriptions[0];
                            this.chSubscriptionGridData.set(arr);
                            break;
                        }
                    }
                }
            }
        });
    }

    // showModifyKeyData() {
    //     if (this.keyDataChsn) {
    //         if (!this.keyDataGridConfig) {
    //             this.keyDataGridConfig = this.getKeyDataGridConfig();
    //         }
    //         this.keyDataGridData = [];
    //         this.keyDataModified = false;
    //         this.keyDataModifiedRow = null;
    //         this.keyDataSavedRow = null;
    //         let params = {
    //             "chsn":         this.keyDataChsn,
    //             "businessUnit": this.userData.businessUnit
    //         };
    //         this.complainthandlingservice.getChKeyData(params).then(data => {
    //             if (data.message) {
    //                 this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
    //                 angular.element('#warningMessCh').modal('show');
    //             } else {
    //                 for (let i = 0; i < data.keyData.length; i++) {
    //                     data.keyData[i].index = i;
    //                 }
    //                 this.keyDataOriginalData = angular.copy(data.keyData);
    //                 this.keyDataCurrentData = angular.copy(data.keyData);
    //                 this.keyDataGridData = data.keyData;
    //                 angular.element('#modifyKeyDataModal').modal('show');
    //             }
    //         });
    //     }
    // }

    modifyKeyDataClickOk() {
    //     this.saveKeyData();
    //     for (let row of this.keyDataCurrentData) {
    //         if (row.fromHost) {
    //             this.warningMessage = this.lang().FROM_HOST_WARNING;
    //             this.yesAction = () => {
    //                 angular.element('#warningMessYesNoCh').modal('hide');
    //                 this.warningMessage = this.lang().PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS;
    //                 this.okAction = () => {
    //                     angular.element('#warningMessCh').modal('hide');
    //                     this.saveKeyDataToDb();
    //                 };
    //                 angular.element('#warningMessCh').modal('show');
    //             };
    //             angular.element('#warningMessYesNoCh').modal('show');
    //             return;
    //         }
    //     }
    //     this.warningMessage = this.lang().PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS;
    //     this.okAction = () => {
    //         angular.element('#warningMessCh').modal('hide');
    //         this.saveKeyDataToDb();
    //     };
    //     angular.element('#warningMessCh').modal('show');
    }

    modifyKeyDataClickCancel() {
        // angular.element('#modifyKeyDataModal').modal('hide');
    }

    getFilteredKeyDataGridData(): any[] {
        let dataGrid = this.chKeyDataGrid().getGridInstance();
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = Query(this.keyDataGridData());
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getKeyDataGridConfig(): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig(this.keyDataGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.complainthandlingservice.getKeyDataGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.onRowUpdating = (e) => {
            if (!this.keyDataModified() && !this.keyDataSavedRow()) {
                this.keyDataSavedRow.set(e.oldData);
            }
        };
        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.keyDataModified.set(true);
                this.keyDataModifiedRow.set(data);
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if (this.keyDataModified() && e.row.data.index != this.keyDataModifiedRow().index) {
                    e.editorOptions.disabled = true;
                } else {
                    e.editorOptions.disabled = false;
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        return gridConfig;
    }

    allowKeyDataFirst(): boolean {
        try {
            const grid = this.chKeyDataGrid();
            const dataGrid = grid?.getGridInstance();
            if (!dataGrid) return false;

            const keys: any[] = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                const index: number = dataGrid.getRowIndexByKey(keys[0]);
                return index > 0;
            } else {
                return this.getFilteredKeyDataGridData().length > 0;
            }
        } catch {
            return false;
        }
    }

    allowKeyDataPrev(): boolean {
        try {
            const grid = this.chKeyDataGrid();
            const dataGrid = grid?.getGridInstance();
            if (!dataGrid) return false;

            const keys: any[] = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                const index: number = dataGrid.getRowIndexByKey(keys[0]);
                return index > 0;
            }
            return false;
        } catch {
            return false;
        }
    }

    allowKeyDataNext(): boolean {
        try {
            const grid = this.chKeyDataGrid();
            const dataGrid = grid?.getGridInstance();
            if (!dataGrid) return false;

            const keys: any[] = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                const index: number = dataGrid.getRowIndexByKey(keys[0]);
                return index < this.getFilteredKeyDataGridData().length - 1;
            }
            return false;
        } catch {
            return false;
        }
    }

    allowKeyDataLast(): boolean {
        try {
            const grid = this.chKeyDataGrid();
            const dataGrid = grid?.getGridInstance();
            if (!dataGrid) return false;

            const keys: any[] = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                const index: number = dataGrid.getRowIndexByKey(keys[0]);
                return index < this.getFilteredKeyDataGridData().length - 1;
            } else {
                return this.getFilteredKeyDataGridData().length > 0;
            }
        } catch {
            return false;
        }
    }

    canSaveKeyData(): boolean {
        return this.keyDataModified();
    }

    canCancelKeyData(): boolean {
        return this.keyDataModified();
    }

    firstKeyData(): void {
        let dataGrid = this.chKeyDataGrid().getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(0), false);
    }

    prevKeyData(): void {
        let dataGrid = this.chKeyDataGrid().getGridInstance();
        let keys: any[] = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) - 1), false);
        }
    }

    nextKeyData(): void {
        let dataGrid = this.chKeyDataGrid().getGridInstance();
        let keys: any[] = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) + 1), false);
        }
    }

    lastKeyData(): void {
        let dataGrid = this.chKeyDataGrid().getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredKeyDataGridData().length - 1), false);
    }

    saveKeyData(): void {
        if (this.canSaveKeyData()) {
            const arr = [...this.keyDataCurrentData()];
            for (let i = 0; i < arr.length; i++) {
                if (arr[i].index === this.keyDataModifiedRow().index) {
                    arr[i] = lodash.cloneDeep(this.keyDataModifiedRow());
                }
            }
            this.keyDataCurrentData.set(arr);
            this.keyDataModified.set(false);
            this.keyDataModifiedRow.set(null);
            this.keyDataSavedRow.set(null);
        }
    }

    cancelKeyDataChanges(): void {
        if (this.canCancelKeyData()) {
            if (this.keyDataModifiedRow().chSubscriptionRelationPk === 0) {
                const arr = [...this.keyDataGridData()];
                arr.splice(arr.length - 1, 1);
                this.keyDataGridData.set(arr);
            } else if (this.keyDataSavedRow()) {
                const arr = [...this.keyDataGridData()];
                for (let i = 0; i < arr.length; i++) {
                    if (arr[i].index === this.keyDataSavedRow().index) {
                        arr[i] = this.keyDataSavedRow();
                    }
                }
                this.keyDataGridData.set(arr);
            }
            this.keyDataModified.set(false);
            this.keyDataModifiedRow.set(null);
            this.keyDataSavedRow.set(null);
        }
    }

    // saveKeyDataToDb(): void {
    //     let params = {
    //         "updates":      [],
    //         "businessUnit": this.userData.businessUnit
    //     };
    //     for (let row1 of this.keyDataOriginalData) {
    //         for (let row2 of this.keyDataCurrentData) {
    //             if (row1.index === row2.index) {
    //                 let different = false;
    //                 for (let name of Object.getOwnPropertyNames(row1)) {
    //                     if (row1[name] !== row2[name]) {
    //                         different = true;
    //                         break;
    //                     }
    //                 }
    //                 if (different) {
    //                     let saveRow = {
    //                         "chsn":         row2.chsn,
    //                         "oldSerialNum": row1.serialNum,
    //                         "newSerialNum": row2.serialNum,this.domain.headerInfo.chWhoResp
    //                         "dateCode":     row2.dateCode,
    //                         "heatCode":     row2.heatCode,
    //                         "lotCode":      row2.lotCode,
    //                         "traceCode":    row2.traceCode
    //                     };
    //                     params.updates.push(saveRow);
    //                 }
    //                 break;
    //             }
    //         }
    //     }
    //     console.log(`STUFF: ${JSON.stringify(params)}`);
    //     this.complainthandlingservice.updateChKeyData(params).then(data => {
    //         if (data.message) {
    //             this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
    //             angular.element('#warningMessCh').modal('show');
    //         } else {
    //             this.scope.$broadcast('CH_MODIFY_KEY_DATA_UPDATED');
    //             angular.element('#modifyKeyDataModal').modal('hide');
    //         }
    //     });
    // }

    drilldownAssignedTo(): void {
        $log.info("drilldownAssignedTo: ", this.domain.headerInfo.chWhoResp);
        if (this.domain.headerInfo.chWhoResp) {
            this.showInfoDrillDown(this.lang().ASSIGNED_TO, {
                drilldownType: INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.domain.headerInfo.chWhoResp,
                businessUnit: this.userData.businessUnit
            });
        }
    }

    drilldownRevisedBy(): void {
        if (this.domain.isFromChUIConfig) {
            return;
        }
        this.showInfoDrillDown(this.getVariMessage("REVISED_BY"), {
            drilldownType: INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: this.domain.headerInfo.whoModified,
            businessUnit: this.userData.businessUnit
        });
    }

    openLoginIdFindForm(rowIndex: number): void {
        if (!this.chSubscriptionModified() || this.getFilteredChSubscriptionData()[rowIndex].chSubscriptionRelationPk == this.chSubscriptionModifiedRow().chSubscriptionRelationPk) {
            this.loginIdRowIndex.set(rowIndex);
            this.domain.loginIdFindFormComponet.loadComponent().then(loginIdFindForm => {
                loginIdFindForm.showFindForm();
            });
        }
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent): void {
        if (rows.length > 0) {
            const subscriptionDataGrid = this.chSubscriptionDataGrid().getGridInstance();
            subscriptionDataGrid.byKey(subscriptionDataGrid.getKeyByRowIndex(this.loginIdRowIndex())).then(data => {
                const subscriptions = [...this.chSubscriptionGridData()];
                const selectedLoginId = rows[0];

                for (let i = 0; i < subscriptions.length; i++) {
                    if (subscriptions[i].chSubscriptionRelationPk === data.chSubscriptionRelationPk) {
                        const subscriptionRow = subscriptions[i];
                        this.keepOrigSubscriptionRowBeforeModify(subscriptionRow);

                        if (!this.chSubscriptionModifiedRow()) {
                            this.chSubscriptionModified.set(true);
                        }

                        subscriptionRow.loginId = selectedLoginId.loginId;
                        subscriptionRow.email = selectedLoginId.email;
                        subscriptionRow.phone = selectedLoginId.phone;
                        subscriptionRow.phoneExtension = selectedLoginId.phoneExtension;
                        subscriptionRow.deptNum = selectedLoginId.deptNum;
                        subscriptionRow.lastName = selectedLoginId.lastName;
                        subscriptionRow.firstName = selectedLoginId.firstName;
                        subscriptionRow.personnelTitle = selectedLoginId.personnelTitle;
                        subscriptionRow.deptName = selectedLoginId.departmentName;

                        this.chSubscriptionModifiedRow.set(subscriptionRow);
                        this.chSubscriptionGridData.set(subscriptions);
                        break;
                    }
                }
            });
        }
    }

    caCreateClick(): void {
        if (this.chRecord && this.chRecord.chsn) {
            this.lockChRecord(this.chRecord.chsn).then(data => {
                if (!this.domain.lockedByOther()) {
                    this.domain.dispatchEvent("CREATE_LINKED_CA");
                }
            });
        }
    }

    ncCreateClick(): void {
        if (this.chRecord && this.chRecord.chsn) {
            this.lockChRecord(this.chRecord.chsn).then(data => {
                if (!this.domain.lockedByOther()) {
                    this.domain.dispatchEvent("CREATE_LINKED_NC");
                }
            });
        }
    }

    cancelCreationUnlock(): void {
        this.unlockCh(this.domain.lockedChsn(), false);
    }

    canClickDone(): boolean {
        if (this.domain.stateToReturn) {
            return true;
        } else {
            return false;
        }
    }

    onDoneClick(): void {
        if (this.domain.stateToReturn) {
            let params = {};
            let stateToGo: string = this.domain.stateToReturn;
            this.navigate([stateToGo], params );
            this.domain.stateToReturn = null;
        }
    }

    setEditorConfigReverseComm(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = false;
        editorConfig.disabled = false;

        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };

        setHtmlConfigToComponent(this.documentReversalCommentEditor(), editorConfig);
    }

    validateLoginId(loginId: string): void {
        if (lodash.isEmpty(loginId)) {
            return;
        }
        this.getLoginIdList().then(() => {
            let loginIdDetail: FindFormLoginIdDTO = this.loginIdList.find(item => item.loginId == loginId);
            this.keepOrigSubscriptionRowBeforeModify(this.chSubscriptionGridData()[this.currentChSubIndex()]);
            if (!this.chSubscriptionModifiedRow()) {
                this.chSubscriptionModified.set(true);
                this.chSubscriptionModifiedRow.set(this.chSubscriptionGridData()[this.currentChSubIndex()]);
            }
            const modifiedSubscription = this.chSubscriptionModifiedRow();
            if (!loginIdDetail) {
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_LOGINID"), MESSAGE_DIALOG_BOX.OK);
                modifiedSubscription.loginId = '';
            } else {
                modifiedSubscription.loginId = loginIdDetail.loginId;
                modifiedSubscription.email = loginIdDetail.email;
                modifiedSubscription.phone = loginIdDetail.phone;
                modifiedSubscription.phoneExtension = loginIdDetail.phoneExtension;
                modifiedSubscription.deptNum = loginIdDetail.deptNum;
                modifiedSubscription.lastName = loginIdDetail.lastName;
                modifiedSubscription.firstName = loginIdDetail.firstName;
                modifiedSubscription.personnelTitle = loginIdDetail.personnelTitle;
                modifiedSubscription.deptName = loginIdDetail.departmentName;
            }
            this.chSubscriptionModifiedRow.set(modifiedSubscription);
        });
    }

    getLoginIdList(): Promise<void> {
        if (this.loginIdList && this.loginIdList.length > 0) {
            return Promise.resolve();
        }
        let params: FindFormLoginIdRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.complainthandlingservice.getLoginIdList(params)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.loginIdList = lodash.cloneDeep(data.loginIdList);
            }
        });
    }

    getSubscriptionIdentifiers(): Promise<void> {
        this.subscriptionIdentifiers = [];
        let params: SubscriptionIdentifierListRequestDTO = {
            "subscriptionIdent": null,
            "subscriptionDesc":  null,
            "rStatus":           'A',
            "businessUnit":      this.userData.businessUnit,
            "includeChild":      false
        };
        return firstValueFrom(this.complainthandlingservice.getSubscriptionIdentifierList(params)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.subscriptionIdentifiers = [];
                for (let subscriptionIdentifier of data.subscriptionIdentifierList) {
                    this.subscriptionIdentifiers.push(subscriptionIdentifier);
                }
            }
        });
    }

    loadChSubscriptionList(): void {
        let params: ChSubscriptionListRequestDTO = {
            "chsn":         this.domain.headerInfo.chSubscriptionChsn,
            "businessUnit": this.userData.businessUnit
        };
        this.complainthandlingservice.getChSubscriptionList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.chSubscriptionGridData.set(data.subscriptions);
                showModal("#chSubscriptionModal");
            }
            this.chSubscriptionDataGrid().getGridInstance().refresh();
        });
    }

    keepOrigSubscriptionRowBeforeModify(row: ChSubscriptionInfoDTO): void {
        if (!this.chSubscriptionModified() && lodash.isEmpty(this.chSubscriptionSavedRow())) {
            this.chSubscriptionSavedRow.set(lodash.cloneDeep(row));
        }
    }

    disableChTypeModalOk(): boolean {
        const grid = this.chTypeDataGrid();
        if(!grid) {
            return true;
        }
        try {
            const dataGrid = grid.getGridInstance();
            if (!dataGrid) {
                return true;
            }
            const selectedRows: ChType[] = dataGrid.getSelectedRowsData();
            return !selectedRows || selectedRows.length == 0;
        } catch {
            // Grid not fully initialized yet
            return true;
        }
    }

    isAllowedToEditSubscriptionIdent(e): boolean {
        let loginId: string = lodash.get(e, 'row.data.loginId');
        return this.domain.getPwadmin().allowSubscribeAllLogin == 'T' ||
            (this.domain.getPwadmin().allowSubscribeOwnLogin == 'T' && loginId == this.userData.loginId);
    }

    showAuditTrail() {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("CH", this.domain.chData.chRecord.chsn, this.domain.chData.chRecord.businessUnit);
            })

    }

}
