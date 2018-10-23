// LINT_TAG 2C391CB5A9260299E9342B3D3B7E4D55D5178F4A2DEDC593703BF4AE5BAC3ED8
'use strict';

class exportLicenseLoginIdRelService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new exportLicenseLoginIdRelService( dataService );
    }
}

exportLicenseLoginIdRelService.factory.$inject = [ 'dataService' ];
export default exportLicenseLoginIdRelService;
