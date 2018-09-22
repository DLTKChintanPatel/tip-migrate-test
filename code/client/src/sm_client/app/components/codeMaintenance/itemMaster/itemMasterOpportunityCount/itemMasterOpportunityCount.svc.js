// LINT_TAG 71F73FA04784BB9C5BA16DF4640CABCE44B33E14515B0B2A04D8709FFA55B899
'use strict';

class itemMasterOpportunityCountService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getOpportunityCountDataForItemMaster(request){
        return this.dataService.getOpportunityCountDataForItemMaster(request).then(result => result.data);
    }

    saveOrUpdateOpportunityCount(request){
        return this.dataService.saveOrUpdateOpportunityCount(request).then(result => result.data);
    }

    deleteOpportunityCount(request){
        return this.dataService.deleteOpportunityCount(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterOpportunityCountService( dataService );
    }
}

itemMasterOpportunityCountService.factory.$inject = [ 'dataService' ];
export default itemMasterOpportunityCountService;
