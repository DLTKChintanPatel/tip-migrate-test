'use strict';

class tmJobTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmJobTypeListService( dataService );
    }
}

tmJobTypeListService.factory.$inject = [ 'dataService' ];
export default tmJobTypeListService;