// LINT_TAG E5F4AE62B234009A57DCE5EE5908DBC76F292991958DECAC3446892FE2E191CF
'use strict';

class factoryCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new factoryCodeQueryService( dataService );
    }
}

factoryCodeQueryService.factory.$inject = [ 'dataService' ];
export default factoryCodeQueryService;
