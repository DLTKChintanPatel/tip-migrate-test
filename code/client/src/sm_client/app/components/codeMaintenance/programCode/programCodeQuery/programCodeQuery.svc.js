// LINT_TAG B444F2D4D97334FC71BD057B6406F0101863B65734A4EE78A15D96F9245AE08C
'use strict';

class programCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeQueryService( dataService );
    }
}

programCodeQueryService.factory.$inject = [ 'dataService' ];
export default programCodeQueryService;