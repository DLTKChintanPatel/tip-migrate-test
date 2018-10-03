// LINT_TAG 8C44F43920D9255EF087B81F2785E5BCF3AC0B24BFF1FF32F1199F281C2DFA47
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