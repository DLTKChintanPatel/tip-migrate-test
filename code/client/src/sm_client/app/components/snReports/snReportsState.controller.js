// LINT_TAG 57C9462D2A4EB12331C54283A20009AE941BE4FBEBBFCD2CB398B26B78808D59
'use strict';
import SnReportsController from './snReports.controller';

class SnReportsStateController extends SnReportsController {
    constructor(dataService, $state, $q, $scope, snReportsDomain, snReportsService) {
        super('snReports', dataService, $state, $q, $scope, snReportsDomain, snReportsService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default SnReportsStateController;