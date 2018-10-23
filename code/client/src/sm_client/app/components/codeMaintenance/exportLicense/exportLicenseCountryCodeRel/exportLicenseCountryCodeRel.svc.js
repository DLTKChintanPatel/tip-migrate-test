// LINT_TAG 6616F138F176A2A34707AEE719C83A427B17708B08F0E4EC141392AB4804A945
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
