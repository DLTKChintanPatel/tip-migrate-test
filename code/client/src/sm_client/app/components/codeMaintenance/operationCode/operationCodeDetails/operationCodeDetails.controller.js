'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class OperationCodeDetailsController extends OperationCodeController {
    constructor(operationCodeDetailsService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('operationCodeDetails', dataService, operationcodedomain, operationCodeDetailsService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.operationCodeDetailsService = operationCodeDetailsService;
        this.domain = operationcodedomain;
        this.warningMessage = ""
        this.initialize()

    }

    initialize(){
        // this.operationRecord = this.domain.currentSelectedOpeartionRecord ? this.domain.currentSelectedOpeartionRecord : {};

    }

}

export default OperationCodeDetailsController;
