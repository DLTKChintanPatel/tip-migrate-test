// LINT_TAG 6C20227FF1AE24A45C440E77A9F6F96A1DC7152FD94866A20D7AF0DB1D48B32E
'use strict';

class ncProcessReportTypeIntroductionService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncProcessReportTypeIntroductionService(dataService);
    }
}

ncProcessReportTypeIntroductionService.factory.$inject = ['dataService'];
export default ncProcessReportTypeIntroductionService;