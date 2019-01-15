// LINT_TAG 1781975A9758A1B41B3E26D7AADAA5ADED70CCC6000307FC8F061FF924A07C1E
'use strict';
import CostWorkTypeController from './costWorkType.controller'

class CostWorkTypeStateController extends CostWorkTypeController {
    constructor(dataService, $state, costWorkTypeDomain, $stateParams, $q, $scope, $location, $timeout, costWorkTypeService, messageDialogBoxService) {
        super('costWorkType', costWorkTypeService, dataService, $state, costWorkTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default CostWorkTypeStateController;