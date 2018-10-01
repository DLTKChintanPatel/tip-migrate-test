// LINT_TAG 87DB65FFB3078A53102E157361CC05A73190490E32C517D7C839597F32125166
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
