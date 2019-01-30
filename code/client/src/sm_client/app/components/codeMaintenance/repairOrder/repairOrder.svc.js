// LINT_TAG 6A14509F67C027C5DE3DE8DAB44A58B59EF48E41214DB3C0AA76C6847B053CD9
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