// LINT_TAG F76930D46EE5CE570DB6A91EB2AB369292FD4BA35D4D0F2AE4F37E910F048F9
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