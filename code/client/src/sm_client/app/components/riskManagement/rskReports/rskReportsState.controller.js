// LINT_TAG 20CA0CD27CFCAEEBFC25CC3B8C6A871CCA29B1C60CEAFC52F3D0A2F65949C7A4
'use strict';
import RskReportsController from './rskReports.controller';

class RskReportsStateController extends RskReportsController {
    constructor(dataService, $state, $q, $scope, rskReportsDomain, rskReportsService) {
        super('rskReports', dataService, $state, $q, $scope, rskReportsDomain, rskReportsService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default RskReportsStateController;