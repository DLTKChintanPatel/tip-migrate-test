// LINT_TAG 71E4DE8316A3C5AB9729A1345059B03A39C709D26662E6D98886373B3C371FB1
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
