'use strict';

class riSpecificCriteriaQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiSpecificCriteriaList(request){
        return this.dataService.getRiSpecificCriteriaList(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new riSpecificCriteriaQueryService( dataService );
    }
}

riSpecificCriteriaQueryService.factory.$inject = [ 'dataService' ];
export default riSpecificCriteriaQueryService;
