'use strict';

class woListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        return new woListService( dataService );
    }
}

woListService.factory.$inject = [ 'dataService' ];
export default woListService;
