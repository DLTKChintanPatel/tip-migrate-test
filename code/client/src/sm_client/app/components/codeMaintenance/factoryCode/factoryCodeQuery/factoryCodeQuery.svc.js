// LINT_TAG 226215D447C502BCD6DF4DB18A6A5A33D5DA5DAAD870E62C343FAA7BC02F4057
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
