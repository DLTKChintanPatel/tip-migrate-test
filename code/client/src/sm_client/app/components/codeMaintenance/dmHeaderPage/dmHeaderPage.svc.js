// LINT_TAG 6D7380C0833B9FA2104EA00D7B32623D96DBBDEE507A0DA6F06DFC97F4A04CA0
'use strict';

class DmHeaderPageService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DmHeaderPageService( dataService );
    }
}

DmHeaderPageService.factory.$inject = [ 'dataService' ];
export default DmHeaderPageService;


