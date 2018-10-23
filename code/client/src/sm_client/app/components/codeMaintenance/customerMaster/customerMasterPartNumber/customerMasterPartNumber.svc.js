// LINT_TAG ABF727AD2AE5308A6B5BAFFEC43E8025118C1C82A5BE96612D7CFFBE2654F53F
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
