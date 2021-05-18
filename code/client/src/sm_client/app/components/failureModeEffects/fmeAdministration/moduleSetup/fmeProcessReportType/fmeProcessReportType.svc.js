// LINT_TAG 476D4398FDCBB95F4E8F9EE03D8C9DB550CD0F0E09CF62FDB5AEC43ACC54B106
'use strict';

class FmeProcessReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteFmeProcessReportRecord(params) {
        return this.dataService.deleteFmeProcessReportRecord(params).then(result => result.data);
    }

    updateSaveFmeProcessReportRecord(params) {
        return this.dataService.updateSaveFmeProcessReportRecord(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new FmeProcessReportTypeService(dataService);
    }
}

FmeProcessReportTypeService.factory.$inject = [ 'dataService' ];
export default FmeProcessReportTypeService;