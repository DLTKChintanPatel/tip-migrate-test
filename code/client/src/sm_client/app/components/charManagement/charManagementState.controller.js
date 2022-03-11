// LINT_TAG 81000F8E8D1C60CC6BC9BF23349B41DFB2D041E597B4E7693DB590FA974F3730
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
