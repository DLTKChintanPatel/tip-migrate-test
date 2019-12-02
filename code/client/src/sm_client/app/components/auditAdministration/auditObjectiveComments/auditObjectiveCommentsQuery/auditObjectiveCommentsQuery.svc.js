'use strict';
import $log from 'hlog';

class AuditObjectiveCommentsQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getObjectiveComments ( request ) {
        return this.dataService.findMemoTextListAM( request ).then( result => result.data );
    }

    static factory (dataService) {
        return new AuditObjectiveCommentsQueryService(dataService);
    }
}

AuditObjectiveCommentsQueryService.factory.$inject = [ 'dataService' ];

export default AuditObjectiveCommentsQueryService;
