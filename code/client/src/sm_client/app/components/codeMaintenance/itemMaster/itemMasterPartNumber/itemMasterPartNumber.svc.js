// LINT_TAG F45387611A47D0F824377212183E589A2ED2107B572E8A322F0B082D5E7EB103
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
