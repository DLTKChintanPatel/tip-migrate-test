// LINT_TAG C49186E3241507E215F039F684A9C44DC939047CAF686440A050F355B5E8A2F7
'use strict';

class procedureCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new procedureCodeFormViewService( dataService );
    }
}

procedureCodeFormViewService.factory.$inject = [ 'dataService' ];
export default procedureCodeFormViewService;
