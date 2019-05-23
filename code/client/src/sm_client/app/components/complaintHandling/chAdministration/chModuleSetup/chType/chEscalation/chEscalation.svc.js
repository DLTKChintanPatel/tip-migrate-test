// LINT_TAG B7122B53E89A421A4759F40D1AFB7928E2B48D595CA11F3CF4DE60C850B52D5F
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