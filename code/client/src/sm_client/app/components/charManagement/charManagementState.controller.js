// LINT_TAG B2CFDB9CD3E251BD0FE63E235240F2DCA96F7AA6F0E3CDE1FEFD5A93FB43886A
'use strict';
import CharManagementController from './charManagement.controller';

class CharManagementStateController extends CharManagementController {
    constructor(dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, charManagementService, messageDialogBoxService) {
        super('charManagement', charManagementService, dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.domain.loadCounter = 0;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default CharManagementStateController;
