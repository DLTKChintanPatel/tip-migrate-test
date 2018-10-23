// LINT_TAG A8A017AEAD2C8E053AD737CDEB2ECB1C3B5CDE164FCF7D17BD831D98BBE0658B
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
