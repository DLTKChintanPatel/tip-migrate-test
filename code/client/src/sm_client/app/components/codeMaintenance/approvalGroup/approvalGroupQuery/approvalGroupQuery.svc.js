// LINT_TAG D5538E44E7FB1F3EB3D8049165E47E2354A68BB81422104618933E3593889A70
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
