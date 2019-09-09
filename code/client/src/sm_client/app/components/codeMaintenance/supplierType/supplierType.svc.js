// LINT_TAG D21555508E9B0F2E8C5164FDCDA67CAAE89CD7E490B40CEF9CBC7723ECF2CD3F
'use strict';

class SupplierTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierTypeService( dataService );
    }
}

SupplierTypeService.factory.$inject = [ 'dataService' ];
export default SupplierTypeService;