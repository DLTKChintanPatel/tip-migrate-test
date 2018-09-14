// LINT_TAG 931E6233EBD159CE29428BD8ACD7C5A53FC91D215AE49C74117E5FF8AD066659
'use strict';

class dispositionCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dispositionCodeQueryService( dataService );
    }
}

dispositionCodeQueryService.factory.$inject = [ 'dataService' ];
export default dispositionCodeQueryService;