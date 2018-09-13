// LINT_TAG 697DCFDB79E1A086BB79D3ED013F4794E3BE3CA95E776160AA6A099C256B1E53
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
