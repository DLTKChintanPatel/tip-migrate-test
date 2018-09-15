// LINT_TAG DB00FB4BB995A1D82F16B6164C0162B66EB29B035AE632D81A0DEB786B70ADE7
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
