// LINT_TAG C941D5E3BA20A69767E07582B817BC428738599148E1B910CCF47BCD5A0B1D8D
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
