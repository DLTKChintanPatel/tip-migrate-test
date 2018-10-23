// LINT_TAG BDA66DC4564BCC8909E8F66A731E5CA4C634FD0BA21D4E37770A62C2C0628656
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
