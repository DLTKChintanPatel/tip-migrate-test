'use strict';

import GridController from '../../grid/grid.controller';
import masterDataController from '../masterData.controller';

class MdManufacturingPlanController extends masterDataController {
    constructor(name, dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout);
        this.domain = mdManufacturingPlanDomain;
        this.scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.service = mdManufacturingPlanService;
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }

     //navigation
     prevRecord() {
        if (this.domain.manufacturingPlanListGridData && this.domain.manufacturingPlanListGridData.length > 1) {
            let currentRecordIndex = this.domain.manufacturingPlanListGridData.indexOf(this.domain.currentSelectedManufacturingPlanListRecord);
            if(currentRecordIndex>0)
            {
                currentRecordIndex--;
                this.domain.currentManufacturingPlanListRecordIndex = currentRecordIndex;
                this.setRecord();
            }
            
        }
    }

    nextRecord() {
        if (this.domain.manufacturingPlanListGridData && this.domain.manufacturingPlanListGridData.length > 1) {
            let currentRecordIndex = this.domain.manufacturingPlanListGridData.indexOf(this.domain.currentSelectedManufacturingPlanListRecord);
            if(currentRecordIndex < this.domain.manufacturingPlanListGridData.length - 1)
            {
                currentRecordIndex++;
                this.domain.currentManufacturingPlanListRecordIndex = currentRecordIndex;
                this.setRecord();
            }
        }
    }

    firstRecord() {
        if (this.domain.manufacturingPlanListGridData && this.domain.manufacturingPlanListGridData.length > 1) {
            let currentRecordIndex = 0;
            this.domain.currentManufacturingPlanListRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    lastRecord() {
        if (this.domain.manufacturingPlanListGridData && this.domain.manufacturingPlanListGridData.length > 1) {
            let currentRecordIndex = this.domain.manufacturingPlanListGridData.length - 1;
            this.domain.currentManufacturingPlanListRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    setRecord() {
        this.domain.currentSelectedManufacturingPlanListRecord = this.domain.manufacturingPlanListGridData[this.domain.currentManufacturingPlanListRecordIndex];
        this.scope.$broadcast('RECORD_CHANGED');
    }
}

export default MdManufacturingPlanController;