// LINT_TAG 94BBB113F870329AC9D689A3C17FA6360802FEA5FA4B604A91607E72B27EE078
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
