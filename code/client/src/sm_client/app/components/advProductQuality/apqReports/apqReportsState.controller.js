// LINT_TAG C74CAFC2DBD7B455A1D355C0CF3ACBBAB9ABB77995A946655405762579983371
'use strict';
import ApqReportsController from './apqReports.controller';

class ApqReportsStateController extends ApqReportsController {
    constructor(dataService, $state, $q, $scope, apqReportsDomain, apqReportsService) {
        super('apqReports', dataService, $state, $q, $scope, apqReportsDomain, apqReportsService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ApqReportsStateController;