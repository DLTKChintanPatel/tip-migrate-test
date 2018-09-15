// LINT_TAG FAE0B978CFA93F3B0C9AF87662BEF319411D7CAACC367F6B05B64B7B112A0C4F
'use strict';

class dispositionCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dispositionCodeListService( dataService );
    }
}

dispositionCodeListService.factory.$inject = [ 'dataService' ];
export default dispositionCodeListService;