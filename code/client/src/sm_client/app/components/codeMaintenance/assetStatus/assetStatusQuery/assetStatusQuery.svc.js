// LINT_TAG 7A0D2942EC5F6A73D1AF558897E6DE2BBF55EB46039611E2284682FABBA00DD5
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
