// LINT_TAG CF0A08FF1E0F54D692DB8512DE49489B90ABFE62A5B4E0135640933184567144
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
