// LINT_TAG 6882752FFD483E56027D5F529A873E207D1B53EE360EB6D321A761B4E9DB61FA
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
