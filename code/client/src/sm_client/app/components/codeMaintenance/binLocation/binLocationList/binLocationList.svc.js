'use strict';

class binLocationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new binLocationListService( dataService );
    }
}

binLocationListService.factory.$inject = [ 'dataService' ];
export default binLocationListService;