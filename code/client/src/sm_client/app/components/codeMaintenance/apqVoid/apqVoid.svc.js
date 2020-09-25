// LINT_TAG A3B7F56C07C038F81C0CA7960CF39F13B4098905DDAA574AB6F8BC3CE02A85A1
'use strict';

class APQVoidService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new APQVoidService( dataService );
    }
}

APQVoidService.factory.$inject = [ 'dataService' ];
export default APQVoidService;
