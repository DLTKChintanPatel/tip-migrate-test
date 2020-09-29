// LINT_TAG D7AA6851B67D31DFC86296E489BE443DB4178FA601C10E834194BC381FBAD3AB
'use strict';
import ApqProcessReportTypeController from './apqProcessReportType.controller';

class ApqProcessReportTypeStateController extends ApqProcessReportTypeController {
    constructor(dataService, apqProcessReportTypeDomain, apqProcessReportTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('apqProcessReportType', apqProcessReportTypeService, dataService, $state, apqProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ApqProcessReportTypeStateController;
