// LINT_TAG A8D40216588D453F4043C7B3F54B50BE9C0DC572A71FE7E3CD5A610F40A5C03D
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
