// LINT_TAG 7B94247863652C82B14A5B99EF438E9A62D9710FD8A48A42274741EFF192F7E8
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