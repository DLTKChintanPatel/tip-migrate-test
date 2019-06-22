// LINT_TAG 860ADECD174D2B18D682EC8F856E323016F428585E7099696336F302C2433600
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