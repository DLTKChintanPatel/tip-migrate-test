// LINT_TAG 3571419EC0CBD2FBEDAD6DE9DB98C704459D91860AA17E8C2A822776A08D7D9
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