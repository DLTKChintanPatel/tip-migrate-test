// LINT_TAG F315192DCF9CB78396F10A977AD06504D11714C57B6CB4150AE0919228FE9D84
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