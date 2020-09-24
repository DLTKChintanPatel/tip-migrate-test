// LINT_TAG 216F6CB1C1B47C7C8EE59CBF80557490509B51B9FB04AAE51E0659F68CE791E5
'use strict';

import ApqTypeController from '../apqType.controller';

class apqTypeNotificationsController extends ApqTypeController  {
    constructor(apqTypeNotificationsService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, apqTypeService, messageDialogBoxService) {
        super("apqTypeNotifications", apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.apqTypeNotificationsService = apqTypeNotificationsService;
    }
}

export default apqTypeNotificationsController;