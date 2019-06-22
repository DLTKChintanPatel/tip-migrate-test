'use strict';

class tcManageIndentureDmService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tcManageIndentureDmService( dataService );
    }
}

tcManageIndentureDmService.factory.$inject = [ 'dataService' ];
export default tcManageIndentureDmService;