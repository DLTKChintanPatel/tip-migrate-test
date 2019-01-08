// LINT_TAG DF4E27C45BE7BA672BA373C5B6F5563000BFF7ED7ACB54E2C85461EF5B91CF0C
'use strict';
import RiCriteriaStatusController from './riCriteriaStatus.controller'

class RiCriteriaStatusStateController extends RiCriteriaStatusController {
    constructor(dataService, $state, riCriteriaStatusDomain, $stateParams, $q, $scope, $location, $timeout, riCriteriaStatusService, messageDialogBoxService) {
        super('riCriteriaStatus', riCriteriaStatusService, dataService, $state, riCriteriaStatusDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default RiCriteriaStatusStateController;