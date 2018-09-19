// LINT_TAG DCBF7CAECD0B01813795BB1108EAC2CCB343CE15E6ABC730BE0E885DF1929E4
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