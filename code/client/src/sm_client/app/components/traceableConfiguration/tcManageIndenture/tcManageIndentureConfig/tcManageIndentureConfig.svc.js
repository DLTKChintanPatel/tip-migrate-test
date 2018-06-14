'use strict';

class tcManageIndentureConfigService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tcManageIndentureConfigService( dataService );
    }
}

tcManageIndentureConfigService.factory.$inject = [ 'dataService' ];
export default tcManageIndentureConfigService;