'use strict';

class loginIdQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        return new loginIdQueryService( dataService );
    }
}

loginIdQueryService.factory.$inject = [ 'dataService' ];
export default loginIdQueryService;
