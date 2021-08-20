// LINT_TAG B3924C61A2325D9AE4C07D256F393120034AC862B6BC4BBC7547DE5BDDF17E48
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