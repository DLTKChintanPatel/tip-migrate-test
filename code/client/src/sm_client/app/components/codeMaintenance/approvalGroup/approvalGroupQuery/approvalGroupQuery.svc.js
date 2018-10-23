// LINT_TAG F377FC7A6F57456FCD680E1E84BC3A79933005C5B4E1BA6893C8EDDA557B7A1A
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
