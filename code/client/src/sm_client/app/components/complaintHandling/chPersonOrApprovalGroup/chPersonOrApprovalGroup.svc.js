// LINT_TAG 7D61121ADF8FADA22048E6BC4D0936FC0D3FF527027B9EF35B3962BC24C86712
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
