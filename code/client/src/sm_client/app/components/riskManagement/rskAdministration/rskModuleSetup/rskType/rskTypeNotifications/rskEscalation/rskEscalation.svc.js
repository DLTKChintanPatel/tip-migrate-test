// LINT_TAG D66CF80360444100E89C6353D06A67AB8F7B22D4DDD5743A55C83116A3DC6362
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