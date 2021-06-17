// LINT_TAG 6E633492ECC62CA6AB79B757C172D5A3C94E00EB1457523A3BE1495FA8F03EFC
'use strict';
import RskProcessReportTypeController from './rskProcessReportType.controller';

class RskProcessReportTypeStateController extends RskProcessReportTypeController {
    constructor(dataService, rskProcessReportTypeDomain, rskProcessReportTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('rskProcessReportType', rskProcessReportTypeService, dataService, $state, rskProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default RskProcessReportTypeStateController;
