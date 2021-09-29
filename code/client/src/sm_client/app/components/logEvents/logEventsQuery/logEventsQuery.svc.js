// LINT_TAG 7A8512401C858EBAA14EECBB689DD209771D9C13CBC20AC8437EC914A01B8C3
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