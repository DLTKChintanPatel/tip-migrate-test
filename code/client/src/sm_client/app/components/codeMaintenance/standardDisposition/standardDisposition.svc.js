// LINT_TAG 441AB4A4B2CBCBF13761CD608FD0B1009B4A237AABF24CA2F9ADE9FD1B6948D8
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