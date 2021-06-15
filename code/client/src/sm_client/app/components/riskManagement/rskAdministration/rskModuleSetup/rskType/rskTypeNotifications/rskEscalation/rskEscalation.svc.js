// LINT_TAG 2E7C2E8E4B3AE72CD00DF09B24BB2770DE20BC68A5904C80C4B94023B1E66583
'use strict';

class RskEscalationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RskEscalationService(dataService);
    }
}

RskEscalationService.factory.$inject = [ 'dataService' ];

export default RskEscalationService;