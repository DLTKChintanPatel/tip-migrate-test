// LINT_TAG 3D1A739AE514A3EDD703C4F2455E968EE223A35AA918500FD21AEBFF9A4BE4C8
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
