'use strict';

class FracasService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FracasService( dataService );
    }
}

FracasService.factory.$inject = [ 'dataService' ];
export default FracasService;