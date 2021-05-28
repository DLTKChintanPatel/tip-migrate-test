// LINT_TAG 4B10B49140762B143F85F719F2C063FE482478E936657B4564CAB2314C04A981
'use strict';

class RskTrackingReportService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSupplierName(param) {
        return this.dataService.getSupplierName(param).then(result => result.data);
    }

    getRiskAssessmentLevelList(param) {
        return this.dataService.getRiskAssessmentLevelListByQuery(param).then(result => result.data);
    }

    static factory(dataService) {
        return new RskTrackingReportService(dataService);
    }
}

RskTrackingReportService.factory.$inject = [ 'dataService' ];

export default RskTrackingReportService;