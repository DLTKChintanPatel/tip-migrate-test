'use strict';

class tcManageIndentureConfigService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateGSerialAssign(request){
        return this.dataService.updateGSerialAssign( request ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new tcManageIndentureConfigService( dataService );
    }
}

tcManageIndentureConfigService.factory.$inject = [ 'dataService' ];
export default tcManageIndentureConfigService;