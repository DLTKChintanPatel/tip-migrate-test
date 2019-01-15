// LINT_TAG DD9FE992F1BDA213FBA933301C306CB4E0D7D6AAB982B06C4C51350C1A15310F
'use strict';

class tmPersonnelTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmPersonnelTypeQueryService( dataService );
    }
}

tmPersonnelTypeQueryService.factory.$inject = [ 'dataService' ];
export default tmPersonnelTypeQueryService;