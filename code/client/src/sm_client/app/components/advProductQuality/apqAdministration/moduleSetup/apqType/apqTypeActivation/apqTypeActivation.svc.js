// LINT_TAG 7D2CFFAB7C44DA7F66957C101D21DC5BFCF2474649BD8EAEEAE38175696053C1
'use strict';

class ApqTypeActivationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ApqTypeActivationService(dataService);
    }
}

ApqTypeActivationService.factory.$inject = [ 'dataService' ];

export default ApqTypeActivationService;