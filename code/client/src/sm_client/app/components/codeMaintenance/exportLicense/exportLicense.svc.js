// LINT_TAG 6FC72364C423846FAC340F29E3F6D21AD4AF1B08B6C82DF7222B69640E2197C0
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
