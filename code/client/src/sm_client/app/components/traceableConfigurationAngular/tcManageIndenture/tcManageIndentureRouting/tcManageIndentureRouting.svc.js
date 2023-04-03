'use strict';

class tcManageIndentureRoutingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tcManageIndentureRoutingService( dataService );
    }
}

tcManageIndentureRoutingService.factory.$inject = [ 'dataService' ];
export default tcManageIndentureRoutingService;