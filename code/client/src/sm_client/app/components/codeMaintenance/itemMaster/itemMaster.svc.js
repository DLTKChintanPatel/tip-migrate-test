// LINT_TAG CBD53F4E2DB832E4665A8890AE851E26961AAE5140BC6BE9A6D21CAFE20F3127
'use strict';

class ItemMasterService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getPlanningApprovalTypes(params) {
        return this.dataService.getProgramCodeList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ItemMasterService( dataService );
    }
}

ItemMasterService.factory.$inject = [ 'dataService' ];
export default ItemMasterService;
