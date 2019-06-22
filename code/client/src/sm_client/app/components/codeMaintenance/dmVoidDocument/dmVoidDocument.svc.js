// LINT_TAG 18DF23347A987F6376F08C83DA9C46AA771FA86D8210066E7C746F06F159148C
'use strict';

class DMVoidDocumentService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DMVoidDocumentService( dataService );
    }
}

DMVoidDocumentService.factory.$inject = [ 'dataService' ];
export default DMVoidDocumentService;
