// LINT_TAG 92FB8FC22B740B9AA10E8BEC6EA0232BFAF511B044D033479CE22A4BA2ABA2EA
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
