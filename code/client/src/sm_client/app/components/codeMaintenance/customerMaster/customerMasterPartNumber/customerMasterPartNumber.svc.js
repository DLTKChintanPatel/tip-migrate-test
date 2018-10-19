// LINT_TAG B31B8212CBA2848C51796726A751A5C302FD985B92BE905109434DBEFA2EA972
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
