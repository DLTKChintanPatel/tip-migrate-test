'use strict';
import $log from 'hlog';
import SpecificInstructionController from '../specificInstruction.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class SpecificInstructionQueryController extends SpecificInstructionController {
    constructor(specificInstructionQueryService, dataService, $state, specificInstructionDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('specificinstructionquery', dataService, specificInstructionDomain, specificInstructionQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.specificInstructionQueryService = specificInstructionQueryService;
        this.dataService = dataService;
        this.domain = specificInstructionDomain;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.isCopyHeaderDisable = true;
        this.domain.isCreatingNewSpecificInstruction = false;
        this.vari = this.dataService.returnLanguage();
        this.initializeVariables();
    }

    initializeVariables() {
        this.specificInstructionQuery = {
            activeRecords: true
        };
    }

    clear() {
        this.initializeVariables();
    }

    operationCodeSet() {

    }

    performQuery() {
        let params = {
            operationCode: this.specificInstructionQuery.operationCode,
	        stepOrder: this.specificInstructionQuery.stepOrder,
	        subStepOrder: this.specificInstructionQuery.subStepOrder,
	        partNumber: this.specificInstructionQuery.partNumber,
	        partRevision: this.specificInstructionQuery.partRevision,
	        workOrder: this.specificInstructionQuery.workOrder,
	        rStatus: this.specificInstructionQuery.activeRecords == true ? "A" : (this.specificInstructionQuery.activeRecords == false ? "I" : this.specificInstructionQuery.activeRecords),
	        businessUnit: this.userData.businessUnit
        }

        this.specificInstructionQueryService.getSpecificInstructionQueryResult(params).then(data => {
            if(data.message) {
                this.warningMessage = data.message
                angular.element("#specificInstructionQueryWarningModal").modal("show");
            } else {
                if(data.specificInstructionList) {
                    this.domain.specificInstructionGridData = data.specificInstructionList;
                } else {
                    this.domain.specificInstructionGridData = [];
                }
                this.domain.firstLoad = true;
                if(this.domain.specificInstructionGridData.length == 1) {
                    this.domain.currentSelectedSpecificInstructionRecord = this.domain.specificInstructionGridData[0];
                    this.$state.go("app.codemaintenance.specificinstruction.specificinstructiondetails");
                } else {
                    this.domain.currentSelectedSpecificInstructionRecord = {};
                    this.$state.go("app.codemaintenance.specificinstruction.specificinstructionlist");
                }
            }
        })
    }
}

export default SpecificInstructionQueryController
