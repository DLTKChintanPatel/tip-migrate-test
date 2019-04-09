// LINT_TAG 75F170DC47A2F724776AC710125B5C1E61D0A8480CD3C356CDBF8CFFC81C01E8
'use strict';

class GageRRAppraiserService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GageRRAppraiserService( dataService );
    }
}

GageRRAppraiserService.factory.$inject = [ 'dataService' ];
export default GageRRAppraiserService;
