'use strict';

class tmPersonnelClassQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmPersonnelClassQueryService( dataService );
    }
}

tmPersonnelClassQueryService.factory.$inject = [ 'dataService' ];
export default tmPersonnelClassQueryService;