// LINT_TAG 3F16FA88CFF5C24A9D5C1DD0AAF3F0B9412B2FE5C95CFB29710BBAD9EA20C7CC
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
