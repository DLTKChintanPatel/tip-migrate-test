// LINT_TAG 5A502601FFD0EAD9243725A2E7E524A9EBE9F33174FACA61582837C842E62B57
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
