// LINT_TAG 5E068C93797F3CA2EBF9341889BB0A930B7DD662600CB56C52B57A9F2D4C0106
'use strict';

class FmeTrackingReportService {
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
        return new FmeTrackingReportService(dataService);
    }
}

FmeTrackingReportService.factory.$inject = [ 'dataService' ];

export default FmeTrackingReportService;