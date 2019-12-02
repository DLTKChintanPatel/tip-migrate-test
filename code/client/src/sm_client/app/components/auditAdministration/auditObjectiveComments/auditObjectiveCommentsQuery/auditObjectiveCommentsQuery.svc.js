// LINT_TAG E2CDF8ADCB90EEFA46546C4304925664E71175FB2352E457C565084319FFD67D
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
