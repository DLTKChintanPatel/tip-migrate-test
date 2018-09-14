'use strict';

class itemMasterIntegrationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    // getItemMasterList(request){
    //     return this.dataService.getItemMasterList(request).then(result => result.data);
    // }

    static factory ( dataService ) {
        return new itemMasterIntegrationService( dataService );
    }
}

itemMasterIntegrationService.factory.$inject = [ 'dataService' ];
export default itemMasterIntegrationService;
