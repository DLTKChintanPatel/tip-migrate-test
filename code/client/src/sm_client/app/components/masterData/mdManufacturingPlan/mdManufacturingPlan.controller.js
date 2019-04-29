// LINT_TAG E17A89800BB3A303DB4232DA82EAEE7546AC7ECB6B3F16FD3F202205807E5CCA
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
        this.scope.$broadcast('MANUFACTURING_PLAN_RECORD_CREATE');
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.scope.$broadcast('MANUFACTURING_PLAN_RECORD_CHANGED');
    }

    disabledPriorReleasedPlan() {
        return this.domain.currentSelectedRecord.planRevision < 2;
    }
}

export default MdManufacturingPlanController;
