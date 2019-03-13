// LINT_TAG 9CD402B0B7EFFF9CAC23E09ACB3B0DD72D07D97634A913A2E5EF80B48B2D69A4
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
