'use strict';

class GTTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GTTypeService( dataService );
    }
}

GTTypeService.factory.$inject = [ 'dataService' ];
export default GTTypeService;
