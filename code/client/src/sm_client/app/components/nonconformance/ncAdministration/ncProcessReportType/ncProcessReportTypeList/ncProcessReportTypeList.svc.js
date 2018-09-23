// LINT_TAG 5E863410831D778EA370D7C2C880C31E5AF42993753FA0E62B8155F8CA269658
'use strict';

class ncProcessReportTypeListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncProcessReportTypeListService(dataService);
    }
}

ncProcessReportTypeListService.factory.$inject = ['dataService'];
export default ncProcessReportTypeListService;