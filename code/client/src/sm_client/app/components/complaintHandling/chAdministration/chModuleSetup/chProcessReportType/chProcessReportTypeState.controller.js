// LINT_TAG 49F5E5F3466FB9107E6FCE72801282EA533F0C623143751C9234CC0C902ADEC4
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
