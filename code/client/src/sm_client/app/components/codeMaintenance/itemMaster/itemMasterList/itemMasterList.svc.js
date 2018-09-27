// LINT_TAG FD407A961B12732B70487EF8135A63E681EE9BFE6D40D22A05477508FA021A9C
'use strict';

class itemMasterListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    massUpdateItemMaster(request){
        return this.dataService.massUpdateItemMaster(request).then(result => result.data);
    }

    getBUObject(request){
        return this.dataService.getBUObject(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterListService( dataService );
    }
}

itemMasterListService.factory.$inject = [ 'dataService' ];
export default itemMasterListService;
