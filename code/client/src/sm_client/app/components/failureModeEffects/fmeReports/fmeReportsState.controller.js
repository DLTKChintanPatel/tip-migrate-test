// LINT_TAG 528430580B0A4338CF172C4F244AB2DB9E9853D1B1DF72ED2B5D4B54E3DE5932
'use strict';
import FmeReportsController from './fmeReports.controller';

class FmeReportsStateController extends FmeReportsController {
    constructor(dataService, $state, $q, $scope, fmeReportsDomain, fmeReportsService) {
        super('fmeReports', dataService, $state, $q, $scope, fmeReportsDomain, fmeReportsService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default FmeReportsStateController;