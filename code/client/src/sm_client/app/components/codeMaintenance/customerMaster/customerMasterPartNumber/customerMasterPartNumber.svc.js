// LINT_TAG AB589B3131801DF7D3DCFB4178EA0CE65E2BA9A72DFBFE638856D080A1C9E9EC
'use strict';

class customerMasterPartNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new customerMasterPartNumberService( dataService );
    }
}

customerMasterPartNumberService.factory.$inject = [ 'dataService' ];
export default customerMasterPartNumberService;
