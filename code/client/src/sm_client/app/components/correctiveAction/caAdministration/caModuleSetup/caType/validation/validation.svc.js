// LINT_TAG E16DE27A2E34BE76F10672EBA6D87C64E6B082F72BD629727898DD5A9F97577F
'use strict';

class ValidationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ValidationService(dataService);
    }
}

ValidationService.factory.$inject = ['dataService'];
export default ValidationService;
