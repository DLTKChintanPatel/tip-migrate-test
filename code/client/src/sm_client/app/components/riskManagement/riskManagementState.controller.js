// LINT_TAG B2D3471F7F65008AEBAD4EF3733B069F3C273D8806C47DC828F32117E5901DCB
'use strict';
import RiskManagementController from './riskManagement.controller';

class RiskManagementStateController extends RiskManagementController {
    constructor(dataService, riskManagementDomain, riskManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super('riskManagement', dataService, riskManagementDomain, riskManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default RiskManagementStateController;