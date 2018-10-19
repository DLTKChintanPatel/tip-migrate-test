// LINT_TAG A17556D8F5ACBB9CC5D7A8960DDF10B5C33FCD9D9F2D1F96417405A7CE9AFBBB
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
