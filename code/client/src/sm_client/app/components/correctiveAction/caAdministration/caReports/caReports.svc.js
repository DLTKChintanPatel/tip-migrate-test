// LINT_TAG 65B291F36A0BF691AC44FA5C126AAA79F10E636F0968EFADC791E406EB7B8D5
'use strict';

class CaReportsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CaReportsService( dataService );
    }
}

CaReportsService.factory.$inject = [ 'dataService' ];
export default CaReportsService;
