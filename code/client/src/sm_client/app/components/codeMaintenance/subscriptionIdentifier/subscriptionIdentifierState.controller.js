// LINT_TAG 86794FBF467D257CCCBD29C7B1A087B25DDF89E53D72EC6C668D5E0D8A9875DC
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
