// LINT_TAG 849CF6470009D0C3AC133C8485FBCC454FF68C9A24F39E20E66F64ACC1E94490
'use strict';

class RIInitiationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RIInitiationService(dataService);
    }
}

RIInitiationService.factory.$inject = ['dataService'];
export default RIInitiationService;
