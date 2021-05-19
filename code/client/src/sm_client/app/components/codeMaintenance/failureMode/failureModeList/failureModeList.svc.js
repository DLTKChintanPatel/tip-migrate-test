// LINT_TAG D7E0BC0C7E8F4DB9B77A71CF9ED64B9A5F82BD41D8150B49B676D5F81CC72A34
'use strict';

class failureModeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new failureModeListService( dataService );
    }
}

failureModeListService.factory.$inject = [ 'dataService' ];
export default failureModeListService;