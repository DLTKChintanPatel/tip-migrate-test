'use strict';

class NcVoidService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcVoidService( dataService );
    }
}

NcVoidService.factory.$inject = [ 'dataService' ];
export default NcVoidService;
