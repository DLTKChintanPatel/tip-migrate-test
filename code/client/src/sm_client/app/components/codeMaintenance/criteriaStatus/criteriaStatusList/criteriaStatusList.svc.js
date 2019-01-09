// LINT_TAG 63BC0B7B68CDDBFA5EE9BB2D4210506D6B0B4A465EDB520A681E3450CE373935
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
