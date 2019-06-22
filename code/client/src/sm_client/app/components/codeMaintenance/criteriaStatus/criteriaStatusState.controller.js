// LINT_TAG 4196964331AECDA1CF2B1ED50072BD21BFC1005EC73A730F7C93F934BFB2D637
'use strict';
import CriteriaStatusController from './criteriaStatus.controller'

class CriteriaStatusStateController extends CriteriaStatusController {
    constructor(dataService, $state, criteriaStatusDomain, $stateParams, $q, $scope, $location, $timeout, criteriaStatusService, messageDialogBoxService) {
        super('criteriaStatus', criteriaStatusService, dataService, $state, criteriaStatusDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default CriteriaStatusStateController;