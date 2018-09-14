'use strict';

class StandardClosureService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new StandardClosureService( dataService );
    }
}

StandardClosureService.factory.$inject = [ 'dataService' ];
export default StandardClosureService;