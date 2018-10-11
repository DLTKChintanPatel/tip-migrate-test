// LINT_TAG C43B06C21A05556FE1FC643781EF4AD545A4F2BC1C647F6AC885A2B2CB94512E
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