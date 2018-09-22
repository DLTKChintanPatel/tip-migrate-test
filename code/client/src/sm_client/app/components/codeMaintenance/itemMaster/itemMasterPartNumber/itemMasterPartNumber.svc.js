// LINT_TAG 8D10F26BB5DFCA8F0F62F77921B49B457D77E0CEE50F6E715FBBFFA2BDF4E6EE
'use strict';

class itemMasterPartNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    // getItemMasterList(request){
    //     return this.dataService.getItemMasterList(request).then(result => result.data);
    // }

    validatePartNum(request){
        return this.dataService.validatePartNum(request).then(result => result.data);
    }

    getSnSetup(request){
        return this.dataService.getSnSetup(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterPartNumberService( dataService );
    }
}

itemMasterPartNumberService.factory.$inject = [ 'dataService' ];
export default itemMasterPartNumberService;
