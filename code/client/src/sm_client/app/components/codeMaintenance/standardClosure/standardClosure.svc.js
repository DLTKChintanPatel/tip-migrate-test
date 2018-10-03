// LINT_TAG CC9570B1E3DAE2FED2705BD033AE8F5312D83786FA74271F8B62D896AC3F05B5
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