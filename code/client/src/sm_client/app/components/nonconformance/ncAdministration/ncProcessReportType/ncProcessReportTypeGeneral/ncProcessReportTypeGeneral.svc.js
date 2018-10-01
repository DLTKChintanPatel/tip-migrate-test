// LINT_TAG 9B465395406DFA5ED27C347D3AFBA040EE4557917309E667BC0E214DAC072CC9
'use strict';

class ncProcessReportTypeGeneralService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncProcessReportTypeGeneralService(dataService);
    }
}

ncProcessReportTypeGeneralService.factory.$inject = ['dataService'];
export default ncProcessReportTypeGeneralService;