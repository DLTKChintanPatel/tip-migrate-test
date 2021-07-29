// LINT_TAG EAD14313620FE17AD3D405875EF08538EE89C76AFCB16213ECB288156D37DE87
'use strict';
import CharManagementController from './charManagement.controller';

class CharManagementStateController extends CharManagementController {
    constructor(dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, charManagementService, messageDialogBoxService) {
        super('charManagement', charManagementService, dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default CharManagementStateController;
