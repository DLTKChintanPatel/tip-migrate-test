import { map } from 'rxjs/operators';
import { computed, Injectable } from "@angular/core";

import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
// MIGRATION: UI-Router removed, using Angular Router
import { Router, ActivatedRoute } from '@angular/router';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { RiPwadmin } from 'src/sm_client/app/common/dataservice/domain/riPwadmin.model';
import { SiCreateBeginRequestDTO } from 'src/sm_client/app/common/dataservice/dto/siCreateBeginRequestDTO.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { PurchasingDetailListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailListRequestDTO.model';
import { PurchasingDetailListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailListResponseDTO.model';
import { PurchasingDetailClauseListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailClauseListResponseDTO.model';
import { PurchasingDetailClauseListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailClauseListRequestDTO.model';
import * as lodash from 'lodash';
import { PurchasingDetailRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { PurchasingDetailMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailMassUpdateRequestDTO.model';
import { PurchasingDetailMassUpdateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailMassUpdateResponseDTO.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { PurchasingDetailClauseDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailClauseDeleteRequestDTO.model';
import { PurchasingDetailClauseCreateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailClauseCreateRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { InspectionPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/inspectionPlanRequestDTO.model';
import { GRouteCodeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gRouteCodeResponseDTO.model';
import { PurchasingDetailUpdateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailUpdateResponseDTO.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { showModal } from '../../../utils/htmlComponentUtils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Injectable({
    providedIn: 'root',
})

export class PurchasingDetailService {
    angularDataService: AngularDataService;
    shipFirst: boolean;
    shipPrev: boolean;
    shipNext: boolean;
    shipLast: boolean;
    firstLoad: boolean;
    opLineIndex: number;
    clauseList: PurchasingDetailClauseListResponseDTO[];
    poLineList: PurchasingDetailListResponseDTO[];
    anyPurchaseOrders: boolean;
    anyCurrentShipments: boolean;
    massUpdateData: PurchasingDetailMassUpdateResponseDTO;
    unprocessedMassUpdateMessage: string;
    listLoaded: boolean;
    currentlyActive: boolean;
    multipleSelection: boolean;
    riPwAdmin: RiPwadmin;
    warningMessage: string;
    readonly lang = computed(() => this.angularDataService?.languageObject()?.[0]);
    messageDialogBoxService: MessageDialogBoxService;
    // MIGRATION: NavigationService removed, using Angular Router instead
    // navigationService: NavigationService;
    riSetupData : RiSetup;
    canEditAndIsActivePO: boolean;
    userCanEdit: boolean;
    shipIndex: number;
    shipLastIdx: number;
    canSave: boolean;
    activeNew: boolean;
    activeDelete: boolean;
    activeCancel: boolean;
    activeSave: boolean;
    canDelete: boolean;
    newInspRequired: boolean; 
    currentPoActiveStatus: boolean;
    activeStatusToggle: boolean;
    origPoLineNotes: string;
    UpdatePDData: PurchasingDetailUpdateResponseDTO;
    routeCodeList: GRouteCodeResponseDTO[];
    allAttachmentBarSettings: TipAttachmentBarComponent[];
    purchaseData: any;
    origPoLine: any;
    clauseValues: any[];
    sortedFilteredGpoLineList: PurchasingDetailListResponseDTO[];
    currentPOLine: any;
    newRouteCode: any;
    newPlanningStatus: any;
    poLineNoteAttachment: TipAttachmentBarComponent;
    poLineNoteAttachSettings: TipAttachmentSettings;
    navigationService: NavigationService;
  
    constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, protected router: Router, private activatedRoute: ActivatedRoute, navigationService: NavigationService) {
        this.angularDataService = angularDataService;
        this.navigationService = navigationService;
        this.messageDialogBoxService = messageDialogBoxService;
        // MIGRATION: Using Angular Router instead of UI-Router
        // this.navigationService = router;
        this.purchaseData = {};
        this.origPoLine = {};
        this.resetPurchaseDataFilters();
        this.purchaseData.activeStatus = true;
        this.poLineList = [];
        this.clauseList = [];
        this.clauseValues = [];
        this.sortedFilteredGpoLineList = [];
        this.opLineIndex = 0;
        this.currentPOLine = {};
        this.anyPurchaseOrders = false;
        this.anyCurrentShipments = false;
        this.massUpdateData = {};
        this.routeCodeList = [];
        this.unprocessedMassUpdateMessage = "";
        this.listLoaded = false;
        this.currentlyActive = true;
        this.multipleSelection = false;
        this.riPwAdmin = {};
        this.allAttachmentBarSettings = [];
        this.getPwAdmin();
        this.getRiSetupData();
    }
   
    getSiPwAdmin(params: pwAdminRequestDTO){
        return this.angularDataService.getSiPwAdmin(params).pipe(
            map(response => response.body)
        );
    }
    
    getSIConfig(params: SiCreateBeginRequestDTO){
        return this.angularDataService.getSIConfig(params).pipe(
            map(response => response.body)
        );
    }

    getPurchasingDetailList(params: PurchasingDetailListRequestDTO){
        return this.angularDataService.getPurchasingDetailList(params).pipe(
            map(response => response.body)
        );
    }
    
    getPurchasingDetailClauseList(params: PurchasingDetailClauseListRequestDTO){
        return this.angularDataService.getPurchasingDetailClauseList(params).pipe(
            map(response => response.body)
        );
    }

    getPurchasingDetail(params: PurchasingDetailRequestDTO) {
        return this.angularDataService.getPurchasingDetail(params).pipe(
            map(response => response.body)
        );
    }

    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(response => response.body)
        );
    }

    processMassUpdateResponse(params: PurchasingDetailMassUpdateRequestDTO) {
        return this.angularDataService.processMassUpdate(params).pipe(
            map(response => response.body)
        );
    }

    getRouteCodeListResponse(params: BaseRequestDTO) {
        return this.angularDataService.getRouteCodeList(params).pipe(
            map(response => response.body)
        );
    }

    objectIsEmpty(obj) {
        return (!obj || Object.keys(obj).length <= 0);
    }

    getPwAdmin() {
        let userData = this.angularDataService.getUser().getUserData();
        if (this.objectIsEmpty(this.riPwAdmin)) {
            let params: pwAdminRequestDTO = {
                "loginId":      userData.loginId,
                "businessUnit": userData.businessUnit
            };
            
            this.getSiPwAdmin(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('get pwadmin: ', data);
                    if (data.message) {
                        
                        let message = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        // MIGRATION: UI-Router stateService replaced with Angular Router
                    this.navigationService.navigate(['/error'], { data: message });
                    } else {
                        this.riPwAdmin = data.riPwAdmin;
                    }
                });
        }

    }

    getRiSetupData () {
        let userData = this.angularDataService.getUser().getUserData();
        let params: SiCreateBeginRequestDTO = {
            "businessUnit": userData.businessUnit
        };
        this.getSIConfig(params)
            .subscribe(result => {
                // TODO: Fix hlog usage - $log.info('Received: ', result);
                if (result.message) {
                    // MIGRATION: UI-Router stateService replaced with Angular Router
                    this.navigationService.navigate(['/error'], { data: result.message });
                } else {
                    this.riSetupData = result.riSetup;
                }
            });
    }

    AStatusToBoolean(val) {
        if (val == "A") {
            return true;
        } else {
            return false;
        }
    }

    BooleanToAStatus(val) {
        if (val) {
            return "A";
        } else {
            return "I";
        }
    }

    TFtoBoolean(val) {
        if ( val == "T" || val == "Y") {
            return true;
        } else {
            return false;
        }
    }

    BooleanToTF(val) {
        if (val == undefined) {
            return "";
        } else if ( val ) {
            return "T";
        } else {
            return "F";
        }
    }

    /** Convert string date into javascript object */
    frmtDateToDate(strDate, ignoreSeconds) {
        if (strDate) {
            let date = new Date(strDate);
            if (ignoreSeconds) {
                date.setSeconds(0);
            }
            return date;
        } else {
            return null;
        }
    }

     getPurchaseData() {
        let params: PurchasingDetailListRequestDTO = this.mapToQueryFields();
        let userData = this.angularDataService.getUser().getUserData();
        if (userData.restrictSupplier && userData.suppliers) {
            params.supplierSiteCodeMap = userData.supplierSiteCodeMap;
            params.manageSupplierBySiteCode = userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false;
        }

        this.getPurchasingDetailList(params).subscribe(async data => {
            let response = data;
            let message = response[0] ? response[0].message : null;
            let messageType = response[0] ? response[0].messageType : null;
            if (message && messageType != "INFO") {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                }
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {    
                 let promise = await this.loadPoLineList(message, data);
                 Promise.all(promise).then(() =>{
                    this.navigateToGridView();
                 })
            }
        });
    }

    loadPoLineList(message, data): Promise<any[]>{
       return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (message) {
                 this.messageDialogBoxService.show(this.lang()[message], MESSAGE_DIALOG_BOX.OK);
                }
                this.poLineList = data;
                this.listLoaded = true;
                resolve(this.poLineList);
        }, 1000);  
    });
    }

    getDefaultPurchaseData(userData) {
        let params: PurchasingDetailListRequestDTO = this.mapToQueryFields();
        params.supplierSiteCodeMap = userData.supplierSiteCodeMap;
        params.manageSupplierBySiteCode = userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false;
        this.poLineList = [];
        this.getPurchasingDetailList(params).subscribe(data => {
            let message = data[0].message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                }
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.poLineList = data;
                // TODO: Fix hlog usage - $log.info('poLineList-' + this.poLineList.length);
                // this.anyPurchaseOrders =  this.sortedFilteredGpoLineList.length > 1;
                // angular.element('#tabGridView').trigger('click');
            }
        });
    }

    getPurchaseLineClauseList() {
        let params: PurchasingDetailClauseListRequestDTO = this.getParamBase();
        this.getPurchasingDetailClauseList(params).subscribe(data => {
            //let message = data[0].message;
            if (data[0] && data[0].message) {
                if (data[0].message.indexOf("exception") >= 0) {
                    this.warningMessage = data[0].message;
                } else {
                    this.warningMessage = this.lang()[data[0].message] ? this.lang()[data[0].message] : data[0].message;
                }
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.clauseList = data;
                // TODO: Fix hlog usage - $log.info('getPurchaseLineClauseList-' + this.clauseList.length);
            }
        });
    }

    getPurchaseLineData(rowData) {
        let params: any = this.getParamBase();
        params.poNumber = rowData.poNumber;
        params.poLine = rowData.poLine;
        params.releaseNumber = rowData.releaseNumber;
        //params.shipmentNumber = rowData.shipmentNumber
        this.currentPOLine = rowData;
        this.newRouteCode = rowData.routeCode;
        this.newPlanningStatus = rowData.planningStatus;
        this.newInspRequired = this.TFtoBoolean(rowData.inspRequired);
        this.currentPoActiveStatus = this.AStatusToBoolean(rowData.rStatus);
        this.activeStatusToggle = (this.currentPoActiveStatus);
        this.canEditAndIsActivePO = this.userCanEdit && this.activeStatusToggle;
        // TODO: Fix hlog usage - $log.info('currentPOLine params', params);
        return this.getPurchasingDetail(params).pipe(map (data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                }
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.currentPOLine = lodash.extend(rowData, data);
                let promises = [];

                if (this.currentPOLine.purchaseNotesMtsn && this.currentPOLine.purchaseNotesMtsn != 0) {
                    promises.push(this.getSpecificRemarks(this.currentPOLine.purchaseNotesMtsn).pipe(map(dataRemarks => {
                        // TODO: Fix hlog usage - $log.info('current purchase notes data', dataRemarks);
                        this.currentPOLine.poLineNotes = dataRemarks.text;
                        this.origPoLineNotes = dataRemarks.text;
                    })));
                }

                if (this.currentPOLine.purchaseHeaderNotesMtsn && this.currentPOLine.purchaseHeaderNotesMtsn != 0) {
                    promises.push(this.getSpecificRemarks(this.currentPOLine.purchaseHeaderNotesMtsn).pipe(map(dataRemarks => {
                        // TODO: Fix hlog usage - $log.info('current purchase header notes data', dataRemarks);
                        this.currentPOLine.poHeaderNotes = dataRemarks.text;
                    })));
                }
                this.currentPOLine.isAttachmentRevised = 'F';

                return promises;
            }
        }));
    }

    getPurchasingDetailShipment(rowData){
        let params: any = this.getParamBase();
        params.poNumber = rowData.poNumber;
        params.poLine = rowData.poLine;
        params.releaseNumber = rowData.releaseNumber;
        //params.shipmentNumber = rowData.shipmentNumber
        this.currentPOLine = rowData;
        this.newRouteCode = rowData.routeCode;
        this.newPlanningStatus = rowData.planningStatus;
        this.newInspRequired = this.TFtoBoolean(rowData.inspRequired);
        this.currentPoActiveStatus = this.AStatusToBoolean(rowData.rStatus);
        this.activeStatusToggle = (this.currentPoActiveStatus);
        this.canEditAndIsActivePO = this.userCanEdit && this.activeStatusToggle;
        return this.angularDataService.getPurchasingDetailShipment(params).pipe(map(response => response.body));
    }

    getPurchasingDetailReceipts(rowData){
        let params: any = this.getParamBase();
        params.poNumber =  rowData.poNumber;
        params.poLine = rowData.poLine;
        params.releaseNumber = rowData.releaseNumber;
        this.currentPOLine = rowData;
        this.newRouteCode = rowData.routeCode;
        this.newPlanningStatus = rowData.planningStatus;
        this.newInspRequired = this.TFtoBoolean(rowData.inspRequired);
        this.currentPoActiveStatus = this.AStatusToBoolean(rowData.rStatus);
        this.activeStatusToggle = (this.currentPoActiveStatus);
        this.canEditAndIsActivePO = this.userCanEdit && this.activeStatusToggle;
        return this.angularDataService.getPurchasingDetailReceipts(params).pipe(map(response => response.body));
    }

    resetPurchaseDataFilters() {
        let userData = this.angularDataService.getUser().getUserData();
        this.purchaseData = {};
        //Main Page Variables
        this.purchaseData.poNumber = "";
        this.purchaseData.releaseNumber = "";
        this.purchaseData.poLine = "";
        //this.purchaseData.shipmentNumber = "";
        this.purchaseData.businessUnit = "";
        // Search Parameters
        this.purchaseData.poNumberSearch = "";
        this.purchaseData.poLineNumSearch = "";
        this.purchaseData.partNumSearch = "";
        this.purchaseData.releaseNumSearch = "";
        //this.purchaseData.shipNumSearch = "";
        this.purchaseData.altPartNumSearch = "";
        this.purchaseData.mfgPartNumSearch = "";
        this.purchaseData.supplierPartNumSearch = "";
        this.purchaseData.supplierSearch = userData.restrictSupplier || "";
        this.purchaseData.siteCodeSearch = userData.restrictSupplier ? userData.restrictSupplierSite : "";
        this.purchaseData.commodityCode = "";
        this.purchaseData.partFamily = "";
        this.purchaseData.partCriticalityCode = "";
        this.purchaseData.partGroup = "";
        this.purchaseData.routeCode = "";
        this.purchaseData.contractHeader = "";
        this.purchaseData.contractLineItem = "";
        this.purchaseData.priorityRating = "";
        this.purchaseData.planningStatus = "";
        this.purchaseData.dateScheduled = null;
        this.purchaseData.poLineStatus = "";
        this.purchaseData.dateOriginallyPromised = null;
        this.purchaseData.purchaseType = "";
        this.purchaseData.dateProcessed = null;
        this.purchaseData.transactionStatus = "";
        this.purchaseData.inspectionRequired = undefined;
        this.purchaseData.dateMrpNeeded = null;
        this.purchaseData.activeStatus = true;
    }

    dateToFrmtDate(dateObj) {
        if ( dateObj ) {
            let date = new Date( dateObj );
            let str = "" + ( date.getMonth() + 1 );
            let pad = "00";
            let month = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getDate();
            let day = pad.substring( 0, pad.length - str.length ) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring( 0, pad.length - str.length ) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring( 0, pad.length - str.length ) + str;
            let amOrPm = Number(hours) >= 12 ? ' pm' : ' am'; 
            let frmtDate = ( month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }

    mapToQueryFields() {
        let params: any = this.getParamBase();
        params.poNumber = this.purchaseData.poNumberSearch;
        params.poLine = this.purchaseData.poLineNumSearch;
        params.partNumber = this.purchaseData.partNumSearch;
        params.altPartNumber = this.purchaseData.altPartNumSearch;
        params.mfgPartNumber = this.purchaseData.mfgPartNumSearch;
        params.supplierPartNumber = this.purchaseData.supplierPartNumSearch;
        //if ( this.purchaseData.supplierSearch.length > 0 ) {
        params.supplier = [ this.purchaseData.supplierSearch ];
        //}
        params.siteCode = this.purchaseData.siteCodeSearch;
        params.partFamily = this.purchaseData.partFamily;
        params.partCriticalityCode = this.purchaseData.partCriticalityCode;
        params.commodityCode = this.purchaseData.commodityCode;
        params.partGroup = this.purchaseData.partGroup;
        params.routeCode = this.purchaseData.routeCode;
        params.dateScheduled = this.purchaseData.dateScheduled ? this.dateToFrmtDate(this.purchaseData.dateScheduled) : null;
        params.dateOriginallyPromised = this.purchaseData.dateOriginallyPromised ? this.dateToFrmtDate(this.purchaseData.dateOriginallyPromised) : null;
        params.dateProcessed = this.purchaseData.dateProcessed ? this.dateToFrmtDate(this.purchaseData.dateProcessed) : null;
        params.poLineStatus = this.purchaseData.poLineStatus;
        params.inspRequired = this.BooleanToTF(this.purchaseData.inspectionRequired);
        params.planningStatus = this.purchaseData.planningStatus;
        params.purchaseType = this.purchaseData.purchaseType;
        params.contractHeader = this.purchaseData.contractHeader;
        params.contractLineItem = this.purchaseData.contractLineItem;
        params.priorityRating = this.purchaseData.priorityRating;
        params.transactionStatus = this.purchaseData.transactionStatus;
        params.releaseNumber = this.purchaseData.releaseNumSearch;
        //params.shipmentNumber = this.purchaseData.shipNumSearch;
        params.dateMrpNeeded = this.purchaseData.dateMrpNeeded ? this.dateToFrmtDate(this.purchaseData.dateMrpNeeded) : null;
        return params;
    }

    getParamBase() {
        let userData = this.angularDataService.getUser().getUserData();
        let activeStatus = 'A';
        if (!this.purchaseData.activeStatus) {
            activeStatus = 'I';
        }
        this.currentlyActive = this.purchaseData.activeStatus;
        let params: any = {
            "loginId":            userData.loginId,
            "businessUnit":       userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "rStatus":            activeStatus
        };
        return params;
    }

    getSpecificRemarks(mtsn: number) {
        //Needs
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        let params: MemoRequestDTO = this.getParamBase();
        params.rStatus = 'A';
        params.moduleType = "RI";
        params.mtsn = mtsn;
        // TODO: Fix hlog usage - $log.info('getSpecificRemarks', params);
        return this.getMemo(params); //TODO
    }

    getClauseIDNotes(mtsn: number) {
        //Needs
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        let params: MemoRequestDTO = this.getParamBase();
        params.rStatus = 'A';
        params.moduleType = "RI";
        params.mtsn = mtsn;
        // TODO: Fix hlog usage - $log.info('getClauseIDNotes', params);
        return this.getMemo(params); 
    }

    getRIMemoText(mtsn: number) {
        //Needs
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        let params: MemoRequestDTO = this.getParamBase();
        params.rStatus = 'A';
        params.moduleType = "RI";
        params.mtsn = mtsn;
        return this.getMemo(params);
    }
    
    processMassUpdate(params) {
        this.unprocessedMassUpdateMessage = "";
        return this.processMassUpdateResponse(params).pipe(map(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                }
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.massUpdateData = data;
                this.poLineList = this.massUpdateData.purchasingDetailList;
                let preventedRecordsMessage = this.massUpdateData.preventedRecordsMessage;
                if (preventedRecordsMessage) {
                    //TODO: The message variable is populating ok, but the message does not display.
                    this.warningMessage = preventedRecordsMessage;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                }
            }
        }));
    }

    getRouteCodeList(params) {
        return this.getRouteCodeListResponse(params).pipe(map(data => {
            let message = data[0].message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                }
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.routeCodeList = data;
            }
        }));
    }

    processClauseDelete(params: PurchasingDetailClauseDeleteRequestDTO){
        return this.angularDataService.processClauseDelete(params).pipe(
            map(response => response.body)
        );
    }

    deleteClause(params) {
        let deleteClauseData = this.processClauseDelete(params).pipe(map(data => {
            let message = data.message;
            if (message) {
                this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
                return null;
            } else {
                return data;
            }
        }));
        return deleteClauseData;
    }
    
    processClauseInsert(params: PurchasingDetailClauseCreateRequestDTO){
        return this.angularDataService.processClauseInsert(params).pipe(
            map(response => response.body)
        );
    }
    
    createClause(params) {
        let createClauseData = this.processClauseInsert(params).pipe(map(data => {
            let message = data.message;
            if (message) {
                this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                return null;
            } else {
                return data;
            }
        }));
        return createClauseData;
    }

    updatePurchaseDetail(params: PurchasingDetailClauseCreateRequestDTO){
        return this.angularDataService.updatePurchaseDetail(params).pipe(
            map(response => response.body)
        );
    }

    updatePD(params) {
        if (this.userCanEdit ) {
            this.updatePurchaseDetail(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    }
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateDmWhereUsedList();
                    this.UpdatePDData = data;
                    this.currentPOLine.purchaseNotesMtsn = this.UpdatePDData.riPoLineItem.purchNotesMtsn;
                    this.currentPOLine.routeCode = this.newRouteCode;
                    this.currentPOLine.planningStatus = this.newPlanningStatus;
                    this.currentPOLine.inspRequired = this.BooleanToTF(this.newInspRequired);
                    this.currentPOLine.activeStatus = this.BooleanToAStatus(this.activeStatusToggle);
                    this.currentPOLine.rStatus = this.BooleanToAStatus(this.activeStatusToggle);
                    this.currentPOLine.revision = this.UpdatePDData.riPoLineItem.revision;
                    this.origPoLineNotes = this.currentPOLine.poLineNotes;
                    this.origPoLine = lodash.cloneDeep(this.currentPOLine);
                }
            });
        }
    }

    updateDmWhereUsedList(): void {
        if (this.poLineNoteAttachment) {
            const settings = this.poLineNoteAttachment.settings();
            this.poLineNoteAttachSettings = {
                ...settings,
                prevAttachGrp: settings.attachmentGrp,
                attachmentGrp: this.currentPOLine.attachmentGrp
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.poLineNoteAttachSettings],
                this.poLineNoteAttachment.attachmentService,
                this.poLineNoteAttachment.lang()
            );
        }
    }

    getMenuItemAccessMap(params) {
        return this.angularDataService.getMenuItemAccessMap(params).pipe(
            map(response => response.body));
    }

    deletePO(params: PurchasingDetailRequestDTO) {
        return this.angularDataService.deletePO(params).pipe(
            map(response => response.body));
    }

    getPoAuditTrail(params: PurchasingDetailRequestDTO) {
        return this.angularDataService.getPoAuditTrail(params).pipe(
            map(response => response.body));
    }

    reprocessPoLineItemRecords(params: PurchasingDetailMassUpdateRequestDTO) {
        return this.angularDataService.reprocessPoLineItemRecords(params).pipe(
            map(response => response.body));
    }

    reactivatePO(params: PurchasingDetailRequestDTO) {
        return this.angularDataService.reactivatePO(params).pipe(
            map(response => response.body));
    }

    getInspectionPlans(params: InspectionPlanRequestDTO) {
        return this.angularDataService.getInspectionPlans(params).pipe(
            map(response => response.body));
    }

    navigateToGridView() {
        // MIGRATION: UI-Router stateService replaced with Angular Router
        this.navigationService.navigate(['/app/suppliermanagement/purchasingdetail/gridview']);
    }

    getPoAuditTrailListGridColumns(lang) {
        let columns: Array<TipGridColumn> = [{
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang.ROUTE_CODE
            },
            {
				"id":	'purchasingDetailGrid1',
                "alignment": 'center',
                "dataField": 'planningStatus',
                "caption":   lang.PLANNING_STATUS
            },
            {
				"id":	'purchasingDetailGrid2',
                "alignment": 'center',
                "dataField": 'inspRequired',
                "caption":   lang.INSPECTION_REQUIRED
            },
            {
				"id":	'purchasingDetailGrid3',
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
				"id":	'purchasingDetailGrid4',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
				"id":	'purchasingDetailGrid5',
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang.DATE_REVISED
            }];
        return columns;
    }

    updateHeaderSection(rowData) {
        if(rowData) {
            this.opLineIndex = this.sortedFilteredGpoLineList.findIndex((row) => rowData && row.riPoLineItemPk == rowData.riPoLineItemPk);
            this.purchaseData.poNumber = rowData.poNumber;
            this.purchaseData.releaseNumber = rowData.releaseNumber;
            this.purchaseData.poLine = rowData.poLine;
            //this.gridViewService.purchaseData.shipmentNumber = rowData.shipmentNumber;
            this.purchaseData.businessUnit = rowData.businessUnit;
        }else {
            this.opLineIndex = -1;
           // this.purchaseData = {};
            this.purchaseData.poNumber = "";
            this.purchaseData.releaseNumer = null;
            this.purchaseData.poLine = "";
            this.purchaseData.businessUnit = "";
        }
    }
}
