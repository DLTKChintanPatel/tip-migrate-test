// LINT_TAG 57B8A3F4AC343AE3CABECF7552B60ED85971A80FB48A0AEB2EC20FE157FCCF61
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
