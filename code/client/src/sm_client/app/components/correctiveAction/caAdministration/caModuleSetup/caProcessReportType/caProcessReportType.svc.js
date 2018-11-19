// LINT_TAG E508D6A2D1A43F9D3AB91379EA900EA425F7DC6EACA50EB7CAC85734B9C6AC38
'use strict';

class CaProcessReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteCaProcessReportRecord(params) {
        return this.dataService.deleteCaProcessReportRecord(params).then(result => result.data);
    }

    updateSaveCaProcessReportRecord(params) {
        return this.dataService.updateSaveCaProcessReportRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CaProcessReportTypeService(dataService);
    }
}

CaProcessReportTypeService.factory.$inject = ['dataService'];
export default CaProcessReportTypeService;