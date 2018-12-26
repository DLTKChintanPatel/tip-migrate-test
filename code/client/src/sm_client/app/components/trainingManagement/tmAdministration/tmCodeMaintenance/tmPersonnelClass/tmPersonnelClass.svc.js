'use strict';

class TmPersonnelClassService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmPersonnelClassService( dataService );
    }
}

TmPersonnelClassService.factory.$inject = [ 'dataService' ];
export default TmPersonnelClassService;