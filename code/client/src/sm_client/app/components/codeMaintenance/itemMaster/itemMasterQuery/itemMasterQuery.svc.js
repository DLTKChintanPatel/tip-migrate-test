// LINT_TAG 6860EDD61F1C3613C76AC86774F1556FB4CA14CE427B4344FF9CE8140F88E15D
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
