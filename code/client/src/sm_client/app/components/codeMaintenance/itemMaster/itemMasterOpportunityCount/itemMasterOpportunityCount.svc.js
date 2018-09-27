// LINT_TAG 144E257A3A1121F78D6A3E0A8C7F86719C9CF2E0E1D118270B54FC3A1216E3E4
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
