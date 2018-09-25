// LINT_TAG A9F63711B702731395D67B14752DA825A55E4A3CBD58D24E642404D6F1B6DD49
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