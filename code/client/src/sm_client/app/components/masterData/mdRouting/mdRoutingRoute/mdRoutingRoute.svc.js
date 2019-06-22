'use strict';

class mdRoutingRouteService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new mdRoutingRouteService( dataService );
    }
}

mdRoutingRouteService.factory.$inject = [ 'dataService' ];
export default mdRoutingRouteService;