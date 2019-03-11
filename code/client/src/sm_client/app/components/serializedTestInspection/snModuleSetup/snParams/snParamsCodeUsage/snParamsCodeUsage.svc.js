// LINT_TAG A429CA0DFD0B3EA98F257B9DE95009ECDBEC67DFB2548B04009F0B8397C6DF04
'use strict';

class snParamsCodeUsageService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new snParamsCodeUsageService( dataService );
    }
}

snParamsCodeUsageService.factory.$inject = [ 'dataService' ];
export default snParamsCodeUsageService;
