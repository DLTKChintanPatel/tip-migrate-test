// LINT_TAG CB98A3B0AAB3311F94A17E30F71728B65CF6611D0DEF804C820A1E29093A7212
'use strict';
import EmailIntegrationEscalationController from './emailIntegrationEscalation.controller';

class EmailIntegrationEscalationStateController extends EmailIntegrationEscalationController {
    constructor(dataService, businessUnitSetupDomain, emailIntegrationEscalationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('emailIntegrationEscalationController', dataService, businessUnitSetupDomain, emailIntegrationEscalationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default EmailIntegrationEscalationStateController;