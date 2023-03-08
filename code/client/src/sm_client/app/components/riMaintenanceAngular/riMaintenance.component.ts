// LINT_TAG B59D9DF2C958A68AAFA16B94032678EDA318FA645115A2426681938C9997B8E0
'use strict';
import $log from 'hlog';
// import { openSourceCreateModal } from '../sourceInspection/sourceCreate/sourceCreate.controller';
import lodash from 'lodash';
import { riMaintenanceCommonController } from './riMaintenanceCommon.controller';
import { ReceivingInspectionService } from './riMaintenance.service';
import { RiMaintenanceDomain } from './riMaintenance.domain';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { WarehouseFindFormComponent } from '../common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { PartNumberFindFormComponent } from '../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PartGroupFindFormComponent } from '../common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { CommodityFindFormComponent } from '../common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { SupplierFindFormComponent } from '../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ManufacturerFindFormComponent } from '../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { CustomerFindFormComponent } from '../common/findFormAngular/customerFindForm/customerFindForm.component';
import { PartFamilyFindFormComponent } from '../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component';
@Component({
	selector: 'ri-Maintenance-Component',
	templateUrl: './riMaintenance.html'
  })
export class RiMaintenanceComponent extends riMaintenanceCommonController implements OnInit,OnDestroy {

    domain:RiMaintenanceDomain;
    riMaintenanceService: ReceivingInspectionService;
    findFormLoaded:any;
    createInspOrigin:string;
    canCreateSiModule:boolean;
    userAcceptedWarnings:string[];
    validData:boolean;
    confirmMessage:string;
    transactList:any[];
    warehouseFindForm = new LazyLoadedChildHelper<WarehouseFindFormComponent>();
    @ViewChild(WarehouseFindFormComponent) set WarehouseFindFormInit(e: WarehouseFindFormComponent) {
        this.warehouseFindForm.componentSetter(e);
    }

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set PartNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    CommodityFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    @ViewChild(CommodityFindFormComponent) set PartGroupFindFormInit(e: CommodityFindFormComponent) {
        this.CommodityFindForm.componentSetter(e);
    }

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set SupplierFindFormInit(e: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(e);
    }

    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    @ViewChild(ManufacturerFindFormComponent) set ManufacturerFindFormInit(e: ManufacturerFindFormComponent) {
        this.manufacturerFindForm.componentSetter(e);
    }

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set CustomerFindFormInit(e: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(e);
    }

    partFamilyFindForm = new LazyLoadedChildHelper<PartFamilyFindFormComponent>();
    @ViewChild(PartFamilyFindFormComponent) set PartFamilyFindFormInit(e: PartFamilyFindFormComponent) {
        this.partFamilyFindForm.componentSetter(e);
    }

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

    prevRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1 && this.domain.currentRIIndex > 0) {
            this.domain.currentRIIndex--;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

    nextRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1 && this.domain.currentRIIndex < this.domain.currentRiMaintenanceGridResults.length - 1) {
            this.domain.currentRIIndex++;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

    firstRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1) {
            this.domain.currentRIIndex = 0;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

    lastRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1) {
            this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.length - 1;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

   

    allowFirst() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != 0 && this.domain.currentRiMaintenanceGridResults.length;
    }

    allowPrev() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != 0 && this.domain.currentRiMaintenanceGridResults.length;
    }

    allowNext() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != this.domain.currentRiMaintenanceGridResults.length - 1 && this.domain.currentRiMaintenanceGridResults.length;
    }

    allowLast() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != this.domain.currentRiMaintenanceGridResults.length - 1 && this.domain.currentRiMaintenanceGridResults.length;
    }

    canSave() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }

    canCancel() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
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
            //TODO: have to fix going to state
            // if (super.getGoingToState().includes(tab)) {
            //     return true;
            // }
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

    cleanup(eventType, transitionInfo) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
               // $log.info("goingtostate=", super.getGoingToState());
                if (!this.checkNavigationValidity() || this.domain.subrecordIsEdited) {
                    transitionInfo.preventDefault();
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
                //TODO: should migrate 
                //angular.element('#createRiModal').modal('show');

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
            setTimeout(() => {
                // openSourceCreateModal(this);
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
                        //TODO have to migrate
                        //res.yes = true;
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
                        //TODO: have to fix pair
                        //this.domain.savedDataConfirmMsgs.push(pair);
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
                //TODO: this function is not available
                //this.saveFunction(serialOnly).then(res => resolve(res)).catch(err => reject(err));
            }
        });
    }

    isTraceControlled() {
        if (!this.domain.currentSelectedRI) return false;
        return this.domain.currentSelectedRI.isSerialized == 'T' || this.domain.currentSelectedRI.isLotControlled == 'T';
    }

    

   

    

    clearSourceInspQueryCheckBox() {
        this.domain.queryCheckBoxData.waitingSourceInspection = false;
        this.domain.queryCheckBoxData.startedSourceInspection = false;
        this.domain.queryCheckBoxData.completedSourceInspection = false;
    }

   
}


