// LINT_TAG FBA7EA1E61F2C31FF47458E0C02311974A5ABE5BDD7CF20C2E88B551E389B1F7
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
