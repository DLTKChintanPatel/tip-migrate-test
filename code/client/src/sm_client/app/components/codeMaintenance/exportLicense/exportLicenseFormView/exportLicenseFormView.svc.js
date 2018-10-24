// LINT_TAG 76D9F5827717C12F8241B614AACCCB148690E221A3B5C6AADBB7001E74D6744E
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
