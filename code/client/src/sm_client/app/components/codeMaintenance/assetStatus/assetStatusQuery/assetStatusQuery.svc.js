// LINT_TAG 3957C05A279ECE252FF3DD97034F4A71B1A4B16D4A5326BDE34919E0495E9B67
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
