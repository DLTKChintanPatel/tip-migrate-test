// LINT_TAG 9D04750D44A2CA9A9609EE42E8FA63F5F1D12C25E1CA1D55D412954E66360D79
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