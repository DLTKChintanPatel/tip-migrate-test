// LINT_TAG 3C52FF5E704DF842CDBE6F0A47F7084201DDE4E92311DAF7D2182838DA987C6D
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
