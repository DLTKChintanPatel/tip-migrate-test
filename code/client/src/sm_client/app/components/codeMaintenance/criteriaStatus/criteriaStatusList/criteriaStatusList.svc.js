// LINT_TAG 3AE26A957F21C4A914E725D58540DDC103631126AD8FB3840097B84ADC739A2D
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
