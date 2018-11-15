// LINT_TAG E607BCAF07F1933C1E708161E58890CA060C4A4E7703B163FD45D7A9C0A37287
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
