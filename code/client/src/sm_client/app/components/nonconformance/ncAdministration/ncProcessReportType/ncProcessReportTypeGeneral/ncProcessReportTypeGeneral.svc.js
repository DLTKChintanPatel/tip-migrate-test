// LINT_TAG D6444D20BE42994DE4DC879D8C196F2994123C7F5CADB9C1B8D6746ED8382DBB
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