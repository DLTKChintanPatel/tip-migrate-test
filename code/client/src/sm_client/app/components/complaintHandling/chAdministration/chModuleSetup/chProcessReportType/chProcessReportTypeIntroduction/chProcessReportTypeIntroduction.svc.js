// LINT_TAG F864D7629124AD0D4B91BDBA880BAB9D824A6C4E05F3A11A907008714B991913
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