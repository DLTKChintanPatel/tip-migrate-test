// LINT_TAG B089ED5F63F16C119BD2ACD13C7B2BB7869A0FDC1441662063B25345F058EC64
'use strict';

class CharManagementFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateCharManagement( params ) {
        return this.dataService.saveOrUpdateCharManagement( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new CharManagementFormViewService( dataService );
    }
}

CharManagementFormViewService.factory.$inject = [ 'dataService' ];

export default CharManagementFormViewService;