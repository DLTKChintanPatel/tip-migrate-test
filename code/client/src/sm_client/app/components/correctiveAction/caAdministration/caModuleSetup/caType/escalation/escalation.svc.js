// LINT_TAG 337086E0CAE56192AD325AD059BEADA2DCBC69EC75209EB6C920A9A2A4B82F57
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