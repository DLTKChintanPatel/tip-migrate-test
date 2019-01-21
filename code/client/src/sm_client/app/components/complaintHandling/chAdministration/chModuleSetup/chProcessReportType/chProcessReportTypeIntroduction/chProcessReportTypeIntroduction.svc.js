// LINT_TAG 13B828C43B4750DE021477F981074EBCCC03F9EF45DE3FFE4EAC5176C6476CD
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