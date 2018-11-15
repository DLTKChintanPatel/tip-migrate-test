// LINT_TAG 4936B8BB40F93335E9BA667D07CC5B8B289CB38A5B5167D3972FD458CB0C073E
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