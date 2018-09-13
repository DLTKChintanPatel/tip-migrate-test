// LINT_TAG EAE825A40AC5ED62D1AD75ACEEDB1E358A9CD2705B3EF37431B3BCD2CA4B9694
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
