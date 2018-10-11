// LINT_TAG EBBA0DC05FAD7CD51F819C095C7336FE8C6EEDF6B38C1070AA173C6B7FA78204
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