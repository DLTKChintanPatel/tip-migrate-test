// LINT_TAG 8DC4C7D0AED82CDD6DF25DA710B06CA5BF9B516635C62D971C82C0BC09FBFF81
'use strict';
import CaProcessReportTypeController from './caProcessReportType.controller'

class CaProcessReportTypeStateController extends CaProcessReportTypeController {
    constructor(dataService, caProcessReportTypeDomain, caProcessReportTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('caProcessReportType', caProcessReportTypeService, dataService, $state, caProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default CaProcessReportTypeStateController;
