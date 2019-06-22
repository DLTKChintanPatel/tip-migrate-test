'use strict';

class specificCriteriaQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSpecificCriteriaList(request){
        return this.dataService.getSpecificCriteriaList(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new specificCriteriaQueryService( dataService );
    }
}

specificCriteriaQueryService.factory.$inject = [ 'dataService' ];
export default specificCriteriaQueryService;
