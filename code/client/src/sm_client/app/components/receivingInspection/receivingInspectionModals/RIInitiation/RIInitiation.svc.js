// LINT_TAG 950672C05C6FA3E313630344F5E7F1FB50F506F00D6C50D8D5A8A1BA2F088F43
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
