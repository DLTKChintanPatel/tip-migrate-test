// LINT_TAG A3AF79472B774058358C2FB723A8BD16EE955160CE1338CB74113340D3BF81BF
'use strict';

import RskTypeController from '../rskType.controller';

class rskNotificationsController extends RskTypeController  {
    constructor(rskNotificationsService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskNotifications", rskTypeService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.rskNotificationsService = rskNotificationsService;
    }
}

export default rskNotificationsController;