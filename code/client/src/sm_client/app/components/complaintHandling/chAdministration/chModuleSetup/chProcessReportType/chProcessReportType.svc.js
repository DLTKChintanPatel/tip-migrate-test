// LINT_TAG 8CF925A394A729A7B9E4FD2738117F0E75A67EFEA65FF513205DB8A9D4D5D1DC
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