// LINT_TAG 8A3FE6BEDF0B89036897B69977C05B1B7BC12810C6228F9EAC37D15C8B89BC63
'use strict';

class processCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new processCodeListService( dataService );
    }
}

processCodeListService.factory.$inject = [ 'dataService' ];
export default processCodeListService;