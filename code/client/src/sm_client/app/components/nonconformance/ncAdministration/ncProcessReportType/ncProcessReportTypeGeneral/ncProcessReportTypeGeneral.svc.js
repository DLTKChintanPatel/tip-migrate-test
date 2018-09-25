// LINT_TAG F0EC95CDE40345FF5FFDFB9A16FA190A5400D48AA4BA5AD36B9BC0F8E1D99C7C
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