// LINT_TAG 97CF2ACD96754D26473B9AACC5B832B54A1D806177D52335ECA8BFB0D8250641
'use strict';

class businessUnitLaborDataSyncService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new businessUnitLaborDataSyncService( dataService );
    }
}

businessUnitLaborDataSyncService.factory.$inject = [ 'dataService' ];
export default businessUnitLaborDataSyncService;
