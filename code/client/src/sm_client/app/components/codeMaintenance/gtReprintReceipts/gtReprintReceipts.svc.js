// LINT_TAG 2A99A41F67ED34616819555930CFB35279D1ACE8C00925DD2501970861668B1B
'use strict';

class gtReprintReceiptsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new gtReprintReceiptsService(dataService);
    }
}

gtReprintReceiptsService.factory.$inject = [ 'dataService' ];

export default gtReprintReceiptsService;