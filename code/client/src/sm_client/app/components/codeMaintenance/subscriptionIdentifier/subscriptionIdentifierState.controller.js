// LINT_TAG C3B85A8A52D63A3CCC84298BE04C94EC8DD38AB8C81C45E29D581D8567C8DF72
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
