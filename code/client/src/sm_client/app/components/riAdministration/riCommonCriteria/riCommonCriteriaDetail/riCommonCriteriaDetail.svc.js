// LINT_TAG 25AB3C63842CB997396DD8F609A7A8B4E641719E1AA6B9856C41CB3F924D1C6D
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
