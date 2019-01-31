// LINT_TAG B26866B7527F7C9116BD7FC8702002BABF8DC55F635C20956472503257D24460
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