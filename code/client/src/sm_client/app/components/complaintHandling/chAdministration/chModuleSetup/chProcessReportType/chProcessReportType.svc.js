// LINT_TAG 30F627609AC80669D62D57B7DB6898AA1F851025349D8E3509F63DBF0F03DEAF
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