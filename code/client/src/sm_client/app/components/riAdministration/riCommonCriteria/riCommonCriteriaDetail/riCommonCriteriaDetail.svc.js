// LINT_TAG 7FCC91C11E0AB989D46FD050F6FF5DB96AECE73CF92CD823273FE3CB6AA255EB
'use strict';

class riCommonCriteriaDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCommCritDescriptionListsData(request){
        return this.dataService.getCommCritDescriptionListsData(request).then(result => result.data);
    }
    
    getRiCommCritHistory(request){
        return this.dataService.getRiCommCritHistory(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new riCommonCriteriaDetailService( dataService );
    }
}

riCommonCriteriaDetailService.factory.$inject = [ 'dataService' ];
export default riCommonCriteriaDetailService;
