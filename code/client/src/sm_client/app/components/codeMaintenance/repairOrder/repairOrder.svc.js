'use strict';

class RepairOrderService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RepairOrderService( dataService );
    }
}

RepairOrderService.factory.$inject = [ 'dataService' ];
export default RepairOrderService;