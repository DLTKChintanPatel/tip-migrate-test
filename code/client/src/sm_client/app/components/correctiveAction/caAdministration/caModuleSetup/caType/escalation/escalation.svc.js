// LINT_TAG E6B8171FB2F0F44FD78443462C3EA42A52A954C2A2B157A13092377814BFD68D
'use strict';

class EscalationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new EscalationService(dataService);
    }
}

EscalationService.factory.$inject = ['dataService'];
export default EscalationService;