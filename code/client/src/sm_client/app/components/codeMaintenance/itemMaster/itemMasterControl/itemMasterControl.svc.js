// LINT_TAG 9CFFEB2EEE3E08AF8B11198CAA3964388C3AF043C21028B863CA7ED839AC303E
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
