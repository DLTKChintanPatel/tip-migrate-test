// LINT_TAG 5DA9ADF638EA50B0F16007DEAB3BC3494FB0F18501198D37D9EEB6D810C7A358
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
