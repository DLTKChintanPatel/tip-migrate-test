'use strict';

class woQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        return new woQueryService( dataService );
    }
}

woQueryService.factory.$inject = [ 'dataService' ];
export default woQueryService;
