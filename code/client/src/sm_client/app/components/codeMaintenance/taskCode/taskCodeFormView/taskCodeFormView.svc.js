// LINT_TAG 763F3A167C3C308E5A00C00E9E6512DF5B713CA0192B2859D7668C31AF39D758
'use strict';

class taskCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new taskCodeFormViewService( dataService );
    }
}

taskCodeFormViewService.factory.$inject = [ 'dataService' ];
export default taskCodeFormViewService;