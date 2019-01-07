// LINT_TAG 9A343A1015BEBFD0255A23E14D22D64557DEA716B8E104E5CB986F12E89192F8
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