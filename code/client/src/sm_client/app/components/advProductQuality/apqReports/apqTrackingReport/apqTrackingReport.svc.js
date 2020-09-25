// LINT_TAG B738F22AD8E2FC832DB4AECD4BD90CEE25BA36A0E3C88EBAF32CAB8F8C9D9C6B
'use strict';

class ApqTrackingReportService {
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
        return new ApqTrackingReportService(dataService);
    }
}

ApqTrackingReportService.factory.$inject = [ 'dataService' ];

export default ApqTrackingReportService;