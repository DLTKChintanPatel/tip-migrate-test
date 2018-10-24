// LINT_TAG 177B742F28E5C40D73A05B6F0203C303CC6773CF6C5C7456661F387B968F1CF5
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
