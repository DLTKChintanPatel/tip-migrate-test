// LINT_TAG E305A49EDD4EF144F0F69BD0DFD0FA46F0D342A803BABAE40573A28B8A17AF39
'use strict';

class ChPersonOrApprovalGroupService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ChPersonOrApprovalGroupService(dataService);
    }
}

ChPersonOrApprovalGroupService.factory.$inject = ['dataService'];
export default ChPersonOrApprovalGroupService;
