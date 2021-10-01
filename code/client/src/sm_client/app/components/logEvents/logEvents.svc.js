// LINT_TAG 863D97F804B38F2E7E1F545A1EB211E7A5CF7E92967B7D4B567A158D4CDA4866
'use strict';

class LogEventsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new LogEventsService( dataService );
    }
}

LogEventsService.factory.$inject = [ 'dataService' ];
export default LogEventsService;