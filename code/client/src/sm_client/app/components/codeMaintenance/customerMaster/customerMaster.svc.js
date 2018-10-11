// LINT_TAG 9E048ACF36B99010EC34D25009D57C6DCF844F173D454D7D77DA8B0970CE4BC8
'use strict';

class CustomerMasterService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CustomerMasterService( dataService );
    }
}

CustomerMasterService.factory.$inject = [ 'dataService' ];
export default CustomerMasterService;