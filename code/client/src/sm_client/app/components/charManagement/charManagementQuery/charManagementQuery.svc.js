// LINT_TAG 9F13F410852B1374D4B91CEFE3BE4D778C88590AAC9FCFE6FF70567FD5422A83
'use strict';

class CharManagementQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new CharManagementQueryService( dataService );
    }
}

CharManagementQueryService.factory.$inject = [ 'dataService' ];
export default CharManagementQueryService;
