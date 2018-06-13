'use strict';

class tcManageIndentureTiService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tcManageIndentureTiService( dataService );
    }
}

tcManageIndentureTiService.factory.$inject = [ 'dataService' ];
export default tcManageIndentureTiService;