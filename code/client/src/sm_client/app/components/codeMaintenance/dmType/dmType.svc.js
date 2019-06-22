'use strict';

class DMTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DMTypeService( dataService );
    }
}

DMTypeService.factory.$inject = [ 'dataService' ];
export default DMTypeService;
