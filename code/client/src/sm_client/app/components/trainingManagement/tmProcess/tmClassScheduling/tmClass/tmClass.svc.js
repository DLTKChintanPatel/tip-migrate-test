// LINT_TAG 207CEBAA8E8B605F9C4CE42B6F619B0460A83AF39525C6061BB34CA568C48ECA
'use strict';

class tmClassService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmClassService( dataService );
    }
}

tmClassService.factory.$inject = [ 'dataService' ];
export default tmClassService;
