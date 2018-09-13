'use strict';

class designAuthorityListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new designAuthorityListService( dataService );
    }
}

designAuthorityListService.factory.$inject = [ 'dataService' ];
export default designAuthorityListService;