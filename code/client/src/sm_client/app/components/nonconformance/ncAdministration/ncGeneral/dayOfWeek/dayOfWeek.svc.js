// LINT_TAG 65F049E601A6CCD15B05B71A769C73638AEBDCB4F10F700AAAEB1A8A5A7133EF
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
