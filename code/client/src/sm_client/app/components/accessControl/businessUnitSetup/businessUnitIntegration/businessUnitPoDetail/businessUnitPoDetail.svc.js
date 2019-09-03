// LINT_TAG 67CE203AAD98B1FF6F5A25B88401EB2B65BFEB491EA18F7F40BF0C6BE1BEBDE9
'use strict';

class businessUnitPoDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new businessUnitPoDetailService( dataService );
    }
}

businessUnitPoDetailService.factory.$inject = [ 'dataService' ];
export default businessUnitPoDetailService;
