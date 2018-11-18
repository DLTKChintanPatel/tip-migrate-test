// LINT_TAG 384F4FECF2F3322B0DFC22D966B6570259A3E2A15FC9566501A16EDD4E64DCC
'use strict';

class GeneralService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new GeneralService(dataService);
    }
}

GeneralService.factory.$inject = ['dataService'];
export default GeneralService;
