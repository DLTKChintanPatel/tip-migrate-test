// LINT_TAG 4DF37CDC87063FCD1F8A20EDBEB39CA58168F92DD06FA9E4804357F6B0E71C5F
'use strict';

class ChProcessReportTypeIntroductionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChProcessReportTypeIntroductionService(dataService);
    }
}

ChProcessReportTypeIntroductionService.factory.$inject = ['dataService'];
export default ChProcessReportTypeIntroductionService;