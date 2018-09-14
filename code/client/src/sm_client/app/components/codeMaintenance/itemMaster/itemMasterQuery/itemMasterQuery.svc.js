// LINT_TAG AD3FCE42DB7C2ECB05B64BFAAF334F928FBD16AC460B47D584556150AC7B289
'use strict';

class itemMasterQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getItemMasterList(request){
        return this.dataService.getItemMasterList(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterQueryService( dataService );
    }
}

itemMasterQueryService.factory.$inject = [ 'dataService' ];
export default itemMasterQueryService;
