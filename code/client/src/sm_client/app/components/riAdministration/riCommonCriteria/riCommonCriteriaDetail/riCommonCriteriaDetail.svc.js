'use strict';

class riCommonCriteriaDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCommCritDescriptionListsData(request){
        return this.dataService.getCommCritDescriptionListsData(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new riCommonCriteriaDetailService( dataService );
    }
}

riCommonCriteriaDetailService.factory.$inject = [ 'dataService' ];
export default riCommonCriteriaDetailService;
