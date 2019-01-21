// LINT_TAG 800CB13537CACE5B045FDA40FE93212B3F297260083DFC039C280BB76BE13FEB
'use strict';

class ChProcessReportTypeBodyAndClosingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChProcessReportTypeBodyAndClosingService(dataService);
    }
}

ChProcessReportTypeBodyAndClosingService.factory.$inject = ['dataService'];
export default ChProcessReportTypeBodyAndClosingService;