// LINT_TAG F6CCFDCE13A2B38828CE98C5FF1EC9EFD6A4DB0092F18343FC053A0FF48FEAC4
'use strict';

import RskTypeController from '../rskType.controller';

class rskTypeNotificationsController extends RskTypeController  {
    constructor(rskTypeNotificationsService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskTypeNotifications", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.rskTypeNotificationsService = rskTypeNotificationsService;
    }
}

export default rskTypeNotificationsController;