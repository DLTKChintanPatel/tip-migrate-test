// LINT_TAG BC2AAC2167100244C3568E8005D60536F3843C1E201BE83D857CE9C6CF07B081
'use strict';

class exportLicenseGridViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new exportLicenseGridViewService( dataService );
    }
}

exportLicenseGridViewService.factory.$inject = [ 'dataService' ];
export default exportLicenseGridViewService;
