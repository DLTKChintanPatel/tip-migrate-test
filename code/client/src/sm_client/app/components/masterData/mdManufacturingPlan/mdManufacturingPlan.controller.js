// LINT_TAG 5964CC9A616AEEFC89B2F5321883C6DB3B8F499E3545372B9089226DF3F72F88
'use strict';

import GridController from '../../grid/grid.controller';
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

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if (this.objectIsEmpty(this.domain.mdSetup)) {
            this.getMdSetup();
        }
    }

    getMdSetup() {
        let params = {
            moduleType: "MD"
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
            planningType: 'ABC',
            planApprovalStatus: 'NEW',
            priorPlanOnHold: 'T',
            priorPlanOnHoldValue: true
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
}

export default MdManufacturingPlanController;
