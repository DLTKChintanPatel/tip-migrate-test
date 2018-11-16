// LINT_TAG 4387277600EBA46067561E51FD0C3372F40959FD330251A95BB83342A3306AF2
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
