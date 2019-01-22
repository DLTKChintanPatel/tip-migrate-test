// LINT_TAG 28DA01FB4ECB0059568D580F2690C49C908C534666131C8DD3330AF8FA836C86
'use strict';

class ChPersonOrApprovalGroupQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getChPersonList(params) {
        return this.dataService.getChPersonList(params).then(result => result.data);
    }

    getChApprovalGroupList(params) {
        return this.dataService.getChApprovalGroupList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChPersonOrApprovalGroupQueryService(dataService);
    }
}

ChPersonOrApprovalGroupQueryService.factory.$inject = ['dataService'];
export default ChPersonOrApprovalGroupQueryService;
