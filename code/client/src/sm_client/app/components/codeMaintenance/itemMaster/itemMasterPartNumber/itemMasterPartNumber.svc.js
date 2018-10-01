// LINT_TAG 97B42118FD4B77E318CEE1864FC0DE6FA0E7DE189CF64AFA82C45685FE94AEB7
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
