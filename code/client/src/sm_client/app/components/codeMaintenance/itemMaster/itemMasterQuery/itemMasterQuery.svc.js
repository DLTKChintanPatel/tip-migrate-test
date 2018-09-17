// LINT_TAG C09787F0F642D3C584F3C9BF56683DB6C00B375C8F9CBE37A51F5E3D246C0B9F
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
