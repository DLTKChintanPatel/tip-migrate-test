'use strict';

class itemMasterOpportunityCountService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getOpportunityCountDataForItemMaster(request){
        return this.dataService.getOpportunityCountDataForItemMaster(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterOpportunityCountService( dataService );
    }
}

itemMasterOpportunityCountService.factory.$inject = [ 'dataService' ];
export default itemMasterOpportunityCountService;
