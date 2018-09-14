// LINT_TAG 2D4F69361BA5C3A3DD3459D17B227DDECB055461FE6954F6A49F488985C2317A
'use strict';

class itemMasterPartNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    // getItemMasterList(request){
    //     return this.dataService.getItemMasterList(request).then(result => result.data);
    // }

    static factory ( dataService ) {
        return new itemMasterPartNumberService( dataService );
    }
}

itemMasterPartNumberService.factory.$inject = [ 'dataService' ];
export default itemMasterPartNumberService;
