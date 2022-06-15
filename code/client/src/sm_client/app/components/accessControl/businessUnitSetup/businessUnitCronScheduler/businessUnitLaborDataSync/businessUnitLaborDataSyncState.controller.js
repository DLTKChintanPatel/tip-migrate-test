// LINT_TAG C5D55FF169EDF70E4BA2D9AFE933060CF58606155F72E95D641A502A9B5A5271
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