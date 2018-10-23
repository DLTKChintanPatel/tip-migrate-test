// LINT_TAG 18B04FFF3AE5471320F296B8D946BFE966091734BDC45C79C3F097714687E488
'use strict';

class ExportLicenseService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ExportLicenseService( dataService );
    }
}

ExportLicenseService.factory.$inject = [ 'dataService' ];
export default ExportLicenseService;
