// LINT_TAG D510ED134715B8B13B0AAFF2502DD3DF3A4264686317BF6195ED3657B4BA65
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
