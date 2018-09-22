// LINT_TAG F3C94CA5C06AD4F97AE1974C29919E4378E19EDA98F0B593B879D9764BDA8C0C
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
