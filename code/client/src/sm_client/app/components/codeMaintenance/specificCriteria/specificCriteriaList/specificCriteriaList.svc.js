'use strict';

class specificCriteriaListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new specificCriteriaListService( dataService );
    }
}

specificCriteriaListService.factory.$inject = [ 'dataService' ];
export default specificCriteriaListService;
