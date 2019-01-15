// LINT_TAG 8CBD23FDEC55192EF6AE444BFEBC593E4E8A18927AF263FE5308FA30203D9BB9
'use strict';

class CACategoryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CACategoryService( dataService );
    }
}

CACategoryService.factory.$inject = [ 'dataService' ];
export default CACategoryService;
