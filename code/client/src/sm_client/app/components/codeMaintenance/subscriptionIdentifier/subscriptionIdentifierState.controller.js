// LINT_TAG CCD0C0AA63EED52D29B29B675BEE35AC8A4D2F4DEAE84AAABC25CA38009AAF80
'use strict';
import SubscriptionIdentifierController from './subscriptionIdentifier.controller'

class SubscriptionIdentifierStateController extends SubscriptionIdentifierController {
    constructor(dataService, subscriptionIdentifierDomain, subscriptionIdentifierService, $state, $stateParams, $q, $scope, $timeout) {
        super('subscriptionidentifier', subscriptionIdentifierService, dataService, $state, subscriptionIdentifierDomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default SubscriptionIdentifierStateController;
