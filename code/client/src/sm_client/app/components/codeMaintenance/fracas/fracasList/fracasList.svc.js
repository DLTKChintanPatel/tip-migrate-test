'use strict';

class fracasListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new fracasListService( dataService );
    }
}

fracasListService.factory.$inject = [ 'dataService' ];
export default fracasListService;