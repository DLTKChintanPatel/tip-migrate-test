// LINT_TAG 9234503E12C0C41F92883E3BE1D7A41AD1BE77F0F4A5189A13B125C1D9C46F2E
'use strict';

class itemMasterListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    massUpdateItemMaster(request){
        return this.dataService.massUpdateItemMaster(request).then(result => result.data);
    }

    getBUObject(request){
        return this.dataService.getBUObject(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterListService( dataService );
    }
}

itemMasterListService.factory.$inject = [ 'dataService' ];
export default itemMasterListService;
