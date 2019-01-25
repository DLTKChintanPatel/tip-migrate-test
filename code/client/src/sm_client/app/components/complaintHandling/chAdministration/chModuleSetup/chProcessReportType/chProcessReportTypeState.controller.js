// LINT_TAG 8AA34644309B728F7E8E5653E91AF25C90FEEC64620F76FA873E0D7520FF758E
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
