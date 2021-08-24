// LINT_TAG CA32AC1030F4AEC3E7AFF1ECB4D1D5D605349D8947D90C3E98183A931ACBAE62
'use strict';

class changeDispositionQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getChangeDispositionList( params ) {
        return this.dataService.getChangeDispositionList( params ).then(data => data);
    }

    static factory ( dataService ) {
        return new changeDispositionQueryService( dataService );
    }
}

changeDispositionQueryService.factory.$inject = [ 'dataService' ];
export default changeDispositionQueryService;