// LINT_TAG AD99D267E8564D5616F8C01AB254BCD9B3DF6CD7AF11AC78572BD8B340837CDB
'use strict';

class businessUnitDpmResultsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new businessUnitDpmResultsService( dataService );
    }
}

businessUnitDpmResultsService.factory.$inject = [ 'dataService' ];
export default businessUnitDpmResultsService;
