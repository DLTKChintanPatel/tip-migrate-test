// LINT_TAG 6E793C9A4A7B372B381CD7AE731EA25CEF11C2A2C24ABB54541203DDBB872B96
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
