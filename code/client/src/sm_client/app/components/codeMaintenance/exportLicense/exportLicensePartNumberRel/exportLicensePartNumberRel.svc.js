// LINT_TAG 6864F19159EF9CBC6070F479CE437DEF0C8B38C3F68FCAF4B1B452012D1D412E
'use strict';

class exportLicensePartNumberRelService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new exportLicensePartNumberRelService( dataService );
    }
}

exportLicensePartNumberRelService.factory.$inject = [ 'dataService' ];
export default exportLicensePartNumberRelService;
