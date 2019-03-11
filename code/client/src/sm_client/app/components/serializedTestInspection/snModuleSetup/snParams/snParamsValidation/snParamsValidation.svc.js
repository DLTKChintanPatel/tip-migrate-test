// LINT_TAG EC00E2077A7A0146EB9835877EF4C80C4A69E93002BA132FF99BF45631BC9A50
'use strict';

class snParamsValidationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new snParamsValidationService( dataService );
    }
}

snParamsValidationService.factory.$inject = [ 'dataService' ];
export default snParamsValidationService;
