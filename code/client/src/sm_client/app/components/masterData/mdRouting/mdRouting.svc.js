// LINT_TAG A801B3E09B1F1238D4334EA92B37A5A8DE3F3ADB07E7750891587F33FE490CA1
'use strict';

class mdRoutingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSfePwadmin(params) {
        return this.dataService.getSFEPwAdmin(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new mdRoutingService( dataService );
    }
}

mdRoutingService.factory.$inject = [ 'dataService' ];
export default mdRoutingService;