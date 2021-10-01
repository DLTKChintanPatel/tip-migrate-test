// LINT_TAG 2E6499A9D9D03D5B3199013BF0915D417D0DBB21BB6CD74A63DA4682CED39681
'use strict';

class CmProcessingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCmTaskPlanList(params) {
        return this.dataService.getCmTaskPlanList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CmProcessingService(dataService);
    }
}

CmProcessingService.factory.$inject = [ 'dataService' ];
export default CmProcessingService;
