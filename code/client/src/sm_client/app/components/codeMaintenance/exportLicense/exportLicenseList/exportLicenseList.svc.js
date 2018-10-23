// LINT_TAG 245806B35C361A7AED874E45D23ED0F5B61B93B6B4D198D6AAEE847CA11C9955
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
