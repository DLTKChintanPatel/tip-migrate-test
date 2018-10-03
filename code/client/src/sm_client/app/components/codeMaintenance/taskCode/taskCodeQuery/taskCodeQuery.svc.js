// LINT_TAG 7C53E943F9824967D546E0C87ED68FB4C9A0DE70193FD6DAE49F6EA127785543
'use strict';

class taskCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new taskCodeQueryService( dataService );
    }
}

taskCodeQueryService.factory.$inject = [ 'dataService' ];
export default taskCodeQueryService;