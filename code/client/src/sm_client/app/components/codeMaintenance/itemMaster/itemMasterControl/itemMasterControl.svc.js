// LINT_TAG CB5B7A1FF660C0CA9335090C84F9112D8270D7BDA452022F3F13ACEC2E9E66CE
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
