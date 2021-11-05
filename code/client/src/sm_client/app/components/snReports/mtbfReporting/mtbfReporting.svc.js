// LINT_TAG A67E72E66CCD553033C32D6BA18138CEB803958D8E0D449DC532FAA08BA8BEDC
'use strict';

class MtbfReportingService {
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
        return new MtbfReportingService(dataService);
    }
}

MtbfReportingService.factory.$inject = [ 'dataService' ];

export default MtbfReportingService;