// LINT_TAG 160410016DFDDB826CF4827F43C8E28F26FC025AD40F8B0D45ECC35AF9976549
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