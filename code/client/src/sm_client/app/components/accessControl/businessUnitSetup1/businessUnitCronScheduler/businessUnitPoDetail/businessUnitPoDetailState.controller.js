// LINT_TAG 38469A798FE8E4FB5458551A51632EC6DB0690FD8A81DEF3B993C18DA6507950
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