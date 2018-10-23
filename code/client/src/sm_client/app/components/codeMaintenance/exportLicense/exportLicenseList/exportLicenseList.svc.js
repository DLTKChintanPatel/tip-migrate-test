// LINT_TAG 9C00A2FD541C8A6E7126008CE36B1896CD697559247F5A2D7958B911D280DFFF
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
