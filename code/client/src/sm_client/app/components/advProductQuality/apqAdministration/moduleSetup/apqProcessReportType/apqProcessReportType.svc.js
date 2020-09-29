// LINT_TAG EA9681694A9FBDF22EF18AFA89A3619CCEE8B44B2873C29B4A1B5B7367A72D31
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

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ApqProcessReportTypeService(dataService);
    }
}

ApqProcessReportTypeService.factory.$inject = [ 'dataService' ];
export default ApqProcessReportTypeService;