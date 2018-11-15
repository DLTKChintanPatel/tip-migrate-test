// LINT_TAG 6713C9D67B45F8E2477AC2E992055E390D7C60B084DA0DF7146E53EE7B0DC383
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
