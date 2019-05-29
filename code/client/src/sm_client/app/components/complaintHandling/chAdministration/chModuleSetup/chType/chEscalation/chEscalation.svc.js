// LINT_TAG 3FB36BC4A339AF91EE1A927EE1FC1E700DCA98A20F9E9351F7FF1A1CB9D5989E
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