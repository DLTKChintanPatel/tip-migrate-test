// LINT_TAG F67942CE957FC38DE63F40E0387F663D3C8F4674B54C290CB8149C48F608026D
'use strict';

class EscalationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new EscalationService(dataService);
    }
}

EscalationService.factory.$inject = [ 'dataService' ];
export default EscalationService;