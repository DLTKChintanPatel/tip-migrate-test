// LINT_TAG A6F7FDE87033FCCFDB6447211288BBBFF7DAEB75D711660AFDF457AAFE238CA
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
