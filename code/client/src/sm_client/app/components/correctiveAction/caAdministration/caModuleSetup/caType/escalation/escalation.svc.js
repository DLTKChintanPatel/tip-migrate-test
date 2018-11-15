// LINT_TAG EF598E557E488E093BB13F402385FB47E9A61E3FBC5FCC000F2E5088657F24D3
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