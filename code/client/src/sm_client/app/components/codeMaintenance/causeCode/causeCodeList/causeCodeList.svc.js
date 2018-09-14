// LINT_TAG A1A77FDEE5FE42C5D92D5C465B6217EE0F8DC50E2889ADFD509485B2E788AA0E
'use strict';

class causeCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new causeCodeListService( dataService );
    }
}

causeCodeListService.factory.$inject = [ 'dataService' ];
export default causeCodeListService;