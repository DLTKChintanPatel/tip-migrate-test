// LINT_TAG 7E4A8EF91D24EA3AC1F7060526F580BC53BDDE63AEF1D4BE1B59C133B827127E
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