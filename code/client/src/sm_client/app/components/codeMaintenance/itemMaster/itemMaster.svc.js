// LINT_TAG EE25202041C8993AD8A0AA6B0B794173452F4EE6A5F2956F9582E357FDBBCEFC
'use strict';

class ItemMasterService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getPlanningApprovalTypes(params) {
        return this.dataService.getPlanningApprovalTypeList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ItemMasterService( dataService );
    }
}

ItemMasterService.factory.$inject = [ 'dataService' ];
export default ItemMasterService;
