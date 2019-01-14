// LINT_TAG 75C3B4A49B63275467FD49933F5A63AC6DF13BFF4AC049DF8BE9A554FF86976B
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