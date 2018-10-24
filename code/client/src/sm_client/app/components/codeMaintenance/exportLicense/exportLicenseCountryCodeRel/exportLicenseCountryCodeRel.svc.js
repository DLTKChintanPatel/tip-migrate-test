// LINT_TAG B0AB346F080B845BE72C1FD5D2A821C2A0CAF902D74E18D33812C9387DDA42D0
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
