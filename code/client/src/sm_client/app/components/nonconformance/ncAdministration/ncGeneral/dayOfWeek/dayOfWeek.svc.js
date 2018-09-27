// LINT_TAG C73645498C5BF40E84CF2FE381E2D1E47D56DBC4C91A6FC5307F6CB5EAFD77BE
'use strict';

class DayOfWeekService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DayOfWeekService( dataService );
    }
}

DayOfWeekService.factory.$inject = [ 'dataService' ];
export default DayOfWeekService;
