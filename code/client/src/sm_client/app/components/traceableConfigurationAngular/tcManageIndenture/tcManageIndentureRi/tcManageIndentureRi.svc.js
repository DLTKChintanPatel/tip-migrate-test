'use strict';

class tcManageIndentureRiService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tcManageIndentureRiService( dataService );
    }
}

tcManageIndentureRiService.factory.$inject = [ 'dataService' ];
export default tcManageIndentureRiService;