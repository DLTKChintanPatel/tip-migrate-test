'use strict';

class tmJobTypeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmJobTypeFormViewService( dataService );
    }
}

tmJobTypeFormViewService.factory.$inject = [ 'dataService' ];
export default tmJobTypeFormViewService;
