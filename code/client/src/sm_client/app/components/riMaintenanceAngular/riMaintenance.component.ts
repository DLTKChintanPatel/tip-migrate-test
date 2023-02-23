// LINT_TAG B59D9DF2C958A68AAFA16B94032678EDA318FA645115A2426681938C9997B8E0
'use strict';
import $log from 'hlog';
import { openSourceCreateModal } from '../sourceInspection/sourceCreate/sourceCreate.controller';
import lodash from 'lodash';
import { RiMaintenanceCommonController } from './riMaintenanceCommon.controller';
import { ReceivingMaintenanceService } from './riMaintenance.service';
import { RiMaintenanceDomain } from './riMaintenance.domain';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { WarehouseFindFormComponent } from '../common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { PartNumberFindFormComponent } from '../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PartGroupFindFormComponent } from '../common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { CommodityFindFormComponent } from '../common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { SupplierFindFormComponent } from '../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ManufacturerFindFormComponent } from '../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { CustomerFindFormComponent } from '../common/findFormAngular/customerFindForm/customerFindForm.component';
import { PartFamilyFindFormComponent } from '../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component';
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import { TipAttachmentBarComponent } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { CleanUpEvents, StateTransitionInfo } from '../baseComponent.controller';
@Component({
	selector: 'ri-Maintenance-Component',
	templateUrl: './riMaintenance.html'
  })
export class RiMaintenanceComponent extends RiMaintenanceCommonController implements OnInit,OnDestroy, AfterViewInit  {

    riMaintenanceService: ReceivingMaintenanceService;
    findFormLoaded:any;
    createInspOrigin:string;
    canCreateSiModule:boolean;
    userAcceptedWarnings:string[];
    validData:boolean;
    confirmMessage:string;
    transactList:any[];
  
    @ViewChild(WarehouseFindFormComponent) set WarehouseFindFormInit(e: WarehouseFindFormComponent) {
        this.domain.warehouseFindForm.componentSetter(e);
    }


    @ViewChild(PartNumberFindFormComponent) set PartNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.domain.partNumberFindForm.componentSetter(e);
    }


    @ViewChild(CommodityFindFormComponent) set CommodityFindFormInit(e: CommodityFindFormComponent) {
        this.domain.commodityFindForm.componentSetter(e);
    }

   
    @ViewChild(SupplierFindFormComponent) set SupplierFindFormInit(e: SupplierFindFormComponent) {
        this.domain.supplierFindForm.componentSetter(e);
    }


    @ViewChild(ManufacturerFindFormComponent) set ManufacturerFindFormInit(e: ManufacturerFindFormComponent) {
        this.domain.manufacturerFindForm.componentSetter(e);
    }

     
    @ViewChild(CustomerFindFormComponent) set CustomerFindFormInit(e: CustomerFindFormComponent) {
        this.domain.customerFindForm.componentSetter(e);
    }


    @ViewChild(PartFamilyFindFormComponent) set PartFamilyFindFormInit(e: PartFamilyFindFormComponent) {
        this.domain.partFamilyFindForm.componentSetter(e);
    }
   
    @ViewChild(PartGroupFindFormComponent) set PartGroupFindFormInit(e: PartGroupFindFormComponent) {
        this.domain.partGroupFindForm.componentSetter(e);
    }

    @ViewChild('createRiModal', { static: false }) createRiModal: ElementRef;
    @ViewChild('keyDataGrid') keyDataGrid: GridComponent;
    @ViewChild('RIPurchasingDetailsGrid') RIPurchasingDetailsGrid: GridComponent;
    @ViewChild('riconfirmmodal', { static: false }) riconfirmmodal: ElementRef;
    @ViewChild('riinspwarningmodal', { static: false }) riinspwarningmodal: ElementRef;
    @ViewChild('previewCriteria', { static: false }) previewCriteriamodal: ElementRef;
    @ViewChild('modifyKeyDataModal', { static: false }) modifyKeyDataModal: ElementRef;
    @ViewChild('purchasingDetails', { static: false }) purchasingDetails: ElementRef;
    @ViewChild("poLineTextAttachment") poLineTextAttachment: TipAttachmentBarComponent;
    @ViewChild("poLineTextHtmlEditor") poLineTextHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("poLineHeaderAttachment") poLineHeaderTextAttachment: TipAttachmentBarComponent;
    @ViewChild("poLineHeaderTextHtmlEditor") poLineHeaderTextHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("clauseIdNotesTextAttachment") clauseIdNotesTextAttachment: TipAttachmentBarComponent;
    @ViewChild("clauseIdNotesTextHtmlEditor") clauseIdNotesTextHtmlEditorComponent: DxHtmlEditorComponent;
    constructor (public receivingMaintenanceService: ReceivingMaintenanceService, public domain: RiMaintenanceDomain, public tipSharedService: TipSharedService  ) {
        super("riMaintenance", receivingMaintenanceService, domain, tipSharedService);
        this.riMaintenanceService = receivingMaintenanceService;
    }
    ngAfterViewInit(): void {
        this.domain.riconfirmmodal = this.riconfirmmodal;
        this.domain.previewCriteriamodal = this.previewCriteriamodal;
        this.domain.modifyKeyDataModal = this.modifyKeyDataModal;
        this.domain.purchasingDetails = this.purchasingDetails;
        this.domain.poLineTextAttachment = this.poLineTextAttachment;
        this.domain.poLineTextHtmlEditorComponent = this.poLineTextHtmlEditorComponent;
        this.domain.poLineHeaderTextAttachment = this.poLineHeaderTextAttachment;
        this.domain.poLineHeaderTextHtmlEditorComponent = this.poLineHeaderTextHtmlEditorComponent;
        this.domain.clauseIdNotesTextAttachment = this.clauseIdNotesTextAttachment;
        this.domain.clauseIdNotesTextHtmlEditorComponent = this.clauseIdNotesTextHtmlEditorComponent;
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

        if (!this.tipSharedService.stateInfoService.stateInfo?.previousState.includes('rimaintenance')) {
            this.clearSourceInspQueryCheckBox();
        }
        if (this.tipSharedService.uiRouter.globals.current.name.includes('rimaintenancelist') || this.objectIsEmpty(this.domain.riSetup)) {
            this.riSetupData();
        }

        if (this.tipSharedService.uiRouter.globals.current.name.includes('rimaintenancelist') || this.objectIsEmpty(this.domain.riPwAdmin)) {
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

    checkNavigationValidity(transitionInfo?: StateTransitionInfo) {
        let tabs = [ "rimaintenanceidentification", "rimaintenancedatedetail", "rimaintenanceclausecode", "rimaintenancetraceablecodes" ];
        for (let tab of tabs) {
            
         if (transitionInfo.goingToState.includes(tab)) {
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

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (!this.checkNavigationValidity(transitionInfo) || this.domain.subrecordIsEdited) {
                    doLogout = false;
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.openSaveCancelWarningModal();
                }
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
                ($(this.createRiModal.nativeElement) as any).modal('show');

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
                    return this.handleTransactListValidation(data.message, serialOnly).then((res:any) => {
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



