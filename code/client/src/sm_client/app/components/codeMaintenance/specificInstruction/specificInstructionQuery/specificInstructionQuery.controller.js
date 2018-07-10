'use strict';
import $log from 'hlog';
import SpecificInstructionController from '../specificInstruction.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class SpecificInstructionQueryController extends SpecificInstructionController {
    constructor(specificInstructionQueryService, dataService, $state, specificInstructionDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('specificinstructionquery', dataService, specificInstructionDomain, specificInstructionQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.domain = specificInstructionDomain;
        this.specificInstructionQueryService = specificInstructionQueryService;
        this.vari = this.dataService.returnLanguage();
        this.initializeVariables();
    }

    initializeVariables() {
        this.activeRecords = true;
    }

    operationCodeSet() {

    }

    performQuery() {

    }

    clear() {
        
    }
}

export default SpecificInstructionQueryController