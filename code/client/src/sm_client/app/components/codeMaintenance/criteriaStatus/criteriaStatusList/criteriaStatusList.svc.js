// LINT_TAG BB724AF8941FACE247C0532B57AA1180A82E1F7BA59DE5336D87F89447D64906
'use strict';

class CriteriaStatusListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CriteriaStatusListService(dataService);
    }
}

CriteriaStatusListService.factory.$inject = ['dataService'];
export default CriteriaStatusListService;
