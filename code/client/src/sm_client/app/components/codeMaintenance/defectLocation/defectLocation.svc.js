'use strict';

class DefectLocationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DefectLocationService( dataService );
    }
}

DefectLocationService.factory.$inject = [ 'dataService' ];
export default DefectLocationService;