// LINT_TAG 2D54237D2F31B526918D38DC85DF74EC5F855B8EFB73E84E0E76427BC7011F7
'use strict';

class exportLicenseFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new exportLicenseFormViewService( dataService );
    }
}

exportLicenseFormViewService.factory.$inject = [ 'dataService' ];
export default exportLicenseFormViewService;
