// LINT_TAG 1B6DB24A9F53312BABC02144E5CA5AC1242ED6AC425DA83C030CDD1EB97B5586
'use strict';

class causeCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new causeCodeQueryService( dataService );
    }
}

causeCodeQueryService.factory.$inject = [ 'dataService' ];
export default causeCodeQueryService;