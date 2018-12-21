// LINT_TAG D06C5AC2833A0EECD919093A8547F4A711251FE74DAD6337BFA4A26D53D11C43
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
