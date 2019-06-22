'use strict';

class riSpecificCriteriaListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new riSpecificCriteriaListService( dataService );
    }
}

riSpecificCriteriaListService.factory.$inject = [ 'dataService' ];
export default riSpecificCriteriaListService;
