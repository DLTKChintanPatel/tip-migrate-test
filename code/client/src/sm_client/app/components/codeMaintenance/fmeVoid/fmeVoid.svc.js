// LINT_TAG A9B7695EBBADE6B689D2DF8163FFCA238D3F09B7A81F63C67D7F0D8039B96834
'use strict';

class FMEVoidService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FMEVoidService( dataService );
    }
}

FMEVoidService.factory.$inject = [ 'dataService' ];
export default FMEVoidService;
