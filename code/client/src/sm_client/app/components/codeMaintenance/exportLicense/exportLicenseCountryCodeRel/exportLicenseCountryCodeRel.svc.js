// LINT_TAG 97E6D78EB6EE359EA310916AAF964748D9D37B9336ABBCA0D5B93233C5C7E8FA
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
