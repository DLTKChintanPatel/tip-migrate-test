// LINT_TAG 718E7387E0BC4CD6CB9BB884AD8041AFDAFB92C83CBD5B65520C28A62B0733A7
'use strict';

class logEventsListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new logEventsListService( dataService );
    }
}

logEventsListService.factory.$inject = [ 'dataService' ];
export default logEventsListService;