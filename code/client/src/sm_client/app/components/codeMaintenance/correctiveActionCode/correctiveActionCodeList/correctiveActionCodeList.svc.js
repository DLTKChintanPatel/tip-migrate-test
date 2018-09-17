// LINT_TAG 93A9030140A9C188D327A4CCF84B196619BF33EC3A934D03AE6477CD7EBB411F
'use strict';

class correctiveActionCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new correctiveActionCodeListService( dataService );
    }
}

correctiveActionCodeListService.factory.$inject = [ 'dataService' ];
export default correctiveActionCodeListService;