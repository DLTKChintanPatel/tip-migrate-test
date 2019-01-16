// LINT_TAG ADBEDA2D041B4DCE0FBDD9C08B1382D8821514C1E7577080417794E2B872702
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