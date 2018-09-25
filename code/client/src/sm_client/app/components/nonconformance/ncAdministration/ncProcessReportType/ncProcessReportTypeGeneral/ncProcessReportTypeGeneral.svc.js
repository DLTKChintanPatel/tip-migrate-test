// LINT_TAG 6FBF0B6E1B8326FF6B6BD0373C455D1D3ED8A22A56AD81B92F4D6353D215ECB0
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