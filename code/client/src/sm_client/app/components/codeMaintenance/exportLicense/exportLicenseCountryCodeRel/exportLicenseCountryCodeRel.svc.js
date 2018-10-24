// LINT_TAG 240827D718996925CE790E111A6DB4DC2C144E22345A6D987BE698BD6D2C8DE5
'use strict';

class exportLicenseCountryCodeRelService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new exportLicenseCountryCodeRelService( dataService );
    }
}

exportLicenseCountryCodeRelService.factory.$inject = [ 'dataService' ];
export default exportLicenseCountryCodeRelService;
