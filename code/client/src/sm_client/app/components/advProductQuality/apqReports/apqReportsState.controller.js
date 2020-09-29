// LINT_TAG 20CA0CD27CFCAEEBFC25CC3B8C6A871CCA29B1C60CEAFC52F3D0A2F65949C7A4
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