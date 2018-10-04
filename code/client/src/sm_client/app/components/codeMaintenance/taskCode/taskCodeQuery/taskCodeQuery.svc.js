// LINT_TAG 9000CE09F4981DA3AA6177A05816700B6F830BCAA4339788C611022190E9B791
'use strict';

class taskCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new taskCodeQueryService( dataService );
    }
}

taskCodeQueryService.factory.$inject = [ 'dataService' ];
export default taskCodeQueryService;