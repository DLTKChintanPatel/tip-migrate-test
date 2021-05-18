// LINT_TAG 34B400809BF09353DC756284E760D21F61AA87FCBD26C7F08029D07A230C5BD7
'use strict';

class FmeEscalationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new FmeEscalationService(dataService);
    }
}

FmeEscalationService.factory.$inject = [ 'dataService' ];

export default FmeEscalationService;