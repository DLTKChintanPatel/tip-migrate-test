// LINT_TAG F8BAE2FBF1D7AE5DE24E1EE4DB376629BA71C694134B072B62D18194E6F55A06
'use strict';

class procedureCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new procedureCodeListService( dataService );
    }
}

procedureCodeListService.factory.$inject = [ 'dataService' ];
export default procedureCodeListService;
