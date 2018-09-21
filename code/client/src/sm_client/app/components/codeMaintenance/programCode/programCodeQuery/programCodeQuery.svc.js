// LINT_TAG 1996F7E1B1232FA4409593D3A66FCF7AE0747B291F2383198A83D2F19EC50A3B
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