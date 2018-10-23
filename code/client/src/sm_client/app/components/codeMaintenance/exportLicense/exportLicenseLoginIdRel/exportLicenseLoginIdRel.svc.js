// LINT_TAG 7833E2943B1BAC00F9015D3784FDBC8B5AE5167563D1A01FB24EA9CA58D15F91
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
