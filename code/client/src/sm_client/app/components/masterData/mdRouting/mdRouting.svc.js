// LINT_TAG 233F21834CACA8CD97FE699119AFC8A4187ECA1000802156E12576D3F5C27DB4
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