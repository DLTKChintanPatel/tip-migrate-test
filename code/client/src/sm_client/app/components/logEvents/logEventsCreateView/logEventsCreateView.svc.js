// LINT_TAG 4F0060D59A1335E4FAAE958BA67B32A0ACD9D522062C6D8F8A326C41189EA34C
'use strict';

class logEventsCreateViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new logEventsCreateViewService( dataService );
    }
}

logEventsCreateViewService.factory.$inject = [ 'dataService' ];
export default logEventsCreateViewService;
