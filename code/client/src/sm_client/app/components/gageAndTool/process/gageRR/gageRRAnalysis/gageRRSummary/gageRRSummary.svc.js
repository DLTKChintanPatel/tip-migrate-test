// LINT_TAG EF88E615E11BA5E1907BE1C6FFF73B98A035AF94749FD0FA6F636077FA530308
'use strict';

class gageRRSummaryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new gageRRSummaryService( dataService );
    }
}

gageRRSummaryService.factory.$inject = [ 'dataService' ];
export default gageRRSummaryService;
