// LINT_TAG 922CC0CF65322685A27FE202ED6E33599C78C54BA721AC03DA338E52B912CD12
'use strict';

class logEventsQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new logEventsQueryService( dataService );
    }
}

logEventsQueryService.factory.$inject = [ 'dataService' ];
export default logEventsQueryService;