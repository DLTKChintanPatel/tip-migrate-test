// LINT_TAG 1D35DC50FC6857037B643F827859FA26FD259E94A6F3ED909640FAFBFB8B4AB3
'use strict';

class exportLicenseLoginIdRelService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new exportLicenseLoginIdRelService( dataService );
    }
}

exportLicenseLoginIdRelService.factory.$inject = [ 'dataService' ];
export default exportLicenseLoginIdRelService;
