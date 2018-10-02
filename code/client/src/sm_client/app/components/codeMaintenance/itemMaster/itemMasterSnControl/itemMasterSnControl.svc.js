// LINT_TAG 17E99EC7412D3D41D68CADBE9ECF3904ED43094D2B1FB30A18B982C2FE31B519
'use strict';

class itemMasterSnControlService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    // getItemMasterList(request){
    //     return this.dataService.getItemMasterList(request).then(result => result.data);
    // }

    getValidateSerialPattern(request){
        return this.dataService.getValidateSerialPattern(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterSnControlService( dataService );
    }
}

itemMasterSnControlService.factory.$inject = [ 'dataService' ];
export default itemMasterSnControlService;
