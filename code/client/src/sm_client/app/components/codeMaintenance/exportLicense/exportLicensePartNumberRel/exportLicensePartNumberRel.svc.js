// LINT_TAG FD79B552B85EC1E9DE7A573BFCAB5CE8CB3B667262110BC0AC23A8CF96E9EC68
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
