// LINT_TAG 1473617621AB3E614BF3F82CACF0D8C0B0B863944695C914F3BFF08291293A0A
'use strict';

class logEventsLogEventService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new logEventsLogEventService( dataService );
    }
}

logEventsLogEventService.factory.$inject = [ 'dataService' ];
export default logEventsLogEventService;
