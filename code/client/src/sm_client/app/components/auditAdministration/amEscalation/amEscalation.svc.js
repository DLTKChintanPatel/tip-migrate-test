// LINT_TAG 8F91F554058958A3EA2AD22D56A1078F269A9607C4E15D7BD8AC1598C68D58D8
'use strict';

class amEscalationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new amEscalationService(dataService);
    }
}

amEscalationService.factory.$inject = ['dataService'];
export default amEscalationService;