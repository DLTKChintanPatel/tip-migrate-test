'use strict';

class itemMasterAlternatePartsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getAlternatePartListForItemMaster(request){
        return this.dataService.getAlternatePartListForItemMaster(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterAlternatePartsService( dataService );
    }
}

itemMasterAlternatePartsService.factory.$inject = [ 'dataService' ];
export default itemMasterAlternatePartsService;
