// LINT_TAG F74E01D4CE6F6765FF1CFB570651DEF273BC7A0182A3619B41359B16B9A7B296
'use strict';

import masterDataController from '../masterData.controller';

class MdManufacturingPlanController extends masterDataController {
    constructor(name, dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout);
        this.domain = mdManufacturingPlanDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.service = mdManufacturingPlanService;
        this.vari = this.dataService.returnLanguage();
        
        if(!this.$state.previousState.name.includes("app.masterdata.mdmanufacturingplan")){
            this.domain.clear();
        }

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if (this.objectIsEmpty(this.domain.mdSetup)) {
            this.getMdSetup();
        }
    }

    getMdSetup() {
        let params = {
            moduleType: "MD",
            businessUnit: this.userData.businessUnit
        };
        return this.dataService.getModuleSetupData(params)
            .then(result => result.data)
            .then(data => {
                this.domain.mdSetup = data.mdPwadmin;
            });
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

     //navigation
     prevRecord() {
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length > 1) {
            let currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
            if(currentRecordIndex > 0)
            {
                currentRecordIndex--;
                this.domain.currentRecordIndex = currentRecordIndex;
                this.setRecord();
            }
        }
    }

    nextRecord() {
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length > 1) {
            let currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
            if(currentRecordIndex < this.domain.manufacturingPlanListGridDataResult.length - 1)
            {
                currentRecordIndex++;
                this.domain.currentRecordIndex = currentRecordIndex;
                this.setRecord();
            }
        }
    }

    firstRecord() {
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length > 1) {
            let currentRecordIndex = 0;
            this.domain.currentRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    lastRecord() {
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length > 1) {
            let currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.length - 1;
            this.domain.currentRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    setRecord() {
        this.domain.currentSelectedRecordOriginalData = this.domain.manufacturingPlanListGridDataResult[this.domain.currentRecordIndex];
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
        this.scope.$broadcast('MANUFACTURING_PLAN_RECORD_CHANGED');
    }

    allowPrev() {
        let currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
        return !this.domain.recordEdited && this.domain.manufacturingPlanListGridDataResult.length && currentRecordIndex != -1 && currentRecordIndex;
    }
    
    allowNext() {
        let currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
        return !this.domain.recordEdited && this.domain.manufacturingPlanListGridDataResult.length && currentRecordIndex != -1 && currentRecordIndex != this.domain.manufacturingPlanListGridDataResult.length - 1;
    }

    cancelChanges() {
        this.domain.clearFlags();
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
    }

    addNewRecord() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.getNewManufacturingPlanRecord();
        this.$state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanformview');
    }

    getNewManufacturingPlanRecord() {
        this.domain.currentSelectedRecord = {
            businessUnit: this.userData.businessUnit,
            rStatus: 'A',
            planApprovalStatus: 'NEW',
            priorPlanOnHold: 'T',
            priorPlanOnHoldValue: true,
            planningType: this.domain.defaultPlanningType
        }
    }

    saveChanges() {
        if (!this.domain.currentSelectedRecord.partNumber) {
            this.showWarningMessage('PARTNUM_REQUIRED', this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (!this.domain.currentSelectedRecord.partRevision) {
            this.showWarningMessage('PARTREV_REQUIRED', this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.scope.$broadcast('MANUFACTURING_PLAN_RECORD_CREATE');
        }
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteOrReactivateManufacturingPlan('I');
            }
        });
    }

    deleteOrReactivateManufacturingPlan(rStatus) {
        let params = {
            manufacturingPlan: {
                ...this.domain.currentSelectedRecord,
                rStatus: rStatus
            },
            activateOrInactivate: true,
            businessUnit: this.domain.currentSelectedRecord.businessUnit
        };
        this.service.saveUpdateManufacturingPlan(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        let index = this.domain.manufacturingPlanListGridData.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
        if (index != -1) {
            this.domain.manufacturingPlanListGridData.splice(index, 1);
        }

        index = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
        if (index != -1) {
            this.domain.manufacturingPlanListGridDataResult.splice(index, 1);
            if (index == this.domain.manufacturingPlanListGridDataResult.length) {
                index = this.domain.manufacturingPlanListGridDataResult.length == 0 ? -1 : 0;
            }
        }

        this.domain.currentRecordIndex = index;
        this.setRecord();
    }

    disabledPriorReleasedPlan() {
        return this.domain.currentSelectedRecord.planRevision < 2;
    }

    canUpdatePlan() {
        // TODO: check for latest plan revision
        return (!this.objectIsEmpty(this.domain.mdSetup)
            && this.domain.mdSetup.alwEditMfgPlan == 'T'
            && (!this.objectIsEmpty(this.domain.currentSelectedRecord))
            && this.domain.currentSelectedRecord.planApprovalStatus == "APPROVED"
        );
    }

    updatePlanClick() {
        this.messageDialogBoxService.show(
            this.getVariMessage("YOU_ARE_ABOUT_TO_INCREMENT_THE_PLAN_REVISION_AND_CHANGE_THE_PLAN_APPROVAL_STATUS_TO_NEW_DO_YOU_WISH_TO_CONTINUE"),
            this.enums.MESSAGE_DIALOG_BOX.YESNO
            ).then(res => {
                if(res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updatePlanRevision();
                }
            });
    }

    updatePlanRevision() {
        let params = {
            planNumber: this.domain.currentSelectedRecord.planNumber,
            planRevision: this.domain.currentSelectedRecord.planRevision,
            businessUnit: this.userData.businessUnit
        };
        this.dataService.updateManufacturingPlanForMfg(params)
            .then(result => result.data)
            .then(data => {
                if(data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord = data.manufacturingPlan;
                    this.domain.manufacturingPlanListGridData.push(this.domain.currentSelectedRecord);
                    this.scope.$broadcast('MANUFACTURING_PLAN_RECORD_CHANGED');
                }
            });
    }

    cancelPlanRevision() {
        let params = {
            manufacturingPlan: this.domain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit
        }

        this.service.cancelManufacturingPlanRevision(params).then(data => {
            if(data.message) {
                this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                alert("OK");
            }
        })

    }

    applyPriorReleasedPlan() {
        let params = {
            manufacturingPlan: this.domain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit
        }

        this.service.applyPriorReleasedManufacturingPlan(params).then(data => {
            if(data.message) {
                this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                alert("OK");
            }
        })
    }
}

export default MdManufacturingPlanController;
