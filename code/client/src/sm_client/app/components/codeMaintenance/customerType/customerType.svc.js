// LINT_TAG B5BC770E74EE4875E5E3F7F7E65F4BE4B3902679ABF11A8896A6C01D003464AD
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