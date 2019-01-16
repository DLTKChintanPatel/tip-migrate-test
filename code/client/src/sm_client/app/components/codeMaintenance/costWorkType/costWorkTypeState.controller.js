// LINT_TAG 6A0F5AFA4461FEA158B5E0DD70CA59DE70DD7936BD204376A98EC2794A8F90B7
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