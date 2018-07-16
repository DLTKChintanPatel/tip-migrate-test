'use strict';

class mdRoutingOpStepService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new mdRoutingOpStepService( dataService );
    }
}

mdRoutingOpStepService.factory.$inject = [ 'dataService' ];
export default mdRoutingOpStepService;