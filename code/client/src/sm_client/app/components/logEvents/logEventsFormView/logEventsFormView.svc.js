// LINT_TAG D1752005100FD362CC8C17B0AC2FD33C8518D3AD379B857A195D0039AA4781BA
'use strict';

class logEventsFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new logEventsFormViewService( dataService );
    }
}

logEventsFormViewService.factory.$inject = [ 'dataService' ];
export default logEventsFormViewService;
