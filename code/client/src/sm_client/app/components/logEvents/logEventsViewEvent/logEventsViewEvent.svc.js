// LINT_TAG 1D249ECF3FFE6124E52A955C9C5120FC76DA79087E4A4D0EFCB329F27F4C00D9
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
