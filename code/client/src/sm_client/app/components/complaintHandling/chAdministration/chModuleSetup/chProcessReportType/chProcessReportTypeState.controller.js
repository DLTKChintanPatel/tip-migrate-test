// LINT_TAG B1EA774E6995CA95E92E596DC7F0EC57440836285BBF5239212FEB5CEC484F69
'use strict';
import ChProcessReportTypeController from './chProcessReportType.controller'

class ChProcessReportTypeStateController extends ChProcessReportTypeController {
    constructor(dataService, chProcessReportTypeDomain, chProcessReportTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('chProcessReportType', chProcessReportTypeService, dataService, $state, chProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default ChProcessReportTypeStateController;
