// LINT_TAG B59D9DF2C958A68AAFA16B94032678EDA318FA645115A2426681938C9997B8E0
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { openSourceCreateModal } from '../sourceInspection/sourceCreate/sourceCreate.controller';
import lodash from 'lodash';
import { riMaintenanceCommonController } from './riMaintenanceCommon.controller';
import { ReceivingInspectionService } from './riMaintenance.service';
import { RiMaintenanceDomain } from './riMaintenance.domain';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { OnDestroy, OnInit } from '@angular/core';

export class RiMaintenance extends riMaintenanceCommonController implements OnInit,OnDestroy {

    domain:RiMaintenanceDomain;
    riMaintenanceService: ReceivingInspectionService;
    findFormLoaded:any;
    createInspOrigin:string;
    canCreateSiModule:boolean;
    userAcceptedWarnings:string[];
    validData:boolean;
    confirmMessage:string;
    constructor (public receivingInspectionService: ReceivingInspectionService, public riMaintenanceDomain: RiMaintenanceDomain, public tipSharedService: TipSharedService  ) {
        super("riMaintenance", receivingInspectionService, riMaintenanceDomain, tipSharedService);
        this.domain = riMaintenanceDomain;
        this.riMaintenanceService = receivingInspectionService;
    }
    ngOnInit(): void {
        super.onInit();
        this.findFormLoaded = {};
        this.domain.isScreenReadOnly = true;
        this.createInspOrigin = 'R';

        if (!this.domain.startMs) {
            this.domain.startMs = this.tipSharedService.angularDataService.getStartMs();
        }

        if (!this.vari) {
        this.initLanguage();
        }


      
        
        if (this.userData && this.userData.menuAccessMap["RIfrmRiRecord70"] && this.userData.menuAccessMap["RIfrmRiRecord70"].accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        }

        if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes('rimaintenance')) {
            this.clearSourceInspQueryCheckBox();
        }
        if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes('rimaintenancelist') || this.objectIsEmpty(this.domain.riSetup)) {
            this.riSetupData();
        }

        if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes('rimaintenancelist') || this.objectIsEmpty(this.domain.riPwAdmin)) {
            this.getPwAdmin();
        } else {
            this.canCreateSiModule = (this.domain.riPwAdmin && this.domain.riPwAdmin.recordSourceInsp == 'T');
        }

        this.subscribeToEventQueueService(this.domain, "UPDATE_LANG", (event) => {
            this.vari = this.dataService.returnLanguage();
        });



        this.domain.allAttachmentBarSettings = [];

        super.activate();
        //TODO: have to fix what will be the error message.
        this.validateUnAuthorizedMBUAccess("RIfrmRiRecord70","");
    
    }
    ngOnDestroy(): void {
        super.onDestroy();
        
    }

    riSetupData() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.riMaintenanceService.getSIConfig(params)
            .subscribe(result => {
                if (result.message) {
                    this.tipSharedService.uiRouter.stateService.go('error', {
                        "data": result.message
                    });
                } else {
                    this.domain.setRiSetup(result.riSetup);
                }
            });
    }

    getPwAdmin() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        return this.dataService.getSiPwAdmin(params)
            .then(data => {
                $log.info('get pwadmin: ', data);
                if (data.message) {
                    this.tipSharedService.uiRouter.stateService.go('error', {
                        "data": data.message
                    });
                } else {
                    this.domain.setRiPwAdmin(data.data.riPwAdmin);
                    this.canCreateSiModule = (this.domain.riPwAdmin && this.domain.riPwAdmin.recordSourceInsp == 'T');
                }
            });
    }

    checkNavigationValidity() {
        let tabs = [ "rimaintenanceidentification", "rimaintenancedatedetail", "rimaintenanceclausecode", "rimaintenancetraceablecodes" ];
        for (let tab of tabs) {
            if (super.getGoingToState().includes(tab)) {
                return true;
            }
        }
        return !this.domain.recordIsEdited;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    valueChanged() {
        this.domain.recordIsEdited = true;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (!this.checkNavigationValidity() || this.domain.subrecordIsEdited) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.openSaveCancelWarningModal();
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

    doFocus() {
        if (this.domain.focusId) { //set focus for validation.
            this.timeOut(() => {
                $('#' + this.domain.focusId + this.domain.suffixFocusId).focus();
                this.domain.focusId = "";
            }, 300);
        }
    }

    getSiteCode(supplier) {
        if (this.userData.restrictSupplier) {
            let siteCodeList = [];
            for (var i in this.userData.supplierSiteCodeMap[supplier]) {
                siteCodeList.push(this.userData.supplierSiteCodeMap[supplier][i]);
            }
            siteCodeList.sort();
            return siteCodeList;
        }
        return [];
    }

    isSerialized() {
        return this.domain.modifiedRiIdentRec.riRecord && (this.domain.modifiedRiIdentRec.riRecord.isSerialized == 'T' || this.domain.modifiedRiIdentRec.riRecord.isLotSerial == 'T');
    }

    isTraceable() {
        return this.isSerialized() || (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.isLotControlled == 'T');
    }

    createRecord() {
        if (!this.domain.isIdentificationTabEdited) {
            this.createInspOrigin = 'R';
            if (this.domain.riSetup.activateSrcInsp == 'T') {
                angular.element('#createRiModal').modal('show');
            } else {
                this.doCreateRecord();
            }
        }
    }

    doCreateRecord() {
        if (this.createInspOrigin != 'S') {
            this.tipSharedService.uiRouter.stateService.go('app.rimaintenance.rimaintenanceidentification', { "createNewRecord": true, "createInspOrigin": this.createInspOrigin }, { "reload": true });
        } else {
            this.findFormLoaded.tipsourcecreate = true;
            this.timeout(() => {
                openSourceCreateModal(this);
            }, 0);
        }
    }

    siCreateCallback (data) {
        this.findFormLoaded.tipsourcecreate = false;
        this.domain.currentSelectedRI = { "risn": data.risn };
        this.initializeRiRecord().then(() => {
            this.tipSharedService.uiRouter.stateService.go('app.rimaintenance.rimaintenanceidentification', {});
        });
    }

    fillArray(src, dest) {
        dest.splice(0, dest.length, ...src);
    }

    saveRITransactList(serialOnly = false, deleteMissing = true) {
        return new Promise((resolve, reject) => {
            let params = {
                "serialOnly":           !!serialOnly,
                "businessUnit":         this.domain.modifiedRiIdentRec.riRecord.businessUnit,
                "risn":                 this.domain.modifiedRiIdentRec.riRecord.risn,
                "transactList":         this.transactList,
                "userAcceptedWarnings": this.userAcceptedWarnings ? this.userAcceptedWarnings : [],
                "deleteMissing":        deleteMissing
            };
            this.riMaintenanceService.saveRITransactList(params).subscribe(data => {
                if (data.message) {
                    return this.handleTransactListValidation(data.message, serialOnly).then(res => {
                        res.yes = true;
                        resolve(res);
                    }).catch(err => reject(err));
                } else {
                    this.fillArray(data.transactList, this.domain.modifiedRiIdentRec.transactList);
                    resolve(data);
                }
            });
        });
    }

    // Transaction Validation part

    handleTransactListValidation(message, serialOnly) {
        return new Promise((resolve, reject) => {
            let errors;
            let isJson = true;
            try {
                errors = JSON.parse(message);
            } catch (e) {
                isJson = false;
            }
            if (message.indexOf("exception") >= 0 || !isJson) {
                if (this.vari[0][message]) {
                    this.warningMessage = this.vari[0][message];
                } else {
                    this.warningMessage = message;
                }
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        reject(response);
                    }
                });
            } else {
                this.validData = true;
                this.domain.savedDataConfirmMsgs = [];
                this.userAcceptedWarnings = [];

                let str = "";
                let errorMsg = "";
                let ekey = "";
                let dkey = "";

                Object.keys(errors).forEach(key => {
                    let valType = errors[key][0];
                    if (valType == 'V' || valType == 'N') {
                        this.validData = false;
                        ekey = errors[key][1];
                        str = this.vari[0][ekey];
                        dkey = key;
                        errorMsg += (str.replace("%1%", this.vari[0][dkey]) + '\n');
                    } else {
                        ekey = errors[key][1];
                        let pair = [ key, ekey ];
                        this.domain.savedDataConfirmMsgs.push(pair);
                    }
                });

                if (!this.validData) {
                    // If there are Errors, user cannot continue.
                    this.domain.savedDataConfirmMsgs = [];
                    this.warningMessage = errorMsg;
                    this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                            reject(response);
                        }
                    });
                } else {
                    // If there are Warnings, user must accept them to continue
                    if (this.domain.savedDataConfirmMsgs.length != 0) {
                        this.showNextTransactionWarningMessage(serialOnly).then(res => resolve(res)).catch(err => reject(err));
                    } else {
                        //have to check.
                        resolve("");
                    }
                }
            }
        });
    }

    showNextTransactionWarningMessage(serialOnly) {
        return new Promise((resolve, reject) => {
            if (this.domain.savedDataConfirmMsgs.length) {
                let key = this.domain.savedDataConfirmMsgs[0][0];
                let ekey = this.domain.savedDataConfirmMsgs[0][1];
                let dkey = key;

                this.domain.focusId = key;
                let createWarningMessage = this.vari[0][ekey];
                createWarningMessage = createWarningMessage.replace("%1%", this.vari[0][dkey]);
                this.confirmMessage = createWarningMessage;
                this.tipSharedService.messageDialogBoxAngularService.show(this.confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                        reject(response);
                    } else {
                        this.userAcceptedWarnings.push(this.domain.focusId);
                        this.showNextTransactionWarningMessage(serialOnly).then(res => resolve(res)).catch(err => reject(err));
                    }
                });
            } else {
                this.saveFunction(serialOnly).then(res => resolve(res)).catch(err => reject(err));
            }
        });
    }

    isTraceControlled() {
        if (!this.domain.currentSelectedRI) return false;
        return this.domain.currentSelectedRI.isSerialized == 'T' || this.domain.currentSelectedRI.isLotControlled == 'T';
    }

    initializeRiRecord() {
        this.domain.isFieldsReadOnly = !this.domain.recordNew && (this.domain.isScreenReadOnly || (this.objectIsEmpty(this.domain.riIdentRec) && this.objectIsEmpty(this.domain.riIdentRec.riRecord)));
        this.domain.recordNew = false;
        let params = {};
        if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn) {
            params.risn = this.domain.currentSelectedRI.risn;
            params.businessUnit = this.userData.businessUnit;
            return this.$q((resolve, reject) => {
                this.riMaintenanceService.getRIIdent(params).then(data => {
                    $log.info("getRIIdent results: ", data);
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element('#warningMessRiIdent').modal('show');
                        reject([]);
                    } else {
                        this.initializeRiRecordWithData(data);
                        resolve([]);
                    }
                });
            });
        }
    }

    initializeRiRecordWithData(data) {
        if (this.domain.riMaintenanceListData) {
            let index = this.domain.riMaintenanceListData.findIndex(element => element.risn === data.riRecord.risn);
            if (index >= 0) {
                lodash.merge(this.domain.riMaintenanceListData[index], data.riRecord);
                this.domain.currentSelectedRI = this.domain.riMaintenanceListData[index];
            }
        }
        data.riRecord.dateRec = data.riRecord.dateRec ? new Date(data.riRecord.dateRec) : null;
        data.riRecord.dateInsp = data.riRecord.dateInsp ? new Date(data.riRecord.dateInsp) : null;
        data.riRecord.dateCompleted = data.riRecord.dateCompleted ? new Date(data.riRecord.dateCompleted) : null;
        data.riRecord.dueDate = data.riRecord.dueDate ? new Date(data.riRecord.dueDate) : null;
        data.riRecord.srcDateInserted = data.riRecord.srcDateInserted ? new Date(data.riRecord.srcDateInserted) : null;
        data.riRecord.dateSourceInspDue = data.riRecord.dateSourceInspDue ? new Date(data.riRecord.dateSourceInspDue) : null;
        data.riRecord.dateCreated = data.riRecord.dateCreated ? new Date(data.riRecord.dateCreated) : null;

        data.trace = {
            "serialFromHost":    false,
            "lotFromHost":       false,
            "dateFromHost":      false,
            "heatFromHost":      false,
            "traceFromHost":     false,
            "systemLotFromHost": false,
            "defaultDateCode":   null,
            "defaultLotCode":    null,
            "defaultHeatCode":   null
        };

        if (data.riRecord.traceFromHost) {
            for (let part of data.riRecord.traceFromHost.split(',')) {
                if (part == 'SERIAL') {
                    data.trace.serialFromHost = true;
                } else if (part == 'LOT') {
                    data.trace.lotFromHost = true;
                } else if (part == 'DATE') {
                    data.trace.dateFromHost = true;
                } else if (part == 'HEAT') {
                    data.trace.heatFromHost = true;
                } else if (part == 'TRACE') {
                    data.trace.traceFromHost = true;
                } else if (part == 'SYSTEM') {
                    data.trace.systemLotFromHost = true;
                }
            }
        }
        this.domain.riIdentRec = data;
        if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
            this.domain.riIdentRec.calculatedShelfLifeExpirationDate = new Date(this.domain.riIdentRec.calculatedShelfLifeExpirationDate);
        }
        this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
        this.loadRiComment();
        this.scope.$broadcast('RI_MAINTENANCE_RECORD_CHANGED');
    }

    loadRiComment() {
        let memoTextReqDto = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         this.domain.modifiedRiIdentRec.riRecord.auditCommentsMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            this.dataService.getMemoText(memoTextReqDto)
                .then(data => {
                    if (data.data && data.data.text !== null && data.data.text !== "") {
                        this.domain.modifiedRiIdentRec.riRecord.riComment = data.data.text;
                        this.domain.riCommentOld = data.data.text;
                    }
                });
        }
    }

    clearSourceInspQueryCheckBox() {
        this.domain.queryCheckBoxData.waitingSourceInspection = false;
        this.domain.queryCheckBoxData.startedSourceInspection = false;
        this.domain.queryCheckBoxData.completedSourceInspection = false;
    }

    getInspStatus() {
        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
            return this.domain.modifiedRiIdentRec.riRecord.inspStatus;
        } else if (this.domain.currentSelectedRI) {
            return this.domain.currentSelectedRI.inspStatus;
        } else {
            return null;
        }
    }
}
