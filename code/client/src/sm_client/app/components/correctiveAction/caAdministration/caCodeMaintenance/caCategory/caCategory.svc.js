// LINT_TAG AD4E57B8E7BB25BAA224DEAA75F0DF187425869D8B0ACC4F17B37102A12E5B7D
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
