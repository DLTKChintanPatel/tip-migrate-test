// LINT_TAG B00A3447E9EB3A12933E65E0576DE84092A63F3DAF6DC56B2BDE4ACFEFCCAD07
'use strict';

class assetStatusQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    findApprovalGroup(params) {
        return this.dataService.findApprovalGroup(params).then(result => result.data);
    }

    static factory(dataService) {
        return new assetStatusQueryService(dataService);
    }
}

assetStatusQueryService.factory.$inject = ['dataService'];
export default assetStatusQueryService;
