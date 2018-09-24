// LINT_TAG B309F13B848D40F81DF2BAEDC0A183D14061A45AEF3B3001CA2FF60AB23C9F24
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