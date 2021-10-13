// LINT_TAG E5C84807BB0692CF6F8D8A43BBAC8023721665B9E294B7B3A2FC3BA35EFBCFE3
'use strict';
import CmReportsController from './cmReports.controller';

class CmReportsStateController extends CmReportsController {
    constructor(dataService, $state, $q, $scope, cmReportsDomain, cmReportsService) {
        super('cmReports', dataService, $state, $q, $scope, cmReportsDomain, cmReportsService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default CmReportsStateController;