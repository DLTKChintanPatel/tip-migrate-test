import angular from "angular";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import Query from "devextreme/data/query"
import { DxHtmlEditorComponent } from "devextreme-angular";
import { ValueChangedEvent } from "devextreme/ui/filter_builder";
import lodash from "lodash";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import DataService from "../../common/dataservice/dataService";
import { ChType } from "../../common/dataservice/domain/ChType.model";
import { GSubscriptionIdent } from "../../common/dataservice/domain/gSubscriptionIdent.model";
import { ChProcessReportRequestDTO } from "../../common/dataservice/dto/chProcessReportRequestDTO.model";
import { ChSubscriptionInfoDTO } from "../../common/dataservice/dto/chSubscriptionInfoDTO.model";
import { NotificationService } from "../../common/notification/notification.svc";
import { StateInfoService } from "../../common/stateInfoService/stateInfoService.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from "../common/enums-angular";
import { openLinkedNcCreationPrompt } from "../common/linkedNcCreationPrompt/linkedNcCreationPrompt.controller";
import { runClockOn } from "../common/sfeClock/sfeClock.controller";
import { getGridInstance, gridDoubleClick } from "../grid/grid.controller";
import MessageDialogBoxService from "../messageDialogBox/messageDialogBox.service";
import { showFirstPane, hideFirstPane } from "../splitter/splitter";
import { GridComponent } from "../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../tipBasicComponents/grid/grid.types";
import { GridHelper } from "../tipBasicComponents/grid/gridHelper.util";
import { ComplaintHandlingDomain } from "./complaintHandling.domain";
import { ComplaintHandlingService } from "./complaintHandling.service";
import { ComplaintHandlingCommonController, ExtendedChRecordType } from "./complaintHandlingCommon.controller";
import $log from 'hlog';
import { ChListDTO } from "../../common/dataservice/dto/chListDTO.model";
import { ChTypeReportListsResponseDTO } from "../../common/dataservice/dto/chTypeReportListsResponseDTO.model";
import { SupplierRestrictionObj, TipPair } from "../../types/tipBasicTypes";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { TipDownloadFileComponent } from "../tipBasicComponents/tip-download-file/tip-download-file.component";
import { TipAttachmentBarComponent } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { ChReverseRequestDTO } from "../../common/dataservice/dto/chReverseRequestDTO.model";
import { ChRecordGetRequestDTO } from "../../common/dataservice/dto/chRecordGetRequestDTO.model";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { ReassigneeFindFormComponent } from "../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { ReassignChRequestDTO } from "../../common/dataservice/dto/reassignChRequestDTO.model";
import { firstValueFrom } from "../../utils/observableUtils";
import { ChSubscriptionDeleteRequestDTO } from "../../common/dataservice/dto/chSubscriptionDeleteRequestDTO.model";
import { ChSubscriptionSaveRequestDTO } from "../../common/dataservice/dto/chSubscriptionSaveRequestDTO.model";
import { ChSubscriptionUpdateRequestDTO } from "../../common/dataservice/dto/chSubscriptionUpdateRequestDTO.model";
import { ChSubscriptionListRequestDTO } from "../../common/dataservice/dto/chSubscriptionListRequestDTO.model";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { LoginIdFindFormComponent } from "../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { FindFormLoginIdDTO } from "../../common/dataservice/dto/findFormLoginIdDTO.model";
import { ChProductComplaintListDTO } from "../../common/dataservice/dto/chProductComplaintListDTO.model";
import { ChEvaluationDTO } from "../../common/dataservice/dto/chEvaluationDTO.model";
import { BusinessUnitOnlyRequestDTO } from "../../common/dataservice/dto/businessUnitOnlyRequestDTO.model";
import { ChProductComplaintDTO } from "../../common/dataservice/dto/chProductComplaintDTO.model";
import { LinkedCaCreationParams, TipLinkedCaCreationPromptComponent } from "../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.component";
import { Nonconform } from "../../common/dataservice/domain/nonconform.model";
import { ChSerialEvaluationListResponseDTO } from "../../common/dataservice/dto/chSerialEvaluationListResponseDTO.model";
import { ChEvaluationListDTO } from "../../common/dataservice/dto/chEvaluationListDTO.model";
import { ChSerialProductDTO } from "../../common/dataservice/dto/chSerialProductDTO.model";
import { ChSerialEvaluation } from "../../common/dataservice/domain/chSerialEvaluation.model";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "../../utils/dxUtils/dxHtmlUtils";
import { FindFormLoginIdRequestDTO } from "../../common/dataservice/dto/findFormLoginIdRequestDTO.model";
import { SubscriptionIdentifierListRequestDTO } from "../../common/dataservice/dto/subscriptionIdentifierListRequestDTO.model";
import { ChTypeDomain } from "./chAdministration/chModuleSetup/chType/chType.domain";

@Component({
    selector: 'complainthandling',
    templateUrl: './complaintHandling.html'
})
export class ComplaintHandlingComponent extends ComplaintHandlingCommonController implements OnInit, OnDestroy, AfterViewInit {

    dataService: DataService;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    stateInfoService: StateInfoService;

    chTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    chTypeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    chTypeListGridHelper: GridHelper;
    chTypeListGridConfig: TipGridConfig<ChType>;
    chTypeListGridData: ChType[];

    chSubscriptionGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    chSubscriptionGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    chSubscriptionGridConfig: TipGridConfig<ChSubscriptionInfoDTO>;
    chSubscriptionGridHelper: GridHelper;
    chSubscriptionGridData: ChSubscriptionInfoDTO[];
    chSubscriptionModified: boolean;
    chSubscriptionModifiedRow: ChSubscriptionInfoDTO;
    chSubscriptionSavedRow: ChSubscriptionInfoDTO;
    currentChSubIndex: number;

    keyDataGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    keyDataGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    chKeyDataGridHelper: GridHelper;
    keyDataGridConfig: TipGridConfig<any>;
    keyDataGridData: any[];
    keyDataCurrentData: any[];
    keyDataOriginalData: any[];
    keyDataModified: boolean;
    keyDataModifiedRow: any;
    keyDataSavedRow: any;
    chTypeObject: ChType;
    loginIdList: FindFormLoginIdDTO[];

    documentReversalChStatus: string;
    documentReversalCommentModel: string;
    documentReversalAskComments: boolean;
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: SupplierRestrictionObj,
        showCCLoginFld?: boolean,
        parentType?: any;
    } = {}

    caIdentificationStateRedirectionParams: { 
        casn?: number; 
        caReturnState?: string
    } = {};

    ncIdentificationStateRedirectionParams: { 
        ncsn?: number; 
        stateToReturn?: string
    } = {};

    
    warningMessage: string;
    clockStatePromise: Promise<any>;
    loginIdRowIndex: number;

    subscriptionIdentifiers: GSubscriptionIdent[];
    processParams: ChProcessReportRequestDTO;3
    serialToCreateNc: ChSerialEvaluation[];

    @ViewChild('chTypeGrid') chTypeDataGrid: GridComponent;
    @ViewChild('chSubscriptionGrid') chSubscriptionDataGrid: GridComponent;
    @ViewChild('chKeyDataGrid') chKeyDataGrid: GridComponent;

    @ViewChild('documentReversalCommentsContainer') documentRevarsalCommentsEditor: DxHtmlEditorComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    reassignFindFormComponent = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(element : ReassigneeFindFormComponent) {
        this.reassignFindFormComponent.componentSetter(element);
    };

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownFormInit(element: TipInfoDrilldownComponent) {
        this.domain.infoDrillDownComponent.componentSetter(element);
    }

    loginIdFindFormComponet = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponet.componentSetter(element);
    }

    linkedCaCreationPrompt = new LazyLoadedChildHelper<TipLinkedCaCreationPromptComponent>();
    @ViewChild(TipLinkedCaCreationPromptComponent) set linkedCaCreationInit(element: TipLinkedCaCreationPromptComponent) {
        this.linkedCaCreationPrompt.componentSetter(element);
    }

    @ViewChild("documentReversalCommentsContainer") documentReversalCommentEditor: DxHtmlEditorComponent;





    constructor(public domain: ComplaintHandlingDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, 
        public chTypeDomain: ChTypeDomain, public complainthandlingservice: ComplaintHandlingService) {

        super("complainthandling", domain, tipSharedService, notificationService, complainthandlingservice, chTypeDomain);
        this.angularDataService = tipSharedService.angularDataService;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.stateInfoService = tipSharedService.stateInfoService;
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.domain.startMs) {
            this.domain.startMs = this.angularDataService.getStartMs();
        }

        this.validateUnAuthorizedAccess("CHfrmChProcess502");
        this.initializeGridVariables();

        this.focusId = null;
        this.subscriptionIdentifiers = [];
        this.domain.allAttachmentBarSettings = [];
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.processParams = {};

        super.activate();

        this.domain.isShopFloorCh = this.stateInfoService.getCurrentState().includes("shopfloorexecution");
        // for standalone this should always be true, from external need to set according to their rules
        this.domain.externalCreateFlag = (!this.domain.isShopFloorCh);

        this.domain.isChUpdating = false;
        this.domain.isChCreating = false;
        this.domain.userHasEditAccess = this.getUserHasEditAccess();
        this.domain.userHasViewAccessForChType = this.getUserHasViewAccessForChType();
        this.domain.relatedChTypeAllowsEdit = this.getChTypeAllowEdit();
        this.setViewAccessFlagsForTheTasbs();

        this.subscribeToEventQueueService(this.domain, "CREATE_LINKED_CA", () => {
            this.createCa(this.domain.currentNumber);
        });

        
    }


    ngOnDestroy(): void {
        super.onDestroy();
    }


    ngAfterViewInit(): void {
        this.initializeGridHelpers();
        this.setEditorConfigReverseComm();
    }

    initializeGridHelpers(): void {
        this.chTypeListGridHelper = new GridHelper(this.dataService, this.chTypeListGridContainer, this.chTypeListGenericName, 
            this.chTypeDataGrid.getGridInstance());
        this.chSubscriptionGridHelper = new GridHelper(this.dataService, this.chSubscriptionGridContainer, this.chSubscriptionGridGenericName, 
            this.chSubscriptionDataGrid.getGridInstance());
        this.chKeyDataGridHelper = new GridHelper(this.dataService, this.keyDataGridContainer, this.keyDataGridGenericName, 
            this.chKeyDataGrid.getGridInstance());
    }
 
    setViewAccessFlagsForTheTasbs(): void {
        let menuMap = this.userData.menuAccessMap;
        this.domain.userCanViewProduct = menuMap.CHtsProduct503 && (menuMap.CHtsProduct503.accessType == 'E' || menuMap.CHtsProduct503.accessType == 'V');
        this.domain.userCanViewComplaint = menuMap.CHtsComplaint503 && (menuMap.CHtsComplaint503.accessType == 'E' || menuMap.CHtsComplaint503.accessType == 'V');
        this.domain.userCanViewEvaluation = menuMap.CHtsEvaluation503 && (menuMap.CHtsEvaluation503.accessType == 'E' || menuMap.CHtsEvaluation503.accessType == 'V');
        this.domain.userCanViewCCA = menuMap.CHtsCause503 && (menuMap.CHtsCause503.accessType == 'E' || menuMap.CHtsCause503.accessType == 'V');
        this.domain.userCanViewApprovals = menuMap.CHtsApprovals503 && (menuMap.CHtsApprovals503.accessType == 'E' || menuMap.CHtsApprovals503.accessType == 'V');
        this.domain.userCanViewClosure = menuMap.CHtsClosure503 && (menuMap.CHtsClosure503.accessType == 'E' || menuMap.CHtsClosure503.accessType == 'V');
    }

    initializeGridVariables(): void {
        this.initializeChTypeGridVariables();
        this.initializeChSubscriptionGridVariables();
        this.initializeChKeyDataGridVariables();
    }


    initializeChTypeGridVariables(): void {
        this.chTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_LIST_GRID_CONTAINER;
        this.chTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_LIST_GRID_GENERIC_NAME;
        this.chTypeListGridData = [];
    }

    initializeChSubscriptionGridVariables(): void {
        this.chSubscriptionGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_SUBSCRIPTION_GRID_CONTAINER;
        this.chSubscriptionGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_SUBSCRIPTION_GRID_GENERIC_NAME;
        this.chSubscriptionGridData = [];
        this.chSubscriptionGridConfig = null;
        this.chSubscriptionModified = false;
        this.chSubscriptionModifiedRow = null;
        this.chSubscriptionSavedRow = null;
    }

    initializeChKeyDataGridVariables(): void {
        this.keyDataGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_KEY_DATA_GRID_CONTAINER;
        this.keyDataGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_KEY_DATA_GRID_GENERIC_NAMES;
        this.keyDataGridConfig = null;
        this.keyDataGridData = [];
        this.keyDataCurrentData = [];
        this.keyDataOriginalData = [];
        this.keyDataModified = false;
        this.keyDataModifiedRow = null;
        this.keyDataSavedRow = null;
    }
 
    onChSubscriptionLoginIdValueChanged(e: ValueChangedEvent, options) {
        options.setValue(e.value);
        options.data.isEdited = "T";
        let loginId = e.value ? lodash.toLower(e.value) : "";
        this.validateLoginId(loginId);
    }

    getUserHasEditAccess(): boolean {
        return (!this.objectIsEmpty(this.userData.menuAccessMap.CHfrmChProcess502) && this.userData.menuAccessMap.CHfrmChProcess502.accessType == 'E');
    }

    // getCh(row) {
    //     if (row) {
    //         if (!row.isChViewOnly) {
    //             row.isChViewOnly = (!this.domain.userHasEditAccess || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, row.chWhoResp, this.enums.MODULE_NAME.CH)) ? true : false
    //                                     || !this.domain.relatedChTypeAllowsEdit;
    //             // ((this.userData.menuAccessMap.CHfrmChProcess502 && this.userData.menuAccessMap.CHfrmChProcess502.accessType == 'V') || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, row.chWhoResp, this.enums.MODULE_NAME.NC))? true : false;
    //         }
    //         let request = {
    //             "loginId":        this.userData.loginId,
    //             "businessUnit":   this.userData.businessUnit,
    //             "chsn":           row.chsn,
    //             "chnumber":       row.chNumber,
    //             "securityGroups": this.userData.securityGroups,
    //             "isChViewOnly":   row.isChViewOnly
    //         };
    //         return this.dataService.getChRecord(request);
    //     }
    // }

    // getCHLineIndex(lines, currentLetter) {
    //     if (lines && lines.length > 0) {
    //         for (let i = 0; i < lines.length; i++) {
    //             if (lines[i].chLetter === currentLetter) {
    //                 return i;
    //             }
    //         }
    //     }
    //     return -1; //Line doesn't exist
    // }



    

    changeReportOption(): void {
        if (this.processParams.reportOption == 'listOfAllCh') {
            this.processParams.printAttach = false;
        }
    }

    typeGetProcessKey(type: string): string {
        let key: string = this.domain.typeMap.get(type);
        if (!key) {
            key = "ALL";
        }
        return key;
    }

    checkProcessSelected(): string[] {
        let tkey = null;
        let invalid = [];
        if ( this.domain.selectedRows && this.domain.selectedRows.length ) {
            this.domain.rowCount = this.domain.selectedRows.length;
            for (let i = 0; i < this.domain.rowCount; i++) {
                let rowKey = this.typeGetProcessKey(this.domain.selectedRows[i].chType);
                if (!tkey) {
                    tkey = rowKey;
                }
                if (tkey != rowKey) {
                    invalid.push(this.domain.selectedRows[i].chType);
                }
            }
        } else {
            this.domain.rowCount = 0;
        }
        return invalid;
    }

    processReport(): void {
        this.processParams = {};
        if ( !this.domain.keyMap || this.domain.keyMap.size == 0 ) {
            let params: BusinessUnitOnlyRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.complainthandlingservice.getChTypeReportLists(params).subscribe( result => {
                $log.info("getChTypeReportLists result: ", result);
                let data: ChTypeReportListsResponseDTO = result;
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    $log.info("data: ", data);
                    let keylist: TipPair<string,string[]>[] = data.keylist;
                    this.domain.keyMap = new Map();
                    for (let i = 0; i < keylist.length; i++) {
                        this.domain.keyMap.set(keylist[i].left, keylist[i].right);
                    }
                    this.domain.keyMap.set("ALL", data.alllist);

                    let typelist: TipPair<string,string>[] = data.typelist;
                    this.domain.typeMap = new Map();
                    for (let i = 0; i < typelist.length; i++) {
                        this.domain.typeMap.set(typelist[i].left, typelist[i].right);
                    }

                    this.prepProcessDialog();
                }
            });
        } else {
            this.prepProcessDialog();
        }
    }

    prepProcessDialog(): void {
        // check selected
        let invalid: string[] = this.checkProcessSelected();
        if ( invalid.length ) {
            let message = this.getVariMessage("CH_TYPE_LIMITS_WHICH_CH_REPORT_TYPES");
            message = message.replace("%1%", invalid.join(", "));
            this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
        } else {
            this.setProcessParamsWithDefaults();
            if ( this.domain.selectedRows && this.domain.selectedRows.length ) {
                this.domain.typeReportList = this.domain.keyMap.get(this.typeGetProcessKey(this.domain.selectedRows[0].chType));
            } else {
                this.domain.typeReportList = this.domain.keyMap.get("ALL");
            }
            showModal("#processReport");
        }
    }

    setProcessParamsWithDefaults(): void {
        if (this.domain.rowCount < 1) {
            this.processParams.reportOption = "listOfAllCh";
        } else if (this.domain.rowCount == 1) {
            this.processParams.reportOption = "selectedCh";
        } else if (this.domain.rowCount > 1) {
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

    printProcessReport(): void {
        //validate
        let failSet: Set<string> = new Set();
        this.processParams.chList = [];
        switch (this.processParams.reportOption) {
            case "selectedCh":
                {
                    let rec: ChListDTO = this.domain.selectedListRow;
                    this.processParams.chList.push(rec.chsn);
                }
                this.getProcessReport();
                break;
            case "allSelected":
                for (let i = 0; i < this.domain.selectedRows.length; i++) {
                    let rec: ChListDTO = this.domain.selectedRows[i];
                    let idx: number = this.processParams.chList.findIndex( item => {
                        return item == rec.chsn;
                    });
                    if (idx < 0) {
                        this.processParams.chList.push(rec.chsn);
                    }
                }
                this.getProcessReport();
                break;
            case "allInQuery":
                for (let i = 0; i < this.domain.chResults.length; i++) {
                    let rec: ChListDTO = this.domain.chResults[i];
                    let idx: number = this.processParams.chList.findIndex( item => {
                        return item == rec.chsn;
                    });
                    if (idx < 0) {
                        this.processParams.chList.push(rec.chsn);
                        let key: string = this.typeGetProcessKey(rec.chType);
                        let list: string[] = this.domain.keyMap.get(key);
                        if (list.indexOf(this.processParams.reportType) < 0) {
                            failSet.add(rec.chType);
                        }
                    }
                }
                if (failSet.size) {
                    let seta: Array<string> = Array.from(failSet);
                    let warningMessage = this.getVariMessage("CH_TYPE_LIMITS_WHICH_CH_REPORT_TYPES");
                    warningMessage = warningMessage.replace("%1%", seta.join(", "));
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.getProcessReport();
                }
                break;
            default:
                for (let i = 0; i < this.domain.chResults.length; i++) {
                    let rec: ChListDTO = this.domain.chResults[i];
                    this.processParams.chList.push(rec.chsn);
                }
                this.getProcessReport();
                break;
        }
        hideModal("#processReport");
    }

    getProcessReport() {
        this.processParams.businessUnit = this.userData.businessUnit;
        this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'ch/getProcessReport', fields: this.processParams});
    }

    // downloadReport() {
    //     if (this.validateRequestData()) {
    //         this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'ch/getReport', fields: this.prepParamsForReport()});
    //     }
    // }

    // validateRequestData(): boolean {
    //     let isValid = true;
    //     //Todo
    //     if (!this.domain.headerInfo.chsn || !this.userData.businessUnit) {
    //         $log.info("Select ComplaintHandling before continue.");
    //         isValid = false;
    //         // this.warningMessage = "Select ComplaintHandling before continuing.";
    //         // angular.element('#warningMess').modal('show');
    //     }
    //     return isValid;
    // }

    // constructDownloadForm() {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'ch/getReport';
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm(form);

    //     document.body.appendChild(form);

    //     return form;
    // }

    // addFieldsToDownloadForm(form) {
    //     let params = this.prepParamsForReport();

    //     Object.keys(params).forEach(function (key) {
    //         var value = params[key];

    //         var hiddenField = document.createElement("input");
    //         hiddenField.setAttribute("type", "hidden");
    //         hiddenField.setAttribute("name", key);
    //         hiddenField.setAttribute("value", value);

    //         form.appendChild(hiddenField);
    //     });
    // }

    // prepParamsForReport() {
    //     let params = {};
    //     params.chsn = this.domain.headerInfo.chsn;
    //     params.businessUnit = this.userData.businessUnit;
    //     return params;
    // }

    isEditingRecord(): boolean {
        return (this.domain.currentGridResults && (this.domain.isChUpdating || this.domain.isChCreating));
    }
    allowPrev(): boolean {
        return (this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentChRecordIndex > 0) ? true : false;
    }

    allowNext(): boolean {
        return (this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentChRecordIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    allowReverse(): boolean {
        let row: ChListDTO = this.domain.getSelectedListRow();
        if (!row) {
            return false;
        }
        if (row.chStatus === 'NEW' || row.chStatus === 'VD') {
            return false;
        }
        if (this.domain.lockedByOther) {
            return false;
        }
        if ((this.domain.getPwadmin().alwRvrsRvsCls !== 'T' || (this.domain.chData && this.domain.chData.chTypeObject && this.domain.chData.chTypeObject.alwRvrsFromCls !== 'T')) && row.chStatus === 'CLS') {
            return false;
        }

        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.chStatus === 'WE' &&
            !(this.checkCurrentPage('evaluation') || this.checkCurrentPage('causecorrectiveaction') || this.checkCurrentPage('approvals') ||
                this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        $log.info('getChData: ',  this.domain.getChData());
        $log.info('CHTypeObject: ',  this.domain.getChData().chTypeObject);
        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.chStatus === 'WCA' &&
            !(this.checkCurrentPage('causecorrectiveaction') ||
                (this.checkCurrentPage('evaluation') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWe != 'T') ||
                this.checkCurrentPage('approvals') ||
                this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.chStatus === 'WA' &&
            !(this.checkCurrentPage('approvals') ||
                (this.checkCurrentPage('evaluation') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWe != 'T') ||
                (this.checkCurrentPage('causecorrectiveaction') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWca != 'T') ||
                    this.checkCurrentPage('approvals') ||
                    this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }

        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.chStatus === 'WCL' &&
            !(this.checkCurrentPage('closure') ||
                (this.checkCurrentPage('evaluation') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWe != 'T') ||
                (this.checkCurrentPage('causecorrectiveaction') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWca != 'T') ||
                (this.checkCurrentPage('approvals') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWa != 'T') ||
                this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwadmin().alwRvrsRvsCls === 'T' && row.chStatus === 'CLS' &&
            !(this.checkCurrentPage('list') ||
                (this.checkCurrentPage('evaluation') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWe == 'F') ||
                (this.checkCurrentPage('causecorrectiveaction') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWca == 'F') ||
                (this.checkCurrentPage('approvals') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWa == 'F') ||
                this.checkCurrentPage('actionhistory')) &&
            this.domain.getChData() && this.domain.getChData().chTypeObject && this.domain.getChData().chTypeObject.alwRvrsFromCls === 'T') {
            return true;
        }
        return false;
    }

    allowSubscription(): boolean {
        return  this.domain.userHasEditAccess && this.domain.headerInfo.chSubscriptionChsn && this.domain.getPwadmin() && (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' || this.domain.getPwadmin().allowSubscribeAllLogin === 'T')
                    && this.domain.relatedChTypeAllowsEdit;
    }

    allowNcCreate(): boolean {
        let result: boolean = false;
        if (this.domain.ncPwadmin &&
                this.domain.ncPwadmin.allowDocumentCreation == 'T' &&
                this.domain.chData && this.domain.chData.chTypeObject && this.domain.chData.chTypeObject.usingNcTrace == 'T' &&
                this.domain.userHasEditAccess &&
                !this.domain.lockedByOther &&
                (this.domain.chData.chRecord.chStatus == 'WE' || this.domain.chData.chRecord.chStatus == 'WCA') &&
                this.domain.chData.chProductComplaint && this.domain.chData.chProductComplaint.length > 0 &&
                (this.domain.sName == 'chcausecorrectiveaction' || this.domain.sName == 'chclosure' || this.domain.sName == 'chevaluation' || this.domain.sName == 'chproductcomplaint') &&
                this.domain.relatedChTypeAllowsEdit
                && this.userData.businessUnitObj.buIsMasterBu == 'F') {
            result = true;
        }
        return result;
    }

    allowCaCreate(): boolean {
        return (
            (this.domain.caPwadmin &&
                this.domain.caPwadmin.allowDocumentCreation == 'T' &&
                this.domain.chData && this.domain.chData.chTypeObject && this.domain.chData.chTypeObject.usingCaTrace == 'T' &&
                this.domain.userHasEditAccess &&
                !this.domain.lockedByOther &&
                (this.domain.chData.chRecord.chStatus == 'WE' || this.domain.chData.chRecord.chStatus == 'WCA') &&
                (this.domain.sName == 'chcausecorrectiveaction' || this.domain.sName == 'chclosure' || this.domain.sName == 'chevaluation' || this.domain.sName == 'chproductcomplaint') &&
                this.domain.chData.chProductComplaint && this.domain.chData.chProductComplaint.length > 0) ? true : false &&
                this.domain.relatedChTypeAllowsEdit);
    }

    // allowModifyKeyData(): boolean {
    //     return this.keyDataChsn && this.domain.getPwadmin().allowEditKeyData === 'T' && (this.domain.chData && this.domain.chData.seralized);
    // }

    checkCurrentPage(pageName: string): boolean {
        return this.currentStateName.indexOf(pageName) != -1;
    }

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
        return (this.domain.userHasEditAccess && this.domain.getPwadmin().allowDocumentCreation == 'T' && !this.isEditingRecord() && this.domain.externalCreateFlag && allowChCreation);
    }

    saveOrCancelData(): boolean {
        return this.isEditingRecord();
    }

    

    cancelChanges(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && this.domain.getSelectedListRow()) {
                this.domain.isChUpdating = false;
                this.domain.isChCreating = false;
                this.setRecord(this.domain.currentGridResults[this.domain.currentChRecordIndex]);
                if (this.domain.chData && this.domain.chData.chRecord && this.domain.chData.chRecord.chsn) {
                    this.unlockCh(this.domain.chData.chRecord.chsn);
                }
            } else {
                this.domain.clearRecordSpecificDomainData();
                this.domain.isChUpdating = false;
                this.domain.isChCreating = false;
                this.navigateToPage('chlist');
            }
        });
    }

    prevRecord(): void {
        this.navigateChRecord(-1);
    }

    nextRecord(): void {
        this.navigateChRecord(1);
    }

    firstRecord(): void {
        this.navigateChRecord(0);
    }

    lastRecord(): void {
        this.navigateChRecord(this.domain.currentGridResults.length);
    }

    navigateChRecord(indexMove: number): void {
        if (this.domain.currentGridResults) {
            if (indexMove == 0) {
                this.selectChGridRow(0);
            } else if (indexMove >= this.domain.currentGridResults.length - 1) {
                this.selectChGridRow(this.domain.currentGridResults.length - 1);
            } else {
                this.selectChGridRow(this.domain.currentChRecordIndex + indexMove);
            }
        }
    }

    selectChGridRow(index: number): void {
        if (index > -1) {
            this.unlockCh(this.domain.selectedListRow.chsn);
            this.domain.currentChRecordIndex = index;
            this.setRecord(this.domain.currentGridResults[this.domain.currentChRecordIndex]);
        }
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
            this.chTypeListGridConfig = this.getChTypeListGridConfigs();

            this.complainthandlingservice.getChTypeList()
                .subscribe(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.chTypeListGridData = data.chTypeList;
                        this.domain.isChCreating = true;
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
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.documentReversalChStatus = this.targetChStatusForPage();
        if (this.documentReversalChStatus) {
            this.documentReversalCommentModel = "";
            this.documentReversalAskComments = this.domain.getChData().chTypeObject && this.domain.getChData().chTypeObject.rvrsCmntPrmpt === 'T';
            showModal("#documentReversalMess");
        }
    }

    documentReversalClickRestore(): void {
        this.documentReversalCommentModel = "";
    }

    documentReversalClickOk(): void {
        let comments: string = this.documentReversalCommentModel;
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
        this.doReverseCh(comments);
    }

    documentReversalClickCancel(): void {
    }

    doReverseCh(comments: string) {
        let documentReversalChStatus = this.targetChStatusForPage();
        if (documentReversalChStatus) {
            let selectedListRow: ChListDTO = this.domain.getSelectedListRow();
            let params: ChReverseRequestDTO = {
                "chsn":         selectedListRow.chsn,
                "businessUnit": selectedListRow.businessUnit ? selectedListRow.businessUnit : this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "newChStatus":  documentReversalChStatus,
                "comments":     comments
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
                            this.updateWithChRecord(chData.chRecord);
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
        gridConfig.columns = this.complainthandlingservice.getChTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = this.chTypeDataGrid.getGridInstance();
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
        let dataGrid = this.chTypeDataGrid.getGridInstance();
        let selectedRows: ChType[] = dataGrid.getSelectedRowsData();
        let pass: boolean = true;

        if (selectedRows.length > 0) {
            this.domain.isChCreating = true;
            if (this.domain.getChData().chRecord && this.domain.getChData().chRecord.chsn) {
                this.unlockCh(this.domain.getChData().chRecord.chsn);
            }
            // if (this.domain.getPwadmin().allowViewWdPriorToWcl == 'F') {
            //     $('#chDisposition').hide();
            // }
            let chType: ChType = selectedRows[0];
            this.domain.setSelectedListRow(null);
            this.domain.clearRecordSpecificDomainData();
            hideModal("#ChTypeSelect");

            // WR-II-35481-0174.04, WR-II-35481-0174.05
            if (this.domain.isShopFloorCh) {
                if (chType.forceSerialUse == 'T' && this.domain.sfeWorkOrder.traceBySerialNumber == 'T' && this.domain.sfeWorkOrder.woSerialCount == 0) {
                    pass = false;
                    this.domain.isChCreating = false;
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
        this.domain.isChCreating = false;
    }

    

    isProcessEnabled(): boolean {
        if (this.domain.isChUpdating) {
            return false;
        }
        if (this.domain.lockedByOther) {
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
        return this.domain.getReassignEnabled();
    }

    reassignChPrompt(): void {
        this.chRecord = (this.domain.chData && this.domain.chData.chRecord) ? this.domain.chData.chRecord : this.chRecord;
        this.chTypeObject = (this.domain.chData && this.domain.chData.chTypeObject) ? this.domain.chData.chTypeObject : this.chTypeObject;
        let chsn: number = lodash.get(this, "chRecord.chsn", null);
        if (!lodash.isEmpty(chsn)) {
            this.lockCh(this.chRecord.chsn).then(data => {
                if (this.chRecord.chsn == this.domain.lockedChsn && !this.domain.lockedByOther) {
                    let supplierRestObj = null;
                    if (this.userData.restrictSupplier) {
                        if (this.userData.businessUnitObj.activateSupplierBySiteCode == "T") {
                            supplierRestObj = this.getRestrictSupplierParamInfoObj(this.chRecord.chSupplier, this.chRecord.siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                        } else {
                            supplierRestObj = this.getRestrictSupplierParamInfoObj(this.chRecord.chSupplier, null, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                        }
                    }
                    this.reassignFindFormSettings = {
                        fromModule: "CH",
                        parentType: this.chTypeObject,
                        showCCLoginFld: this.domain.getPwadmin().allowReassignEmailCc == 'T'
                    }
                    this.reassignFindFormComponent.loadComponent().then(reassignFindForm => {
                        reassignFindForm.openReassignModal(false);
                    });
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.messageDialogBoxService.show(this.getVariMessage("UNABLE_TO_GET_LOCK"), MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    cancelReassignModal(): void {
        this.unlockCh(this.chRecord.chsn, false);
    }

    reassignCh(newWhoResp: string, reassignComntText: string, ccLoginId: string): void {
        let chWhoResp: string = lodash.get(this, "chRecord.chWhoResp", null);
        let chsn: number = lodash.get(this, "chRecord.chsn", null);
        if (!lodash.isEmpty(chWhoResp) && chWhoResp == newWhoResp) {
            this.messageDialogBoxService.show(this.getVariMessage("SAME_WHO_RESP_REASSIGN_WARN"), MESSAGE_DIALOG_BOX.OK);
            this.unlockCh(this.chRecord.chsn, false);
        } else if (!lodash.isEmpty(chsn)) {
            let params: ReassignChRequestDTO = {
                "businessUnit":      this.userData.businessUnit,
                "chsn":              this.chRecord.chsn,
                "reassignComntText": reassignComntText ? reassignComntText : null,
                "newChWhoResp":      newWhoResp,
                "ccLoginId":         ccLoginId
            };
            this.complainthandlingservice.reassignCh(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    // this.updateChRecordFieldAfterReassign(data.chRecord);
                    this.domain.chData.chRecord = data.chRecord;
                    this.setHeaderInfo(data.chRecord);
                    this.warningMessage = this.getVariMessage("CH_REASSIGNED_TO") + " " + data.chRecord.ChWhoResp;
                    this.domain.dispatchEvent("CH_RECORD_CHANGED");
                }
                this.unlockCh(this.chRecord.chsn, false);
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("SAVE_CH_FIRST"), MESSAGE_DIALOG_BOX.OK);
            this.unlockCh(this.chRecord.chsn, false);
        }
    }

    

    fullScreenModal():  void {
        if (angular.element('#pageContent').hasClass("no-margin")) {
            angular.element("#stickySidebar").show();
            angular.element("#shopFloorUiTop").show();
            angular.element('#pageContent').removeClass("no-margin");
            if (this.currentStateName.includes("app.shopfloorexecution.sfecomplainthandling")) {
                showFirstPane("ShopFloorSplitter");
            }
        } else {
            angular.element("#stickySidebar").hide();
            angular.element("#shopFloorUiTop").hide();
            angular.element('#pageContent').addClass("no-margin");
            if (this.currentStateName.includes("app.shopfloorexecution.sfecomplainthandling")) {
                hideFirstPane("ShopFloorSplitter");
            }
        }
    }

    chTypeSelectCreate(): void {
        this.chTypeListGridConfig = this.getChTypeListGridConfigs();
        let typeSrClass = this.domain.isShopFloorCh ? "P" : ""; // rjw: may or may not need to be assigned, depending on where/how we're creating CH.
        let modLinkFrom = ""; // rjw: this will need to be assigned in some places. ie. creating CH from RI should assign RI, CH from IP = IP, etc. Only use CH when we're doing a failchaing (creating child CH from existing CH)

        this.complainthandlingservice.getChTypeList()
            .subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.chTypeListGridData = data.chTypeList;
                    this.domain.isChCreating = true;
                    showModal("#ChTypeSelect");
                }
            });
    }

    checkClockOn(): void {
        if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T") {
            runClockOn(this.userData.loginId, this.domain.externalDomain, this).then(result => {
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
        this.chSubscriptionModified = false;
        this.chSubscriptionModifiedRow = null;
        this.chSubscriptionSavedRow = null;
        if (this.domain.headerInfo.chSubscriptionChsn) {
            let subscriptIndentifierPromise = this.getSubscriptionIdentifiers();
            if (!this.chSubscriptionGridConfig) {
                this.chSubscriptionGridConfig = this.getChSubscriptionGridConfig();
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
        let dataGrid = this.chSubscriptionDataGrid.getGridInstance();
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = Query(this.chSubscriptionGridData);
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
        gridConfig.columns = this.complainthandlingservice.getChSubscriptionGridColumns(this.vari[0], this.subscriptionIdentifiers);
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
            if (!this.chSubscriptionModified && !this.chSubscriptionSavedRow) {
                this.chSubscriptionSavedRow = lodash.cloneDeep(e.oldData);
            }
            e.newData.subscriptionIdent = e.newData.subscriptionIdent ? lodash.toUpper(e.newData.subscriptionIdent) : null;
        };
        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.chSubscriptionModified = true;
                this.chSubscriptionModifiedRow = data;
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if (this.chSubscriptionModified && (e.row.data.chsn != this.chSubscriptionModifiedRow.chsn ||
                    e.row.data.loginId != this.chSubscriptionModifiedRow.loginId ||
                    e.row.data.chSubscriptionRelationPk != this.chSubscriptionModifiedRow.chSubscriptionRelationPk)) {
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
            if (!this.chSubscriptionModified && e.selectedRowsData.length > 0) {
                this.currentChSubIndex = this.chSubscriptionGridData.findIndex(row => row.chSubscriptionRelationPk === e.selectedRowsData[0].chSubscriptionRelationPk);
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            let idx = this.chSubscriptionGridData.findIndex(row => row.chSubscriptionRelationPk === e.data.chSubscriptionRelationPk);
            if (!this.chSubscriptionModified) {
                this.currentChSubIndex = idx;
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let idx = this.chSubscriptionGridData.findIndex(row => row.chSubscriptionRelationPk === e.data.chSubscriptionRelationPk);
            if (this.chSubscriptionModified && idx != this.currentChSubIndex) {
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
            this.chSubscriptionModified = true;
            this.chSubscriptionModifiedRow = e.row.data;
        };
    }

    onChSubscriptionLoginIdKeyDown(e) {
        if (e.event.keyCode == 9 || e.event.keyCode == 13) {
            let loginId = e.event.target.value ? lodash.toLower(e.event.target.value): "";
            this.validateLoginId(loginId);
        }
    }

    allowChSubscriptionFirst(): boolean {
        let dataGrid = !lodash.isUndefined(this.chSubscriptionDataGrid) ? this.chSubscriptionDataGrid.getGridInstance()
            : null;
        let keys: ChSubscriptionInfoDTO[];
        if (!lodash.isNull(dataGrid)) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        }
        if (keys.length > 0) {
            let index: number = dataGrid.getRowIndexByKey(keys[0]);
            return index > 0;
        } else {
            return false;
        }
    }

    allowChSubscriptionPrev(): boolean {
        let dataGrid = !lodash.isUndefined(this.chSubscriptionDataGrid) ? this.chSubscriptionDataGrid.getGridInstance()
            : null;
        let keys: ChSubscriptionInfoDTO[];
        if (!lodash.isNull(dataGrid)) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        }
        if (keys.length > 0) {
            let index: number = dataGrid.getRowIndexByKey(keys[0]);
            return index > 0;
        } else {
            return false;
        }
    }

    allowChSubscriptionNext(): boolean {
        let dataGrid = !lodash.isUndefined(this.chSubscriptionDataGrid) ? this.chSubscriptionDataGrid.getGridInstance()
            : null;
        let keys: ChSubscriptionInfoDTO[];
        if (!lodash.isNull(dataGrid)) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        }
        if (keys.length > 0) {
            let index: number = dataGrid.getRowIndexByKey(keys[0]);
            return index < this.getFilteredChSubscriptionData().length - 1;
        } else {
            return false;
        }
    }

    allowChSubscriptionLast(): boolean {
        let dataGrid = !lodash.isUndefined(this.chSubscriptionDataGrid) ? this.chSubscriptionDataGrid.getGridInstance()
            : null;
        let keys: ChSubscriptionInfoDTO[];
        if (!lodash.isNull(dataGrid)) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        } if (keys.length > 0) {
            let index: number = dataGrid.getRowIndexByKey(keys[0]);
            return index < this.getFilteredChSubscriptionData().length - 1;
        } else {
            return false;
        }
    }

    canCreateChSubscription(): boolean {
        if (!this.chSubscriptionModified && this.domain.getPwadmin() && (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
            this.domain.getPwadmin().allowSubscribeAllLogin === 'T')) {
            if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T') {
                for (let row of this.chSubscriptionGridData) {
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
        if (!this.chSubscriptionModified && this.domain.getPwadmin() && (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
            this.domain.getPwadmin().allowSubscribeAllLogin === 'T')) {
            let dataGrid = !lodash.isUndefined(this.chSubscriptionDataGrid) ? this.chSubscriptionDataGrid.getGridInstance() : null;
            if (!lodash.isNull(dataGrid)) {
                let keys: ChSubscriptionInfoDTO[] = dataGrid.getSelectedRowKeys();
                if (keys.length > 0) {
                    if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T') {
                        let index = dataGrid.getRowIndexByKey(keys[0]);
                        let row: ChSubscriptionInfoDTO = this.getFilteredChSubscriptionData()[index];
                        if (row) {
                            return row.loginId === this.userData.loginId;
                        }
                    } else {
                        return this.domain.getPwadmin().allowSubscribeAllLogin === 'T';
                    }
                } else {
                    return false;
                }
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    canSaveChSubscription(): boolean{
        return this.chSubscriptionModified && this.chSubscriptionModifiedRow && !lodash.isEmpty(this.chSubscriptionModifiedRow.loginId);
    }

    canCancelChSubscription(): boolean {
        return this.chSubscriptionModified;
    }

    firstChSubscription(): void {
        let dataGrid = this.chSubscriptionDataGrid.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(0), false);
    }

    prevChSubscription(): void {
        let dataGrid = this.chSubscriptionDataGrid.getGridInstance();
        let keys: ChSubscriptionInfoDTO[] = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) - 1), false);
        }
    }

    nextChSubscription(): void {
        let dataGrid = this.chSubscriptionDataGrid.getGridInstance();
        let keys: ChSubscriptionInfoDTO[] = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) + 1), false);
        }
    }

    lastChSubscription(): void {
        let dataGrid = this.chSubscriptionDataGrid.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredChSubscriptionData().length - 1), false);
    }

    createChSubscription(): void {
        if (this.canCreateChSubscription()) {
            let dataGrid = this.chSubscriptionDataGrid.getGridInstance();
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
                for (let row of this.chSubscriptionGridData) {
                    if (row.loginId === this.userData.loginId) {
                        this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_SUBSCRIBED_LOGIN_FOR_NS"), MESSAGE_DIALOG_BOX.OK);
                        return;
                    }
                }
                chSubscription.loginId = this.userData.loginId;
            }
            this.chSubscriptionGridData.push(chSubscription);
            this.chSubscriptionModified = true;
            this.chSubscriptionModifiedRow = chSubscription;
            this.chSubscriptionSavedRow = null;
            this.currentChSubIndex = this.chSubscriptionGridData.length - 1;
            dataGrid.refresh();
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredChSubscriptionData().length - 1), false);
        }
    }

    deleteChSubscription(): void {
        if (this.canDeleteChSubscription()) {
            let dataGrid = this.chSubscriptionDataGrid.getGridInstance();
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
                        for (let i = 0; i < this.chSubscriptionGridData.length; i++) {
                            if (this.chSubscriptionGridData[i].loginId == row.loginId) {
                                this.chSubscriptionGridData.splice(i, 1);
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
            if (this.chSubscriptionModifiedRow.chSubscriptionRelationPk === 0) {
                let params: ChSubscriptionSaveRequestDTO = {
                    "relation": {
                        "chSubscriptionRelationPk": 0,
                        "chsn":                     this.chSubscriptionModifiedRow.chsn,
                        "loginid":                  this.chSubscriptionModifiedRow.loginId,
                        "businessUnit":             this.chSubscriptionModifiedRow.businessUnit,
                        "subscriptionIdent":        this.chSubscriptionModifiedRow.subscriptionIdent
                    },
                    "businessUnit": this.userData.businessUnit
                };
                this.complainthandlingservice.saveChSubscriptionRelation(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let chsn: number = this.chSubscriptionModifiedRow.chsn;
                        let loginId: string = this.chSubscriptionModifiedRow.loginId;
                        let businessUnit: string = this.chSubscriptionModifiedRow.businessUnit;
                        this.chSubscriptionModified = false;
                        this.chSubscriptionModifiedRow = null;
                        this.chSubscriptionSavedRow = null;
                        this.getChSubscription(chsn, loginId, businessUnit);
                    }
                });
            } else {
                let params: ChSubscriptionUpdateRequestDTO = {
                    "chSubscriptionRelationPk": this.chSubscriptionModifiedRow.chSubscriptionRelationPk,
                    "chsn":                     this.chSubscriptionModifiedRow.chsn,
                    "loginId":                  this.chSubscriptionModifiedRow.loginId,
                    "subscriptionIdent":        this.chSubscriptionModifiedRow.subscriptionIdent,
                    "businessUnit":             this.userData.businessUnit
                };
                this.complainthandlingservice.updateChSubscriptionRelation(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let chsn: number = this.chSubscriptionModifiedRow.chsn;
                        let loginId: string = this.chSubscriptionModifiedRow.loginId;
                        let businessUnit: string = this.chSubscriptionModifiedRow.businessUnit;
                        this.chSubscriptionModified = false;
                        this.chSubscriptionModifiedRow = null;
                        this.chSubscriptionSavedRow = null;
                        this.getChSubscription(chsn, loginId, businessUnit);
                    }
                });
            }
        } else if (this.chSubscriptionModified && !this.chSubscriptionModifiedRow.loginId) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_LOGIN_ID"), MESSAGE_DIALOG_BOX.OK).then(() => {
                let rows: ChSubscriptionInfoDTO[] = this.getFilteredChSubscriptionData();
                for (let i = 0; i < rows.length; i++) {
                    if (rows[i].chSubscriptionRelationPk === this.chSubscriptionModifiedRow.chSubscriptionRelationPk) {
                        this.chSubscriptionDataGrid.getGridInstance().editCell(i, 'loginId');
                        break;
                    }
                }
            });
        }
    }

    cancelChSubscriptionChanges(): void {
        if (this.canCancelChSubscription()) {
            if (this.chSubscriptionModifiedRow.chSubscriptionRelationPk === 0) {
                this.chSubscriptionGridData.splice(this.chSubscriptionGridData.length - 1, 1);
            } else if (!lodash.isEmpty(this.chSubscriptionSavedRow)) {
                for (let i = 0; i < this.chSubscriptionGridData.length; i++) {
                    if (this.chSubscriptionGridData[i].chSubscriptionRelationPk === this.chSubscriptionSavedRow.chSubscriptionRelationPk) {
                        this.chSubscriptionGridData[i] = this.chSubscriptionSavedRow;
                    }
                }
            }
            this.chSubscriptionModified = false;
            this.chSubscriptionModifiedRow = null;
            this.chSubscriptionSavedRow = null;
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
                    for (let i = 0; i < this.chSubscriptionGridData.length; i++) {
                        if (this.chSubscriptionGridData[i].chsn === data.subscriptions[0].chsn &&
                            this.chSubscriptionGridData[i].loginId === data.subscriptions[0].loginId &&
                            this.chSubscriptionGridData[i].businessUnit === data.subscriptions[0].businessUnit) {
                            this.chSubscriptionGridData[i] = data.subscriptions[0];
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
    //                 this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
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
    //             this.warningMessage = this.vari[0].FROM_HOST_WARNING;
    //             this.yesAction = () => {
    //                 angular.element('#warningMessYesNoCh').modal('hide');
    //                 this.warningMessage = this.vari[0].PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS;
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
    //     this.warningMessage = this.vari[0].PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS;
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
        let dataGrid = this.chKeyDataGrid.getGridInstance();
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

    getKeyDataGridConfig(): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig(this.keyDataGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.complainthandlingservice.getKeyDataGridColumns(this.vari[0]);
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
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if (this.keyDataModified && e.row.data.index != this.keyDataModifiedRow.index) {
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
        let dataGrid = !lodash.isUndefined(this.chKeyDataGrid) ? this.chKeyDataGrid.getGridInstance() : null;
        if (!lodash.isNull(dataGrid)) {
            let keys: any[] = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let index: number = dataGrid.getRowIndexByKey(keys[0]);
                return index > 0;
            } else {
                return this.getFilteredKeyDataGridData().length > 0;
            }
        } else {
            return false;
        }
    }

    allowKeyDataPrev(): boolean {
        let dataGrid = !lodash.isUndefined(this.chKeyDataGrid) ? this.chKeyDataGrid.getGridInstance() : null;
        if (!lodash.isNull(dataGrid)) {
            let keys: any[] = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let index: number = dataGrid.getRowIndexByKey(keys[0]);
                return index > 0;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    allowKeyDataNext(): boolean {
        let dataGrid = !lodash.isUndefined(this.chKeyDataGrid) ? this.chKeyDataGrid.getGridInstance() : null;
        if (!lodash.isNull(dataGrid)) {
            let keys: any[] = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let index: number = dataGrid.getRowIndexByKey(keys[0]);
                return index < this.getFilteredKeyDataGridData().length - 1;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    allowKeyDataLast(): boolean {
        let dataGrid = !lodash.isUndefined(this.chKeyDataGrid) ? this.chKeyDataGrid.getGridInstance() : null;
        if (!lodash.isNull(dataGrid)) {
            let keys: any[] = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let index: number = dataGrid.getRowIndexByKey(keys[0]);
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
        let dataGrid = this.chKeyDataGrid.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(0), false);
    }

    prevKeyData(): void {
        let dataGrid = this.chKeyDataGrid.getGridInstance();
        let keys: any[] = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) - 1), false);
        }
    }

    nextKeyData(): void {
        let dataGrid = this.chKeyDataGrid.getGridInstance();
        let keys: any[] = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) + 1), false);
        }
    }

    lastKeyData(): void {
        let dataGrid = this.chKeyDataGrid.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredKeyDataGridData().length - 1), false);
    }

    saveKeyData(): void {
        if (this.canSaveKeyData()) {
            for (let i = 0; i < this.keyDataCurrentData.length; i++) {
                if (this.keyDataCurrentData[i].index === this.keyDataModifiedRow.index) {
                    this.keyDataCurrentData[i] = angular.copy(this.keyDataModifiedRow);
                }
            }
            this.keyDataModified = false;
            this.keyDataModifiedRow = null;
            this.keyDataSavedRow = null;
        }
    }

    cancelKeyDataChanges(): void {
        if (this.canCancelKeyData()) {
            if (this.keyDataModifiedRow.chSubscriptionRelationPk === 0) {
                this.keyDataGridData.splice(this.keyDataGridData.length - 1, 1);
            } else if (this.keyDataSavedRow) {
                for (let i = 0; i < this.keyDataGridData.length; i++) {
                    if (this.keyDataGridData[i].index === this.keyDataSavedRow.index) {
                        this.keyDataGridData[i] = this.keyDataSavedRow;
                    }
                }
            }
            this.keyDataModified = false;
            this.keyDataModifiedRow = null;
            this.keyDataSavedRow = null;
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
    //             this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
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
            this.showInfoDrillDown(this.vari[0].ASSIGNED_TO, {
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
        if (!this.chSubscriptionModified || this.getFilteredChSubscriptionData()[rowIndex].chSubscriptionRelationPk == this.chSubscriptionModifiedRow.chSubscriptionRelationPk) {
            this.loginIdRowIndex = rowIndex;
            this.loginIdFindFormComponet.loadComponent().then(loginIdFindForm => {
                loginIdFindForm.showFindForm();
            });
        }
    }

    loginIdFindFormGridClickOK(rows: FindFormLoginIdDTO[]): void {
        if (rows.length > 0) {
            let dataGrid = this.chSubscriptionDataGrid.getGridInstance();
            dataGrid.byKey(dataGrid.getKeyByRowIndex(this.loginIdRowIndex)).then(data => {
                for (let i = 0; i < this.chSubscriptionGridData.length; i++) {
                    if (this.chSubscriptionGridData[i].chSubscriptionRelationPk === data.chSubscriptionRelationPk) {
                        this.keepOrigSubscriptionRowBeforeModify(this.chSubscriptionGridData[i]);
                        if (!this.chSubscriptionModifiedRow) {
                            this.chSubscriptionModified = true;
                            this.chSubscriptionModifiedRow = this.chSubscriptionGridData[i];
                        }
                        this.chSubscriptionModifiedRow.loginId = rows[0].loginId;
                        this.chSubscriptionGridData[i].loginId = rows[0].loginId;
                        this.chSubscriptionGridData[i].email = rows[0].email;
                        this.chSubscriptionGridData[i].phone = rows[0].phone;
                        this.chSubscriptionGridData[i].phoneExtension = rows[0].phoneExtension;
                        this.chSubscriptionGridData[i].deptNum = rows[0].deptNum;
                        this.chSubscriptionGridData[i].lastName = rows[0].lastName;
                        this.chSubscriptionGridData[i].firstName = rows[0].firstName;
                        this.chSubscriptionGridData[i].personnelTitle = rows[0].personnelTitle;
                        this.chSubscriptionGridData[i].deptName = rows[0].departmentName;
                        break;
                    }
                }
            });
        }
    }

    

    createLinkedCaCallback(caRecord: any , selectedLetters: any): Promise<void> {
        for (let j = 0; j < this.domain.chData.chProductComplaint.length; j++) {
            for (let i = 0; i < selectedLetters.length; i++) {
                if (this.domain.chData.chProductComplaint[j].product.chLetter == selectedLetters[i].chLetter) {
                    this.domain.chData.chProductComplaint[j].product.casn = caRecord.casn;
                }
            }
        }
        let params_C: ChProductComplaintListDTO = {
            "chProductComplaint": this.domain.chData.chProductComplaint,
            "chsn":               this.domain.chData.chRecord.chsn,
            "businessUnit":       this.userData.businessUnit,
            "loginId":            this.userData.loginId
        };
        return firstValueFrom(this.complainthandlingservice.saveChProductComplaint(params_C)) 
            .then(data2 => {
                if (data2.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data2.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.caIdentificationStateRedirectionParams = {
                        "casn": caRecord.casn, 
                        "caReturnState": this.currentStateName
                    }
                    this.tipSharedService.uiRouter.stateService.go("app.correctiveaction.caidentification", this.caIdentificationStateRedirectionParams);
                }
            });
    }

    caCreateClick(): void {
        if (this.chRecord && this.chRecord.chsn) {
            this.lockCh(this.chRecord.chsn).then(data => {
                if (!this.domain.lockedByOther) {
                    this.domain.dispatchEvent("CREATE_LINKED_CA");
                }
            });
        }
    }

    createCa(currentNumber: number): void {
        let currentChEvaluation: ChEvaluationDTO = this.getChEvaluation(currentNumber);
        let chEvaluations: ChEvaluationDTO[] = [];
        chEvaluations.push(currentChEvaluation);
        let chProductComplaint: ChProductComplaintDTO = this.getChProductComplaint(currentNumber);
        let chRecord: ExtendedChRecordType = Object.assign({}, chProductComplaint.product, chProductComplaint.complaint, this.chRecord);

        let propertyMapObj: any = {
            "caPn":                 "partNumber",
            "workOrder":            "workOrder",
            "caContract":           "contract",
            "caModelNumber":        "productModelNum",
            "caProject":            "project",
            "caLocation":           "locationCode",
            "caProgramCode":        "programCode",
            "caSupPn":              "supplierPartNumber",
            "mfgPartNumber":        "mfgPartNumber",
            "lotNumber":            "lotNumber",
            "modLinkSn":            "chsn",
            "productGroup":         "productGroup",
            "productSubgroup":      "productSubgroup",
            "customerNumber":       "customerNumber",
            "salesOrderNumber":     "orgSalesOrderNumber",
            "salesOrderLineNumber": "orgSalesOrderLineNumber",
            "workSupervisor":       "workSupervisor",
            "caLotQty":             "chQtyCh",
            "caSummary":            "chSummary"
        };
        let params: LinkedCaCreationParams = {
            "parentRecord":      chRecord,     //Object from where you want to copy data to CA identification
            "parentLines":       chEvaluations,       //Object(s) from where you want to copy data to CA Discrepancy
            "propertyMap":       new Map<string, string>(Object.entries(propertyMapObj)),      //Map which map properties of two module
            "currentModule":     'CH',           //Module in which you are currently in
            "letterFieldName":   'chLetter',    //Filled name of letter eg: ncLetter, chLetter
            "allowLetterSelect": false,     //If you want to create CA using multiple letter then true, else false
            "defaultLine":       currentChEvaluation,     //allowLetterSelect is false than set the current line as default line
            "caDataField":       'casn',       //casn or canumber in defaultLine/parentLines
            "moduleFk":          this.domain.chData.chTypeObject.chTypeKey,
            "moduleRev":         this.domain.chData.chTypeObject.typeRev,
            "moduleName":        "CH",
            "moduleSn":          this.domain.chData.chRecord.chsn,
            "screenName":        "chIdentification"
        };

        this.linkedCaCreationPrompt.loadComponent().then(prompt => {
            prompt.openLinkedCaCreationPrompt(params);
        });
    }


    //TODO: Need to put specific type after linked nc creation prompt migratino
    createLinkedNcCallback(ncRecord: Nonconform, selectedLetters: any[]): Promise<void> {
        if (this.chRecord.chSerials == "T") {
            // for(let j = 0; j < this.serialToCreateNc.length; j++) {
            for (let i = 0; i < selectedLetters.length; i++) {
                // if(this.serialToCreateNc[j].chLetter == selectedLetters[i].chLetter){
                selectedLetters[i].ncsn = ncRecord.ncsn;
                // }
            }
            // }
            let params_C: ChSerialEvaluationListResponseDTO = {
                "chSerialEvaluationList": selectedLetters
            };
            return firstValueFrom(this.complainthandlingservice.updateChSerialEvaluation(params_C))
                .then(data2 => {
                    if (data2.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data2.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.ncIdentificationStateRedirectionParams = {
                            "ncsn": ncRecord.ncsn, 
                            "stateToReturn": this.currentStateName
                        }
                        this.tipSharedService.uiRouter.stateService.go("app.nonconformance.ncidentification", this.ncIdentificationStateRedirectionParams);
                    }
                });
        } else {
            for (let j = 0; j < this.domain.chData.chEvaluation.length; j++) {
                for (let i = 0; i < selectedLetters.length; i++) {
                    if (this.domain.chData.chEvaluation[j].chLetter == selectedLetters[i].chLetter) {
                        this.domain.chData.chEvaluation[j].ncsn = ncRecord.ncsn;
                        this.domain.chData.chEvaluation[j].ncStatus = ncRecord.ncStatus;
                    }
                }
            }
            let chEvaluationList = angular.copy(this.domain.chData.chEvaluation);
            // for (let i = 0; i < chEvaluationList.length; i++) {
            //     if (typeof chEvaluationList[i].dateActualReturn == "Date") {
            //         chEvaluationList[i].dateActualReturn = this.dateToFrmtDate(chEvaluationList[i].dateActualReturn);
            //     }
            // }
            let params_C: ChEvaluationListDTO = {
                "chEvaluation": chEvaluationList,
                "chsn":         this.domain.chData.chRecord.chsn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            return firstValueFrom(this.complainthandlingservice.saveChEvaluation(params_C))
                .then(data2 => {
                    if (data2.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data2.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.ncIdentificationStateRedirectionParams = {
                            "ncsn": ncRecord.ncsn, 
                            "stateToReturn": this.currentStateName
                        }
                        this.tipSharedService.uiRouter.stateService.go("app.nonconformance.ncidentification", this.ncIdentificationStateRedirectionParams);
                    }
                });
        }
    }

    
    getSerialsForNc(chLetter: string): Promise<void> {
        let params: ChSerialProductDTO = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "chLetter":     chLetter
        };
        return firstValueFrom(this.complainthandlingservice.getAllocatedBasedOnLetterForEvaluation(params))
            .then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.chSerialEvaluationList) {
                        this.serialToCreateNc = data.chSerialEvaluationList;
                    }
                }
            });
    }

    ncCreateClick(): void {
        if (this.chRecord && this.chRecord.chsn) {
            this.lockCh(this.chRecord.chsn).then(data => {
                if (!this.domain.lockedByOther) {
                    this.domain.dispatchEvent("CREATE_LINKED_NC");
                }
            });
        }
    }

    cancelCreationUnlock(self: any): void {
        self.unlockCh(self.domain.lockedChsn, false);
    }

    createNc(currentNumber: number): void {
        let self = this;
        let promiseList = [];
        let currentChEvaluation: ChEvaluationDTO = this.getChEvaluation(currentNumber);
        if (this.chRecord.chSerials == "T") {
            let promise = this.getSerialsForNc(currentChEvaluation.chLetter);
            promiseList.push(promise);
        }
        let chEvaluations: ChEvaluationDTO[] = [];
        chEvaluations.push(currentChEvaluation);
        let chProductComplaint: ChProductComplaintDTO = this.getChProductComplaint(currentNumber);
        let chRecord: ExtendedChRecordType = Object.assign({}, chProductComplaint.product, chProductComplaint.complaint, this.chRecord);

        let propertyMapObject: any = {
            "ncPn":                 "partNumber",
            "workOrder":            "workOrder",
            "ncContract":           "contract",
            "ncModelNumber":        "productModelNum",
            "ncProject":            "project",
            "ncLocation":           "locationCode",
            "ncProgramCode":        "programCode",
            "ncSupPn":              "supplierPartNumber",
            "mfgPartNumber":        "mfgPartNumber",
            "lotNumber":            "lotNumber",
            "modLinkSn":            "chsn",
            "productGroup":         "productGroup",
            "productSubgroup":      "productSubgroup",
            "customerNumber":       "customerNumber",
            "salesOrderNumber":     "orgSalesOrderNumber",
            "salesOrderLineNumber": "orgSalesOrderLineNumber",
            "workSupervisor":       "workSupervisor",
            "ncLotQty":             "chQtyCh",
            "ncQtyNc":              "chQtyCh"
        };
        // CH Sequence, Work Order Number, Part Number, Contract, Project, and Program Code
        Promise.all(promiseList).then(function () {
            let params = {
                "parentRecord":            chRecord,     //Object from where you want to copy data to NC identification
                "parentLines":             chEvaluations,       //Object(s) from where you want to copy data to NC Discrepancy
                "propertyMap":             new Map<string, string>(Object.entries(propertyMapObject)),      //Map which map properties of two module
                "currentModule":           'CH',           //Module in which you are currently in
                "letterFieldName":         'chLetter',    //Filled name of letter eg: ncLetter, chLetter
                "allowLetterSelect":       self.chRecord.chSerials == "T",     //If you want to create CA using multiple letter then true, else false
                "defaultLine":             currentChEvaluation,     //allowLetterSelect is false than set the current line as default line
                "serialList":              self.serialToCreateNc,
                "ncDataField":             'ncsn',       //ncsn or ncnumber in defaultLine/serialList
                "isSerialized":            self.chRecord.chSerials == "T",
                "moduleFk":                self.domain.chData.chTypeObject.chTypeKey,
                "moduleRev":               self.domain.chData.chTypeObject.typeRev,
                "moduleName":              "CH",
                "moduleSn":                self.domain.chData.chRecord.chsn,
                "screenNameforCustomData": "chIdentification"
            };


            //TODO: This needs to be changes to lazy load after linked nc creation prompt gets migrated to angular
            self.domain.findFormLoaded.tiplinkednccreationprompt = true;

            setTimeout(() => {
                openLinkedNcCreationPrompt(self, params);
            }, 500);
        });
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
            this.tipSharedService.uiRouter.stateService.go(stateToGo, params);
            this.domain.stateToReturn = null;
        }
    }

    setEditorConfigReverseComm(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = false;
        editorConfig.disabled = false;

        setHtmlConfigToComponent(this.documentRevarsalCommentsEditor, editorConfig);
    }

    //TODO: Chinmoy: Migrate audit trail after discussion
    // setEditorConfigForAudit(memoText) {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 125;
    //     editorConfig.readOnly = 'true';
    //     editorConfig.bindingOptions = {
    //         "value":    memoText,
    //         "readOnly": 'true',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }

    getUserHasViewAccessForChType(): boolean {
        let accessType: string = lodash.get(this, "userData.menuAccessMap.CHfrmChType506.accessType", null);
        return accessType == 'V';
    }

    validateLoginId(loginId: string): void {
        if (lodash.isEmpty(loginId)) {
            return;
        }
        this.getLoginIdList().then(() => {
            let loginIdDetail: FindFormLoginIdDTO = this.loginIdList.find(item => item.loginId == loginId);
            this.keepOrigSubscriptionRowBeforeModify(this.chSubscriptionGridData[this.currentChSubIndex]);
            if (!this.chSubscriptionModifiedRow) {
                this.chSubscriptionModified = true;
                this.chSubscriptionModifiedRow = this.chSubscriptionGridData[this.currentChSubIndex];
            }
            if (!loginIdDetail) {
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_LOGINID"), MESSAGE_DIALOG_BOX.OK);
                this.chSubscriptionModifiedRow.loginId = '';
            } else {
                this.chSubscriptionModifiedRow.loginId = loginIdDetail.loginId;
                this.chSubscriptionModifiedRow.email = loginIdDetail.email;
                this.chSubscriptionModifiedRow.phone = loginIdDetail.phone;
                this.chSubscriptionModifiedRow.phoneExtension = loginIdDetail.phoneExtension;
                this.chSubscriptionModifiedRow.deptNum = loginIdDetail.deptNum;
                this.chSubscriptionModifiedRow.lastName = loginIdDetail.lastName;
                this.chSubscriptionModifiedRow.firstName = loginIdDetail.firstName;
                this.chSubscriptionModifiedRow.personnelTitle = loginIdDetail.personnelTitle;
                this.chSubscriptionModifiedRow.deptName = loginIdDetail.departmentName;
            }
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
                this.chSubscriptionGridData = data.subscriptions;
                showModal("#chSubscriptionModal");
            }
            this.chSubscriptionDataGrid.getGridInstance().refresh();
        });
    }

    keepOrigSubscriptionRowBeforeModify(row: ChSubscriptionInfoDTO): void {
        if (!this.chSubscriptionModified && lodash.isEmpty(this.chSubscriptionSavedRow)) {
            this.chSubscriptionSavedRow = lodash.cloneDeep(row);
        }
    }

    disableChTypeModalOk(): boolean {
        if(lodash.isUndefined(this.chTypeDataGrid)) {
            return true;
        }
        let dataGrid = this.chTypeDataGrid.getGridInstance();
        let selectedRows: ChType[] = dataGrid ? dataGrid.getSelectedRowsData() : null;
        return !selectedRows || selectedRows.length == 0;
    }

    isAllowedToEditSubscriptionIdent(e): boolean {
        let loginId: string = lodash.get(e, 'row.data.loginId');
        return this.domain.getPwadmin().allowSubscribeAllLogin == 'T' ||
            (this.domain.getPwadmin().allowSubscribeOwnLogin == 'T' && loginId == this.userData.loginId);
    }
    
}