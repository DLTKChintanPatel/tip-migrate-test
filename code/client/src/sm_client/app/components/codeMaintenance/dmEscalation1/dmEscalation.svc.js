// LINT_TAG B760E9504D78CB47C0A08C0FFAFA76E88EFABAF778F4A26FC5364E78B984F1F2
'use strict';

class DMEscalationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new DMEscalationService(dataService);
    }
}

DMEscalationService.factory.$inject = ['dataService'];
export default DMEscalationService;
