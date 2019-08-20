// LINT_TAG 576515FCFE0EE738F285DDB692BC5C14AA38F69B613E57204E33CE5F58235ED0
'use strict';
import businessUnitPoDetailController from './businessUnitPoDetail.controller';

class businessUnitPoDetailStateController extends businessUnitPoDetailController {
    constructor(dataService, businessUnitPoDetailDomain, businessUnitSetupDomain, businessUnitPoDetailService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitPoDetailController', dataService, businessUnitPoDetailDomain, businessUnitSetupDomain, businessUnitPoDetailService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default businessUnitPoDetailStateController;