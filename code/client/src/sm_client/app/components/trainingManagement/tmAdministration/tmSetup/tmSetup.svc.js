'use strict';

class TmSetupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmSetupService( dataService );
    }
}

TmSetupService.factory.$inject = [ 'dataService' ];
export default TmSetupService;