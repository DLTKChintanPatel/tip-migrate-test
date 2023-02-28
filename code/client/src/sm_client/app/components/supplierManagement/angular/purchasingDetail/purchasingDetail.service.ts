import { map } from 'rxjs/operators';
import $log from 'hlog';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { MessageDialogBoxAngularService } from '../../../messageDialogBoxAngular/messageDialogBoxAngular.service';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { UIRouter } from '@uirouter/core';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { RiPwadmin } from 'src/sm_client/app/common/dataservice/domain/riPwadmin.model';
import { SiCreateBeginRequestDTO } from 'src/sm_client/app/common/dataservice/dto/siCreateBeginRequestDTO.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { PurchasingDetailListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailListRequestDTO.model';
import { PurchasingDetailListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailListResponseDTO.model';
import { PurchasingDetailClauseListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailClauseListResponseDTO.model';
import { PurchasingDetailClauseListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailClauseListRequestDTO.model';
import lodash from 'lodash';
import { PurchasingDetailRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { PurchasingDetailMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailMassUpdateRequestDTO.model';
import { PurchasingDetailMassUpdateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailMassUpdateResponseDTO.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { PurchasingDetailClauseDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailClauseDeleteRequestDTO.model';
import { PurchasingDetailClauseCreateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailClauseCreateRequestDTO.model';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { InspectionPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/inspectionPlanRequestDTO.model';
import { GRouteCodeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gRouteCodeResponseDTO.model';
import { PurchasingDetailUpdateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailUpdateResponseDTO.model';
import { TipAttachmentBarComponent } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

@Injectable({
    providedIn: 'root',
})

export class PurchasingDetailService {
    angularDataService: AngularDataService;
    dataService: DataService
    shipFirst: boolean;
    shipPrev: boolean;
    shipPref: boolean; //TODO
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
    vari: any[];
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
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
    purchaseData: any;
    origPoLine: any;
    clauseValues: any[];
    sortedFilteredGpoLineList: any[];
    currentPOLine: any;
    allAttachmentBarSettings: TipAttachmentBarComponent[];
    newRouteCode: any;
    newPlanningStatus: any; 
  

    constructor(angularDataService: AngularDataService, dataService: DataService, messageDialogBoxAngularService: MessageDialogBoxAngularService, uiRouter: UIRouter) {
        this.angularDataService = angularDataService;
        this.dataService = dataService;
        this.vari = this.dataService.languageObject;
        this.messageDialogBoxAngularService = messageDialogBoxAngularService;
        this.uiRouter = uiRouter;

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
   
   //response SiPwAdminResponseDTO
    getSiPwAdmin(params: pwAdminRequestDTO){
        return this.angularDataService.getSiPwAdmin(params).pipe(
            map(response => response.body)
        );
    }
    
    //response SiCreateBeginResponseDTO
    getSIConfig(params: SiCreateBeginRequestDTO){
        return this.angularDataService.getSIConfig(params).pipe(
            map(response => response.body)
        );
    }

    //response PurchasingDetailListResponseDTO[]
    getPurchasingDetailList(params: PurchasingDetailListRequestDTO){
        return this.angularDataService.getPurchasingDetailList(params).pipe(
            map(response => response.body)
        );
    }
    
    //response PurchasingDetailClauseListResponseDTO[]
    getPurchasingDetailClauseList(params: PurchasingDetailClauseListRequestDTO){
        return this.angularDataService.getPurchasingDetailClauseList(params).pipe(
            map(response => response.body)
        );
    }

    //response PurchasingDetailResponseDTO
    getPurchasingDetail(params: PurchasingDetailRequestDTO) {
        return this.angularDataService.getPurchasingDetail(params).pipe(
            map(response => response.body)
        );
    }

    //response MemoResponseDTO
    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(response => response.body)
        );
    }

    //response PurchasingDetailMassUpdateResponseDTO
    processMassUpdateResponse(params: PurchasingDetailMassUpdateRequestDTO) {
        return this.angularDataService.processMassUpdate(params).pipe(
            map(response => response.body)
        );
    }

    //response GRouteCodeResponseDTO[]
    getRouteCodeListResponse(params: BaseRequestDTO) {
        return this.angularDataService.getRouteCodeList(params).pipe(
            map(response => response.body)
        );
    }

    objectIsEmpty(obj) {
        return (!obj || Object.keys(obj).length <= 0);
    }

    getPwAdmin() {
        let userData = this.dataService.getUser().getUserData();
        if (this.objectIsEmpty(this.riPwAdmin)) {
            let params: pwAdminRequestDTO = {
                "loginId":      userData.loginId,
                "businessUnit": userData.businessUnit
            };
            
            //return this.dataService.getSiPwAdmin(params)
            this.getSiPwAdmin(params)
                .subscribe(data => {
                    $log.info('get pwadmin: ', data);
                    if (data.message) {
                        // if (this.vari) {
                        //     this.vari = this.dataService.returnLanguage();
                        // }
                        // this.$state.go('error', {
                        //     "data": this.vari[0][data.message]
                        // });
                        let message = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.uiRouter.stateService.go('error', { "data": message });
                    } else {
                        this.riPwAdmin = data.riPwAdmin;
                    }
                });
        }

    }

    getRiSetupData () {
        let userData = this.dataService.getUser().getUserData();
        let params: SiCreateBeginRequestDTO = {
            "businessUnit": userData.businessUnit
        };
        this.getSIConfig(params)
            .subscribe(result => {
                $log.info('Received: ', result);
                if (result.message) {
                    //this.$state.go('error', { "data": result.data.message });
                    this.uiRouter.stateService.go('error', { "data": result.message });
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
        let userData = this.dataService.getUser().getUserData();
        if (userData.restrictSupplier && userData.suppliers) {
            params.supplierSiteCodeMap = userData.supplierSiteCodeMap;
            params.manageSupplierBySiteCode = userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false;
        }
        //this.poLineList = this.dataService.getPurchasingDetailList(params).then(data => {
        this.getPurchasingDetailList(params).subscribe(data => {
            let response = data;
            let message = response[0] ? response[0].message : null;
            let messageType = response[0] ? response[0].messageType : null;
            if (message && messageType != "INFO") {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                }
                this.poLineList = data;
                this.listLoaded = true;
                //angular.element('#tabGridView').trigger('click');
                let element:HTMLElement = document.getElementById('tabGridView') as HTMLElement;
                element.click();
                // this.anyPurchaseOrders =  this.sortedFilteredGpoLineList.length > 1;
            }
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
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.poLineList = data;
                $log.info('poLineList-' + this.poLineList.length);
                // this.anyPurchaseOrders =  this.sortedFilteredGpoLineList.length > 1;
                // angular.element('#tabGridView').trigger('click');
            }
        });
    }

    getPurchaseLineClauseList() {
        let params: PurchasingDetailClauseListRequestDTO = this.getParamBase();
        // return this.dataService.getPurchasingDetailClauseList(params).then(data => {
        this.getPurchasingDetailClauseList(params).subscribe(data => {
            let message = data[0].message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.clauseList = data;
                $log.info('getPurchaseLineClauseList-' + this.clauseList.length);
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

        $log.info('currentPOLine params', params);
        //return this.dataService.getPurchasingDetail(params).then(data => {
        return this.getPurchasingDetail(params).pipe(map (data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.currentPOLine = lodash.extend(rowData, data);

                if (this.currentPOLine.shipments) {
                    this.shipLastIdx = this.currentPOLine.shipments.length - 1;
                    $log.info("shipLastIdx: " + this.shipLastIdx);
                    this.shipIndex = 0;
                    this.shipFirst = false;
                    this.shipPref = false; //TODO
                    if (this.shipLastIdx > 0) {
                        this.shipNext = true;
                        this.shipLast = true;
                    } else {
                        this.shipNext = false;
                        this.shipLast = false;
                    }
                }

                //TODO
                let promises = [];
                //TODO
                if (this.currentPOLine.purchaseNotesMtsn && this.currentPOLine.purchaseNotesMtsn != 0) {
                    promises.push(this.getSpecificRemarks(this.currentPOLine.purchaseNotesMtsn).pipe(map(dataRemarks => {
                        $log.info('current purchase notes data', dataRemarks);
                        this.currentPOLine.poLineNotes = dataRemarks.text;
                        this.origPoLineNotes = dataRemarks.text;
                    })));
                }
                //TODO
                if (this.currentPOLine.purchaseHeaderNotesMtsn && this.currentPOLine.purchaseHeaderNotesMtsn != 0) {
                    promises.push(this.getSpecificRemarks(this.currentPOLine.purchaseHeaderNotesMtsn).pipe(map(dataRemarks => {
                        $log.info('current purchase header notes data', dataRemarks);
                        this.currentPOLine.poHeaderNotes = dataRemarks.text;
                    })));
                }
                this.currentPOLine.isAttachmentRevised = 'F';
                //return Promise.all(promises);
                return promises;
            }
        }));
    }

    resetPurchaseDataFilters() {
        let userData = this.dataService.getUser().getUserData();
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
            let amOrPm = Number(hours) >= 12 ? ' pm' : ' am'; //TODO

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
        let userData = this.dataService.getUser().getUserData();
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
        $log.info('getSpecificRemarks', params);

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
        $log.info('getClauseIDNotes', params);

        return this.getMemo(params); //TODO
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
        //this.MassUpdateData = this.dataService.processMassUpdate(params).then(data => {
        return this.processMassUpdateResponse(params).pipe(map(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.massUpdateData = data;
                this.poLineList = this.massUpdateData.purchasingDetailList;
                let preventedRecordsMessage = this.massUpdateData.preventedRecordsMessage;
                if (preventedRecordsMessage) {
                    //TODO: The message variable is populating ok, but the message does not display.
                    this.warningMessage = preventedRecordsMessage;
                    this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                }
            }
        }));
        //return this.MassUpdateData;
    }

   //TODO
    getRouteCodeList(params) {
        return this.getRouteCodeListResponse(params).pipe(map(data => {
            let message = data[0].message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.routeCodeList = data;
            }
        }));
    }

       //PurchasingDetailClauseDeleteResponseDTO
    processClauseDelete(params: PurchasingDetailClauseDeleteRequestDTO){
        return this.angularDataService.processClauseDelete(params).pipe(
            map(response => response.body)
        );
    }

    deleteClause(params) {
        let deleteClauseData = this.processClauseDelete(params).pipe(map(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                return null;
            } else {
                return data;
            }
        }));
        return deleteClauseData;
    }
    
    //PurchasingDetailClauseCreateResponseDTO>
    processClauseInsert(params: PurchasingDetailClauseCreateRequestDTO){
        return this.angularDataService.processClauseInsert(params).pipe(
            map(response => response.body)
        );
    }
    

    createClause(params) {
        let createClauseData = this.processClauseInsert(params).pipe(map(data => {
            let message = data.message;
            if (message) {
                // if (message.indexOf("exception") >= 0) {
                //     this.warningMessage = message;
                // } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                // }
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                return null;
            } else {
                return data;
            }
        }));
        return createClauseData;
    }

    //PurchasingDetailUpdateResponseDTO
    updatePurchaseDetail(params: PurchasingDetailClauseCreateRequestDTO){
        return this.angularDataService.updatePurchaseDetail(params).pipe(
            map(response => response.body)
        );
    }

    updatePD(params) {
        if ( this.userCanEdit ) {
            this.updatePurchaseDetail(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    }
                    this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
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
        // return this.UpdatePDData; //No use
    }

    getMenuItemAccessMap(params) {
        return this.angularDataService.getMenuItemAccessMap(params).pipe(
            map(response => response.body));
    }

    //BaseDTO
    deletePO(params: PurchasingDetailRequestDTO) {
        return this.angularDataService.deletePO(params).pipe(
            map(response => response.body));
    }

   //PurchasingDetailAuditTrailResponseDTO
    getPoAuditTrail(params: PurchasingDetailRequestDTO) {
        return this.angularDataService.getPoAuditTrail(params).pipe(
            map(response => response.body));
    }

    //PurchasingDetailMassUpdateResponseDTO>
    reprocessPoLineItemRecords(params: PurchasingDetailMassUpdateRequestDTO) {
        return this.angularDataService.reprocessPoLineItemRecords(params).pipe(
            map(response => response.body));
    }

    //BaseDTO>
    reactivatePO(params: PurchasingDetailRequestDTO) {
        return this.angularDataService.reactivatePO(params).pipe(
            map(response => response.body));
    }

    //InspectionPlanResponseDTO
    getInspectionPlans(params: InspectionPlanRequestDTO) {
        return this.angularDataService.getInspectionPlans(params).pipe(
            map(response => response.body));
    }


    getPoAuditTrailListGridColumns(lang) {
        let columns: Array<TipGridColumn> = [{
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang.ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'planningStatus',
                "caption":   lang.PLANNING_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'inspRequired',
                "caption":   lang.INSPECTION_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang.DATE_REVISED
            },
        ];
        return columns;
    }

}