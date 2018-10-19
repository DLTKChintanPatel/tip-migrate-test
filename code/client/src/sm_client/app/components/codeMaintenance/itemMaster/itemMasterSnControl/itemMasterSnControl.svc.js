// LINT_TAG E345F2066EDFEDAB180C926ABD7D64413DD9025C140A6EBA7274F152640F0BD
'use strict';

class itemMasterSnControlService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    // getItemMasterList(request){
    //     return this.dataService.getItemMasterList(request).then(result => result.data);
    // }

    getSnSetup(request){
        return this.dataService.getSnSetup(request).then(result => result.data);
    }
    
    getValidateSerialPattern(request){
        return this.dataService.getValidateSerialPattern(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterSnControlService( dataService );
    }
}

itemMasterSnControlService.factory.$inject = [ 'dataService' ];
export default itemMasterSnControlService;
