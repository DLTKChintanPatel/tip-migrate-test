// LINT_TAG 28406DDF19EF572B94E1634C533164E644764E62C1E1CA3D6CC5CC036AA56878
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
