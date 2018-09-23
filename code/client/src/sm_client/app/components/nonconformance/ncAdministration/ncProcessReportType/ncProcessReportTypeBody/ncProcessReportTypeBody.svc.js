// LINT_TAG E946CF8CE01A4C64DE53A0558C31DC2994E84EB74C1F0B8DC08AA355F61B116C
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