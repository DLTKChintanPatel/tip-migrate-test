// LINT_TAG D00D2837EFA5D867AA657AF37646B88A2071CE771EC9D6EFA7E7537B70E100FF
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
