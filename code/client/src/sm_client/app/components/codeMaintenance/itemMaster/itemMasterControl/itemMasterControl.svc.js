// LINT_TAG F739DCAE13FE8E1ECBAB7E0F6444461A1D0A5174F6FAD73E1BB75AB9706703EE
'use strict';

class itemMasterControlService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getItemMasterHoldList(request){
        return this.dataService.getItemMasterHoldList(request).then(result => result.data);
    }

    getItemMasterAuditTrail(request){
        return this.dataService.getItemMasterAuditTrail(request).then(result => result.data);
    }

    saveOrUpdateItemMasterHold(request){
        return this.dataService.saveOrUpdateItemMasterHold(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterControlService( dataService );
    }
}

itemMasterControlService.factory.$inject = [ 'dataService' ];
export default itemMasterControlService;
