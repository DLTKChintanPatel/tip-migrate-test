// LINT_TAG E34D989D8F46CC6B07BFA694F1B102249DE1BB35E4869E4FD36E6BC7FBF9506
'use strict';

class CmTrackingReportService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSupplierName(param) {
        return this.dataService.getSupplierName(param).then(result => result.data);
    }

    getCmChangeInfoForReport(param) {
        return this.dataService.getCmChangeInfoForReport(param).then(result => result.data);
    }

    static factory(dataService) {
        return new CmTrackingReportService(dataService);
    }
}

CmTrackingReportService.factory.$inject = [ 'dataService' ];

export default CmTrackingReportService;