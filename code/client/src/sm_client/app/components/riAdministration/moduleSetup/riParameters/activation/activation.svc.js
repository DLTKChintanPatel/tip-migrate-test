// LINT_TAG 368599675E5682220D8DA1027DE98A92CD77391255799102EBD2E179BC86986A
'use strict';

class ActivationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ActivationService(dataService);
    }
}

ActivationService.factory.$inject = ['dataService'];
export default ActivationService;
