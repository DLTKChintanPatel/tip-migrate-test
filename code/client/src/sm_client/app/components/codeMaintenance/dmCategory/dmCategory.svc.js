// LINT_TAG C54C8FAB7C56446680D13D606019636BD7C1AFD2C2F7BCD1FD75890465D1D52F
'use strict';

class DMCategoryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DMCategoryService( dataService );
    }
}

DMCategoryService.factory.$inject = [ 'dataService' ];
export default DMCategoryService;
