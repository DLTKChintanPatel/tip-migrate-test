// LINT_TAG 216F6CB1C1B47C7C8EE59CBF80557490509B51B9FB04AAE51E0659F68CE791E5
'use strict';

import CmTypeController from '../cmType.controller';

class cmTypeNotificationsController extends CmTypeController  {
    constructor(cmTypeNotificationsService, dataService, $state, cmTypeDomain, $q, $scope, $timeout, cmTypeService, messageDialogBoxService) {
        super("cmTypeNotifications", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.cmTypeNotificationsService = cmTypeNotificationsService;
    }
}

export default cmTypeNotificationsController;