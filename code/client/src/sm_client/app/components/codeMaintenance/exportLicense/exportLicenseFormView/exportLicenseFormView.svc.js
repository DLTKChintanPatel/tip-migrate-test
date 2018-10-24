// LINT_TAG DEF01AA2848425FD4AA4460831F94CF663FB9B759E5C93DD191A662B351C4EF0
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
