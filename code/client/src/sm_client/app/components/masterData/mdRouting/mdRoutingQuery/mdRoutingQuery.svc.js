'use strict';

class mdRoutingQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new mdRoutingQueryService( dataService );
    }
}

mdRoutingQueryService.factory.$inject = [ 'dataService' ];
export default mdRoutingQueryService;