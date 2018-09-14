// LINT_TAG 74FA7203899439FA088507D1C3E212A8C070FA05B6AEA95196E2FB8200CFC9A4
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
