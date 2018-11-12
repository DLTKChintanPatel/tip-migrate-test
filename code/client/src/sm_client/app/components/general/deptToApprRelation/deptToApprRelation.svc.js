// LINT_TAG F8627D3AB95E725B07CE7C060E4653C15E08EA22A0D4DA8A611CA593FA47E1E7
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
