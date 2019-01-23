// LINT_TAG 59CC68DD29646621E36614931DBE7F1088D17CFE41122D583206CF9A88E664F2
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