// LINT_TAG 8691E8E51EF7D1610D575D23734DD2B273E1749CDFC7ECB8BE8D2D9D4BC15677
'use strict';

class correctiveActionCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new correctiveActionCodeQueryService( dataService );
    }
}

correctiveActionCodeQueryService.factory.$inject = [ 'dataService' ];
export default correctiveActionCodeQueryService;