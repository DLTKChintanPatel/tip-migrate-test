// LINT_TAG 5928F71EAA1F3FCD84EBB2BE656965D60576ADA6106519DA9C1D82004EDDC113
'use strict';

class CustomerTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateSaveCustomerType(params) {
        return this.dataService.updateSaveCustomerType(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CustomerTypeService( dataService );
    }
}

CustomerTypeService.factory.$inject = [ 'dataService' ];
export default CustomerTypeService;