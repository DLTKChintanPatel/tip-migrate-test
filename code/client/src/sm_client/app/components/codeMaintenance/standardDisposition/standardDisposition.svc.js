// LINT_TAG AB9C42760D727D64461D3606C04C66E34B4B31B0C5EF34845905CD2F250EBA84
'use strict';

class StandardDispositionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new StandardDispositionService( dataService );
    }
}

StandardDispositionService.factory.$inject = [ 'dataService' ];
export default StandardDispositionService;