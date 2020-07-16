// LINT_TAG A3AF79472B774058358C2FB723A8BD16EE955160CE1338CB74113340D3BF81BF
'use strict';

import CaTypeController from '../caType.controller';

class caNotificationsController extends CaTypeController  {
    constructor(caNotificationsService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, caTypeService, messageDialogBoxService) {
        super("caNotifications", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.caNotificationsService = caNotificationsService;
    }
}

export default caNotificationsController;