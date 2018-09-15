// LINT_TAG AA6BEFBDE0B13585078745B420EAECC6A7438FAB47051E3A2674662694D947A1
'use strict';

class ItemMasterService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ItemMasterService( dataService );
    }
}

ItemMasterService.factory.$inject = [ 'dataService' ];
export default ItemMasterService;
