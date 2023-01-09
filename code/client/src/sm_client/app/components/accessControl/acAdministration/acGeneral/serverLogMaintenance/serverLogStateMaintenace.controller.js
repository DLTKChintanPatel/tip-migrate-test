// LINT_TAG A40D2863D97C64A024047CB8C2BE171A834130C58F91A516861C47B16B6872
'use strict';

import ServerLogMaintenanceController from './serverLogMaintenance.controller';

class ServerLogMaintenanceStateController extends ServerLogMaintenanceController {
    constructor(dataService, serverLogMaintenanceService, serverLogMaintenanceDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("serverLogMaintenance", dataService, serverLogMaintenanceService, serverLogMaintenanceDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ServerLogMaintenanceStateController;
