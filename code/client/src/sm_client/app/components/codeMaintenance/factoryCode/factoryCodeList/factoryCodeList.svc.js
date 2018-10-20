// LINT_TAG 6D3DA90C9D84468A07E9B2EAE343E9221B10A3DD007606A35D4F45950FF9FD49
'use strict';

class factoryCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new factoryCodeListService( dataService );
    }
}

factoryCodeListService.factory.$inject = [ 'dataService' ];
export default factoryCodeListService;
