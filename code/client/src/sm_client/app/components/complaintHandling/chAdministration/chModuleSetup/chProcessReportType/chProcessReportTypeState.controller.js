// LINT_TAG 463419964CA3452F9E2FCE96FC566DEEE500F2D1C8AF6CCC399A89F1B0BC5B73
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
