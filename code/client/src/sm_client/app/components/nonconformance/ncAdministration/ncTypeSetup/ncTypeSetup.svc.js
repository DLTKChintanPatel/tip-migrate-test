'use strict';

class NcTypeSetupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcTypeSetupService( dataService );
    }
}

NcTypeSetupService.factory.$inject = [ 'dataService' ];
export default NcTypeSetupService;
