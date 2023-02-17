// LINT_TAG 952E9F3EE5B1C1E39E1A4DD11585230B85E0693F830B3ACEF24CF129565173DC
'use strict';
import businessUnitLaborDataSyncController from './businessUnitLaborDataSync.controller';

class businessUnitLaborDataSyncStateController extends businessUnitLaborDataSyncController {
    constructor(dataService, businessUnitLaborDataSyncDomain, businessUnitSetupDomain, businessUnitLaborDataSyncService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitLaborDataSyncController', dataService, businessUnitLaborDataSyncDomain, businessUnitSetupDomain, businessUnitLaborDataSyncService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default businessUnitLaborDataSyncStateController;