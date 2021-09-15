// LINT_TAG BBA8A1A86543852B67B9A139E2863583D88C5BD31711AFC3AB2332399621EDC7
'use strict';

import ChangeManagementController from './changeManagement.controller';

class ChangeManagementStateController extends ChangeManagementController {
    constructor(dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService) {
        super('changemanagement', dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ChangeManagementStateController;
