// LINT_TAG 46DECE46784BCD06D3B80C658DA3777601EEF6566E511E872D446FB8332ED058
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
