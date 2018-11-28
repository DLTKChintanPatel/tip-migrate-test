'use strict';

class riCommonCriteriaListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new riCommonCriteriaListService( dataService );
    }
}

riCommonCriteriaListService.factory.$inject = [ 'dataService' ];
export default riCommonCriteriaListService;
