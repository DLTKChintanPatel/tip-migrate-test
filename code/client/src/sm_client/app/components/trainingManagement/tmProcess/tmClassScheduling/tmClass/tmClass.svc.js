// LINT_TAG 11AF03B8C95A8AF4A136FFF055EC27026C3FF433226C319A050498A2A71F6535
'use strict';

class tmClassService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new tmClassService( dataService );
    }
}

tmClassService.factory.$inject = [ 'dataService' ];
export default tmClassService;
