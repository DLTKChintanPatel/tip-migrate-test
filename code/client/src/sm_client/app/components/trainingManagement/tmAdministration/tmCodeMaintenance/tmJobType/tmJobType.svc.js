'use strict';

class TmJobTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmJobTypeService( dataService );
    }
}

TmJobTypeService.factory.$inject = [ 'dataService' ];
export default TmJobTypeService;