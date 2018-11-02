// LINT_TAG A420E1CCA4ACC8471AF7236616E270CF108DD10465B52845FAE31096B8C6B67
'use strict';
import SubscriptionIdentifierController from './subscriptionIdentifier.controller'

class SubscriptionIdentifierStateController extends SubscriptionIdentifierController {
    constructor(dataService, subscriptionIdentifierDomain, subscriptionIdentifierService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('subscriptionidentifier', subscriptionIdentifierService, dataService, $state, subscriptionIdentifierDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default SubscriptionIdentifierStateController;
