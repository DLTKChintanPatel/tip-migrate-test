// LINT_TAG C2610E49CB570ACD22F69F080A67A460ACF085D258FEE99C4EAD80C28FA06BF1
'use strict';

import ChangeManagementController from './changeManagement.controller';

class ChangeManagementStateController extends ChangeManagementController {
    constructor(dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService) {
        super(ChangeManagementController.ScreenNames.Header, dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ChangeManagementStateController;
