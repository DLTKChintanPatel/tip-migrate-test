// LINT_TAG 1E9CB1C9B09F3E73ACE68443225AEF6A06EA241B11F6FDCB94B7B272B7B45EB9
'use strict';

class ncProcessReportTypeBodyService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncProcessReportTypeBodyService(dataService);
    }
}

ncProcessReportTypeBodyService.factory.$inject = ['dataService'];
export default ncProcessReportTypeBodyService;