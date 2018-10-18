// LINT_TAG 447633788D557E9BAC781EC72FE238573299F67FED99B95B5F2E0097BF6DE981
'use strict';

class approvalgroupQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    findApprovalGroup(params) {
        return this.dataService.findApprovalGroup(params).then(result => result.data);
    }

    static factory(dataService) {
        return new approvalgroupQueryService(dataService);
    }
}

approvalgroupQueryService.factory.$inject = ['dataService'];
export default approvalgroupQueryService;
