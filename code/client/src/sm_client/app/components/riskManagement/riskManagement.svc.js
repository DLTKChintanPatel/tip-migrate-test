'use strict';
class RiskManagementService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiskManagementService( dataService );
    }
}

RiskManagementService.factory.$inject = [ 'dataService' ];
export default RiskManagementService;

