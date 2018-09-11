'use strict';

class BinLocationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new BinLocationService( dataService );
    }
}

BinLocationService.factory.$inject = [ 'dataService' ];
export default BinLocationService;