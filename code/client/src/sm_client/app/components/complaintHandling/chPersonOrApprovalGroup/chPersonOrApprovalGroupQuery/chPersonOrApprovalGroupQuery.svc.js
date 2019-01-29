// LINT_TAG 892A20A9D1D269568FB083F38F562E3122B1A4FBA6C854A89A6CB4EBE991E411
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
