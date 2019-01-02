// LINT_TAG FA4B9D9FAB12A661E27B7192AE163E66353F3D9FAD110252178366A8739E78A3
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from './receivingInspection.controller'
import {openRIInitiationModal} from './receivingInspectionModals/RIInitiation/RIInitiation.controller';
import {
    openPartNumberFindForm
} from '../common/partNumberFindForm/partNumberFindForm.controller';
import {
    openPartGroupFindForm
} from '../common/partGroupFindForm/partGroupFindForm.controller';
import {
    openCommodityFindForm
} from '../common/commodityFindForm/commodityFindForm.controller';
import {
    openSupplierFindForm
} from '../common/supplierFindForm/supplierFindForm.controller';
import {
    openManufacturerFindForm
} from '../common/manufacturerFindForm/manufacturerFindForm.controller';
import {
    openCustomerFindForm
} from '../common/customerFindForm/customerFindForm.controller';
import {
    openWarehouseFindForm
} from '../common/warehouseFindForm/warehouseFindForm.controller';
import {
    openPartFamilyFindForm
} from '../common/partFamilyFindForm/partFamilyFindForm.controller'; 
import GridController from '../grid/grid.controller';
import {
    getGridInstance
} from '../grid/grid.controller';


class ReceivingInspectionStateController extends ReceivingInspectionController {
    constructor(dataService, receivingInspectionDomain, receivingInspectionService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('receivingInspection', receivingInspectionService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.timeout = $timeout;
        this.RIPurchasingDetailsGridContainer = this.enums.RI_PURCHASING_DETAILS_GRID_CONTAINER;
        this.inspectionTypeList = ['F', 'L', 'P', 'E'];
        this.activate();
    }

    activate(){
        super.activate();
    }

    prevRecord() {
        if (this.checkNavigationValidity()){ this.openSaveCancelWarningModal(); return;}

        if (this.domain.currentReceivingInspectionGridResults && this.domain.currentReceivingInspectionGridResults.length > 1 && this.domain.currentRIIndex > 0) {
            this.domain.currentRIIndex--;
            this.setRecord(this.domain.currentReceivingInspectionGridResults[this.domain.currentRIIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()){ this.openSaveCancelWarningModal(); return;}

        if (this.domain.currentReceivingInspectionGridResults && this.domain.currentReceivingInspectionGridResults.length > 1 && this.domain.currentRIIndex < this.domain.currentReceivingInspectionGridResults.length - 1) {
            this.domain.currentRIIndex++;
            this.setRecord(this.domain.currentReceivingInspectionGridResults[this.domain.currentRIIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()){ this.openSaveCancelWarningModal(); return;}

        if (this.domain.currentReceivingInspectionGridResults && this.domain.currentReceivingInspectionGridResults.length > 1) {
            this.domain.currentRIIndex = 0;
            this.setRecord(this.domain.currentReceivingInspectionGridResults[this.domain.currentRIIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()){ this.openSaveCancelWarningModal(); return;}

        if (this.domain.currentReceivingInspectionGridResults && this.domain.currentReceivingInspectionGridResults.length > 1) {
            this.domain.currentRIIndex = this.domain.currentReceivingInspectionGridResults.length - 1;
            this.setRecord(this.domain.currentReceivingInspectionGridResults[this.domain.currentRIIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRI = record;
        this.segmentScope.$broadcast('RECEIVING_INSPECTION_RECORD_CHANGED');
    }

    allowFirst(){
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != 0 && this.domain.currentReceivingInspectionGridResults.length;
    }
    
    allowPrev(){
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != 0 && this.domain.currentReceivingInspectionGridResults.length;
    }
    
    allowNext(){
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != this.domain.currentReceivingInspectionGridResults.length-1 && this.domain.currentReceivingInspectionGridResults.length;
    }

    allowLast() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != this.domain.currentReceivingInspectionGridResults.length-1 && this.domain.currentReceivingInspectionGridResults.length;
    }

    canSave() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }

    canCancel() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }

    showPreviewCriteria() {
        return !this.objectIsEmpty(this.domain.currentSelectedRI);
    }

    cancelChanges() {
        this.domain.cancelChanges();
        this.segmentScope.$broadcast('CANCEL_RECEIVING_INSPECTION_CHANGES');
    }

    saveChanges() {
        let Promises = [];
        if (this.domain.isIdentificationTabEdited) {
            let params = angular.copy(this.domain.modifiedRiIdentRec);
            this.domain.suffixFocusId = '';
            this.saveFunction = this.saveChanges;
            params.riRecord.dateInsp = this.dateToFrmtDate(new Date(params.riRecord.dateInsp));
            let promise = this.receivingInspectionService.updateRiIdentificationRecord(params).then(data => {
                if(data.message) {
                    this.handleValidationErrors(data.message);
                } else {
                    this.domain.riIdentRec = angular.copy(this.domain.modifiedRiIdentRec);
                    this.domain.clearIdentificationTab();
                }
            });
            Promises.push(promise);
        }
        Promise.all(Promises).then(results => {
            if (!this.domain.checkEditStatusForAllTab()) {
                this.timeout(()=>{
                    this.domain.cancelChanges();
                },0);
            }
        });
        this.segmentScope.$broadcast('SAVE_RECEIVING_INSPECTION_CHANGES');
    }

    openInitiationModal(){
        openRIInitiationModal(this);
    }

    RIInitiationClickOK() {
        this.domain.suffixFocusId = 'Initiation';
        let params = {
            ...this.domain.initiationData,
            serialList: this.domain.modifiedRiIdentRec.transactList,
            initialize: true,
            businessUnit: this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            risn: this.domain.modifiedRiIdentRec.riRecord.risn,
            userAcceptedWarnings: this.domain.modifiedRiIdentRec.userAcceptedWarnings
        };
        this.saveFunction = this.RIInitiationClickOK;
        return this.receivingInspectionService.getRiCriteriaList(params).then(data => {
            if (data.message) {
                this.handleValidationErrors(data.message);
            } else {
                angular.element('#riinitiationmodal').modal('hide');
                this.domain.initiationCriteria = true;
                this.domain.actualCriteriaGridData = data.riCriteriaRecords;
                this.domain.RICriteriaListData = angular.copy(data.riCriteriaRecords);
                if (this.$state.current.name == "app.receivinginspection.receivinginspectioncriteria") {
                    this.segmentScope.$broadcast('RELOAD_CRITERIA_TAB');
                } else {
                    this.$state.go('app.receivinginspection.receivinginspectioncriteria');
                }
            }
        });
    }

    // Validation part

    handleValidationErrors(message) {
        let errors;
        let isJson = true;
        let self = this;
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
            angular.element('#riinspwarningmodal').modal('show');
        } else {
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataConfirmMsgs = [];
            this.domain.modifiedRiIdentRec.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys(errors).forEach(key => {
                let valType = errors[key][0];
                if (valType == 'V' || valType == 'N') {
                    self.validData = false;
                    self.domain.drawRedBorderRiIdent[key] = true;
                    ekey = errors[key][1];
                    str = self.vari[0][ekey];
                    dkey = self.domain.displayLabelID[key];
                    errorMsg += (str.replace("%1%", self.vari[0][dkey]) + '\n');
                    if (self.domain.focusId == "") {
                        self.domain.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [key, ekey];
                    self.domain.savedDataConfirmMsgs.push(pair);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataConfirmMsgs = [];
                this.warningMessage = errorMsg;
                angular.element('#riinspwarningmodal').modal('show');
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.domain.savedDataConfirmMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
            this.scope.$broadcast('RECEIVING_INSPECTION_INITIALIZE_LAYOUT');
        }
    }

    showNextWarningMessage() {
        if (this.domain.savedDataConfirmMsgs.length) {
            let key = this.domain.savedDataConfirmMsgs[0][0];
            let ekey = this.domain.savedDataConfirmMsgs[0][1];
            let dkey = this.domain.displayLabelID[key];

            this.domain.focusId = key;
            let createWarningMessage = this.vari[0][ekey];
            createWarningMessage = createWarningMessage.replace("%1%", this.vari[0][dkey]);
            this.confirmMessage = createWarningMessage;
            angular.element('#riconfirmmodal').modal('show');
        } else {
            this.domain.focusId = "";
            this.saveFunction();
        }
    }

    confirmModalClickYes() {
        var self = this;
        let index = this.domain.savedDataConfirmMsgs.findIndex(function (element) {
            return element[0] == self.domain.focusId;
        });

        if (index > -1) {
            this.domain.savedDataConfirmMsgs.splice(index, 1);
            this.domain.modifiedRiIdentRec.userAcceptedWarnings.push(this.domain.focusId);
        }
        this.showNextWarningMessage();
    }

    confirmModalClickNo() {
        this.doFocus();
    }

    warningClickOk() {
        this.doFocus();
    }

    // Preview Criteria

    openPreviewCriteriaModal() {
        angular.element('#previewCriteria').modal('show');
        this.clearPreviewCriteriaFields();
        this.previewCriteriaFields.receiverNum = this.domain.currentSelectedRI.receiverNum;
    }

    clearPreviewCriteriaFields() {
        this.previewCriteriaFields = {};
    }

    previewCriteria() {
        let params = angular.copy(this.previewCriteriaFields);

        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        params.preview = true;
        
        this.receivingInspectionService.getRiCriteriaList(params).then(data => {
            $log.info("previewCriteria results: ", data);
            if(data.message){
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#riinspwarningmodal').modal('show');
            } else {
                if(data.riCriteriaRecords && data.riCriteriaRecords.length > 0) {
                    this.domain.previewCriteria = true;
                    this.domain.actualCriteriaGridData = data.riCriteriaRecords;
                    this.domain.RICriteriaListData = angular.copy(data.riCriteriaRecords);
                    if (this.$state.current.name == "app.receivinginspection.receivinginspectioncriteria"){
                        this.segmentScope.$broadcast('RELOAD_CRITERIA_TAB');
                    } else {
                        this.$state.go('app.receivinginspection.receivinginspectioncriteria');
                    }
                } else {
                    this.warningMessage = this.vari[0].NO_CRIT_FOUND;
                    angular.element('#riinspwarningmodal').modal('show');
                }
            }
        });
    }

    // find forms

    openPartNumberFindForm() {
        openPartNumberFindForm(this);
    }
    partNumberFindFormGridClickOK(data) {
        this.previewCriteriaFields.partNumber = data[0].partNumber;
        angular.element('#partNumberQuery').modal('hide');
    }

    openPartGroupFindForm() {
        angular.element('#partGroupQuery').modal('show');
        openPartGroupFindForm(this);
    }
    partGroupFindFormGridClickOK(data) {
        this.previewCriteriaFields.partGroup = data[0].partGroup;
        angular.element('#partGroupQuery').modal('hide');
    }

    openCommodityFindForm() {
        angular.element('#commodityQuery').modal('show');
        openCommodityFindForm(this);
    }
    commodityFindFormGridClickOK(data) {
        this.previewCriteriaFields.commRefNum = data[0].commRefNum;
        angular.element('#commodityQuery').modal('hide');
    }

    openSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }
    supplierFindFormGridClickOK(data) {
        this.previewCriteriaFields.supplier = data.supplierNumber;
        angular.element('#supplierQuery').modal('hide');
    }
    validateSupplierAndGetSiteCodes() {

    }

    openManufacturerFindForm() {
        angular.element('#manufacturerQuery').modal('show');
        openManufacturerFindForm(this);
    }
    manufacturerFindFormGridClickOK(data) {
        this.previewCriteriaFields.manufacturer = data[0].manufacturer;
        angular.element('#manufacturerQuery').modal('hide');
    }

    openCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }
    customerFindFormGridClickOK(data) {
        this.previewCriteriaFields.customer = data[0].customer;
        angular.element('#customerQuery').modal('hide');
    }

    openWarehouseFindForm() {
        angular.element('#warehouseQuery').modal('show');
        openWarehouseFindForm(this);
    }
    warehouseFindFormGridClickOK(data) {
        this.previewCriteriaFields.warehouse = data.warehouse;
        angular.element('#warehouseQuery').modal('hide');
    }

    openPartFamilyFindForm() {
        angular.element('#partFamilyQuery').modal('show');
        openPartFamilyFindForm(this);
    }
    partFamilyFindFormGridClickOK(data) {
        this.previewCriteriaFields.partFamily = data[0].partFamily;
        angular.element('#partFamilyQuery').modal('hide');
    }

    // Purchasing Details
    
    canViewPurchasingDetails() {
        return this.domain.currentSelectedRI.inspStatus && this.domain.currentSelectedRI.inspStatus != 'W' && this.domain.riSetup.activatePurchDetail != 'D';
    }

    openPurchasingDetail() {
        let params = {
            risn: this.domain.currentSelectedRI.risn,
            businessUnit: this.userData.businessUnit
        };
        this.receivingInspectionService.riGetPurchasingDetail(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.clauseList = data.clauseList ? data.clauseList : [];
                this.riPoLineItem = data.riPoLineItem;
                this.purchasingDetailsConfig = this.getPurchasingDetailGridConfig();
                angular.element('#purchasingDetails').modal('show');
                this.loadPoLineNotes();
                this.loadPoHeaderNotes();
                if (this.clauseList[0]) {
                    this.loadClauseIdNotes(this.clauseList[0]);
                }
            }
        });

        this.disableAttachSettings = {
            "isViewOnly": true,
            "moduleType": "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false,
        };
    }

    getPurchasingDetailGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.receivingInspectionService.getPurchasingDetailsColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.onContentReady = (e) => {
            let dataGrid = getGridInstance(this.RIPurchasingDetailsGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        }
        gridConfig.onRowClick = (e) => {
            this.loadClauseIdNotes(e.data);
        };
        gridConfig.height = 250;
        return gridConfig;
    }

    loadClauseIdNotes(clause) {
        this.getMemoText(clause.clauseMtsn).then(data => {
            this.timeout(() => {
                this.clauseIdNotesText = data
            }, 0);
        }).catch(err => {
            this.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
        })
    }

    loadPoLineNotes() {
        this.getMemoText(this.riPoLineItem.purchNotesMtsn).then(data => {
            this.timeout(() => {
                this.poLineText = data
            }, 0);
        }).catch(err => {
            this.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
        })
    }

    loadPoHeaderNotes() {
        this.getMemoText(this.riPoLineItem.purchHeaderNotesMtsn).then(data => {
            this.timeout(() => {
                this.poLineHeaderText = data
            }, 0);
        }).catch(err => {
            this.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
        })
    }

    getMemoText(mtsn) {
        if (!mtsn) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.userData) {
                let riMemoTextRequestDTO = {
                    "moduleType": "RI",
                    "rStatus": "A",
                    "mtsn": mtsn,
                    "businessUnit": this.userData.businessUnit
                };
                if (riMemoTextRequestDTO.mtsn != null && riMemoTextRequestDTO.mtsn != 0) {
                    this.receivingInspectionService.getMemoText(riMemoTextRequestDTO).then(data => {
                        if (data.message) {
                            rej(this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                        } else {
                            res(data.memoHtml);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }

}

export default ReceivingInspectionStateController;
