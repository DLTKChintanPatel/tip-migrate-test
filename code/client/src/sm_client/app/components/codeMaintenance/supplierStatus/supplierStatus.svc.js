// LINT_TAG 3D721F3066084B058AB85F8AEECCB7E2EB5A630637FBFC638EA9FA22B0F77E52
'use strict';

class SupplierStatusService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierStatusService( dataService );
    }
}

SupplierStatusService.factory.$inject = [ 'dataService' ];
export default SupplierStatusService;
