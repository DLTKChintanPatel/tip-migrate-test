// LINT_TAG EA9681694A9FBDF22EF18AFA89A3619CCEE8B44B2873C29B4A1B5B7367A72D31
'use strict';

class RskProcessReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteRskProcessReportRecord(params) {
        return this.dataService.deleteRskProcessReportRecord(params).then(result => result.data);
    }

    updateSaveRskProcessReportRecord(params) {
        return this.dataService.updateSaveRskProcessReportRecord(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new RskProcessReportTypeService(dataService);
    }
}

RskProcessReportTypeService.factory.$inject = [ 'dataService' ];
export default RskProcessReportTypeService;