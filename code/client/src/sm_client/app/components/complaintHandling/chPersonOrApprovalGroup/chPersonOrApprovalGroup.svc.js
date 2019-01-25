// LINT_TAG 52FE35CFE463E6B0B74634A2A2B68A82717243F21CBEB6AE86010ACE2A4BDAFF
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
