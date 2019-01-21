// LINT_TAG C51079D964B3B0ABB58C2D33707DFF632390F8977A0490660558DBFFD5B5227C
'use strict';

class processCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new processCodeQueryService( dataService );
    }
}

processCodeQueryService.factory.$inject = [ 'dataService' ];
export default processCodeQueryService;