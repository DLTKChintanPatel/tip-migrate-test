// LINT_TAG 8A905402E926BF7D65770C21E6A47E75265761FB0CBC7B9D2452993AB0187D34
'use strict';

class DispositionCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DispositionCodeService( dataService );
    }
}

DispositionCodeService.factory.$inject = [ 'dataService' ];
export default DispositionCodeService;