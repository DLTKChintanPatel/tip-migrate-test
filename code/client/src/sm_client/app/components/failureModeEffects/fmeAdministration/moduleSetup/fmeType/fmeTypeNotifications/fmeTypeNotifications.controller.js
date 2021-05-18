// LINT_TAG 16252CD14B250CAA9D6B349927AABCC40DE3B0CD4F517BF9C6A194F14681A7CB
'use strict';

import FmeTypeController from '../fmeType.controller';

class fmeTypeNotificationsController extends FmeTypeController  {
    constructor(fmeTypeNotificationsService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, fmeTypeService, messageDialogBoxService) {
        super("fmeTypeNotifications", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.fmeTypeNotificationsService = fmeTypeNotificationsService;
    }
}

export default fmeTypeNotificationsController;