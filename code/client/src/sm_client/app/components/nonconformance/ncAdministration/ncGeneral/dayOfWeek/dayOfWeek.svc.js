// LINT_TAG 3E397F1022951EDD50ACF3FA85F64A7DE73C9DAEACC3E4B15C12771C15775545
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
