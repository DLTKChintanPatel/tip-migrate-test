// LINT_TAG 648E16666CA0D6A2E97D2F31B4708FB413AECEF55E116523069D59697DACFE29
'use strict';

class ChProcessReportTypeGeneralService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ChProcessReportTypeGeneralService(dataService);
    }
}

ChProcessReportTypeGeneralService.factory.$inject = ['dataService'];
export default ChProcessReportTypeGeneralService;