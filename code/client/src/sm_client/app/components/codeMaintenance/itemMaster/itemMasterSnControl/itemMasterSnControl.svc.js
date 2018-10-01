// LINT_TAG 6343752C3ED27DD8DD495789F2EBCAE929ED28E37E70C323EA70FF4A30598888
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
