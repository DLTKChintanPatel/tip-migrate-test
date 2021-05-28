// LINT_TAG A3AF79472B774058358C2FB723A8BD16EE955160CE1338CB74113340D3BF81BF
'use strict';

import RskTypeController from '../rskType.controller';

class rskTypeNotificationsController extends RskTypeController  {
    constructor(rskTypeNotificationsService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskTypeNotifications", rskTypeService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.rskTypeNotificationsService = rskTypeNotificationsService;
    }
}

export default rskTypeNotificationsController;