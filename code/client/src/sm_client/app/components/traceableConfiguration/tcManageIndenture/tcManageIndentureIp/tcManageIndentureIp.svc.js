'use strict';

class tcManageIndentureIpService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tcManageIndentureIpService( dataService );
    }
}

tcManageIndentureIpService.factory.$inject = [ 'dataService' ];
export default tcManageIndentureIpService;