// LINT_TAG EC2DCAC49CE836DF094544042CF61DF81D54A9CD1060D496A16D23DBED2B2FE3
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