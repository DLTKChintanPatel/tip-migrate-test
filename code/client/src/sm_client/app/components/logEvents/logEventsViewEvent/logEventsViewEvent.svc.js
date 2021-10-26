// LINT_TAG A0A19D019C3F8585427061903075C96027C1F861F42465E510F2F90690E9977E
'use strict';

class logEventsViewEventService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new logEventsViewEventService( dataService );
    }
}

logEventsViewEventService.factory.$inject = [ 'dataService' ];
export default logEventsViewEventService;
