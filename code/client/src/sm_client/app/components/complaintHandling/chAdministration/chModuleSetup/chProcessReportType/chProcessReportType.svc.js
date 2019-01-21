// LINT_TAG 80B7FC1226E52C6C3ABFF7EEF4D6215D62A7033551B7A0ABC7F918D55B069FF6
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