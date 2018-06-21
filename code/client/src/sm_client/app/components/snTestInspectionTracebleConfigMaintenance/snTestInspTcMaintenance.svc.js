'use strict';

class SnTestInspTcMaintenanceService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SnTestInspTcMaintenanceService( dataService );
    }
}

SnTestInspTcMaintenanceService.factory.$inject = [ 'dataService' ];
export default SnTestInspTcMaintenanceService;
