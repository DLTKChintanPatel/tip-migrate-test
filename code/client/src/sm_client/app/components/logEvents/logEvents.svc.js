// LINT_TAG D5C35538646970F1FC88732133FD0AB245315EEFB295C10F4F97FEA9B759B380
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