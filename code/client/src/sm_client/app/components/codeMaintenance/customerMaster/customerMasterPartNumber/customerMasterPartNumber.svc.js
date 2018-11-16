// LINT_TAG 3B1104BB1F10796B01A5C87DE9A4C8F1BBCCA5861C784A1F0AFD0A8A4182E573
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
