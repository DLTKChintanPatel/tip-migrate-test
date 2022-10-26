// LINT_TAG 1EEAF2F7E277397AE5FE0B778B9DF52CBB5B30455F9356E3F236979C1233734D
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
