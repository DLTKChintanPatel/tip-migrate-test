// LINT_TAG BDBA1577B4FF5D16703A80A644A2871A46C5BEACF626AB7958F7749DA2A89B17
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
