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