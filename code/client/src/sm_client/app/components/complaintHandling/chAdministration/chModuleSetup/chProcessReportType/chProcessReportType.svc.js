// LINT_TAG D8592CAB1D1AEA03E53D5DD4960AC68F68490913917FFC2C874B7157E5E11E37
'use strict';

class ChProcessReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    updateSaveChProcessReport(params) {
        return this.dataService.updateSaveChProcessReport(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChProcessReportTypeService(dataService);
    }
}

ChProcessReportTypeService.factory.$inject = ['dataService'];
export default ChProcessReportTypeService;