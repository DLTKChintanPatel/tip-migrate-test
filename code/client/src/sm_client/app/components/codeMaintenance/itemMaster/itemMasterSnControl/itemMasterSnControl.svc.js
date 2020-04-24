// LINT_TAG 7EAE66C54BFA77F80A45C819FE09D7D198FB9DDFFB65B85E17DFA6EE9C29A0EC
'use strict';

class itemMasterSnControlService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    // getItemMasterList(request){
    //     return this.dataService.getItemMasterList(request).then(result => result.data);
    // }

    getValidateSerialPattern(request) {
        return this.dataService.getValidateSerialPattern(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterSnControlService( dataService );
    }
}

itemMasterSnControlService.factory.$inject = [ 'dataService' ];
export default itemMasterSnControlService;
