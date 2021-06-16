// LINT_TAG D7AA6851B67D31DFC86296E489BE443DB4178FA601C10E834194BC381FBAD3AB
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
