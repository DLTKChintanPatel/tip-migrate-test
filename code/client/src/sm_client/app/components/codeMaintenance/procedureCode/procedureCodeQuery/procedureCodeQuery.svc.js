// LINT_TAG AE87BBA5C13F8A53434EE813565550E6C79FF4076410C81055E654A28EA3C580
'use strict';

class procedureCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new procedureCodeQueryService( dataService );
    }
}

procedureCodeQueryService.factory.$inject = [ 'dataService' ];
export default procedureCodeQueryService;
