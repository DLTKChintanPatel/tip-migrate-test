// LINT_TAG 860ADECD174D2B18D682EC8F856E323016F428585E7099696336F302C2433600
'use strict';

class ApqProcessReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteApqProcessReportRecord(params) {
        return this.dataService.deleteApqProcessReportRecord(params).then(result => result.data);
    }

    updateSaveApqProcessReportRecord(params) {
        return this.dataService.updateSaveApqProcessReportRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ApqProcessReportTypeService(dataService);
    }
}

ApqProcessReportTypeService.factory.$inject = ['dataService'];
export default ApqProcessReportTypeService;