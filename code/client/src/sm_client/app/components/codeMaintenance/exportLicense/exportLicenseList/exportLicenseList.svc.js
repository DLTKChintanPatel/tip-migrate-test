// LINT_TAG 8F9AE270589778D4E0B0CE3C4E27D92E8D28A2C53E958E5AEB2DF88ADB4AFBBE
'use strict';

class exportLicenseListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new exportLicenseListService( dataService );
    }
}

exportLicenseListService.factory.$inject = [ 'dataService' ];
export default exportLicenseListService;
