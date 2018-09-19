// LINT_TAG 78C277B2E3FFBFA13889DD8254130FF54C6D610FDA65373F69553DD65838F456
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
