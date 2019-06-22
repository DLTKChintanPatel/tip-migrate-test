'use strict';

class tmSetupListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmSetupListService( dataService );
    }
}

tmSetupListService.factory.$inject = [ 'dataService' ];
export default tmSetupListService;