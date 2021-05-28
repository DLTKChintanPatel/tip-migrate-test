// LINT_TAG 70505862484C7807FE75374EB2AE24ABBC3E0274DB4A38D18EDC3238FD28B8A8
'use strict';

class RskEscalationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RskEscalationService(dataService);
    }
}

RskEscalationService.factory.$inject = ['dataService'];
export default RskEscalationService;