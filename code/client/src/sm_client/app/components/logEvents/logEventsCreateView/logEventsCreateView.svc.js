// LINT_TAG E56FDD3812F9E88B23DD4C6F12DD3EF38CEBA31637F1BC820625866DB54720BE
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
