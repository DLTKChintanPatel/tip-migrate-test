'use strict';

class mdRoutingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new mdRoutingService( dataService );
    }
}

mdRoutingService.factory.$inject = [ 'dataService' ];
export default mdRoutingService;