// LINT_TAG B9982EE4FFCFF36490FDE559B27D996CBA0F8CF36867B4167902B61197E8FD83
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
