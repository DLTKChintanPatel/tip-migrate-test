// LINT_TAG 5294E62715F083CE299CCB1BA43700AFF7984414FCB2C30CD577C8727354AD69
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
