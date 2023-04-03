'use strict';

class tcManageIndentureNcService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tcManageIndentureNcService( dataService );
    }
}

tcManageIndentureNcService.factory.$inject = [ 'dataService' ];
export default tcManageIndentureNcService;