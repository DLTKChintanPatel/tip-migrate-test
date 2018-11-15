// LINT_TAG 2A1A1DBFC8AC66476B2DCE146384B6A5431878D92213FE87DEE313A8F124C0E1
'use strict';

class ActivationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ActivationService(dataService);
    }
}

ActivationService.factory.$inject = ['dataService'];
export default ActivationService;
