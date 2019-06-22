// LINT_TAG F4F8A59E2F8DB7333A93E0B3C6EDD56B5574F60AA4B79CC2E08D65610B40095F
'use strict';

class TmPersonnelMasterService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmPersonnelMasterService( dataService );
    }
}

TmPersonnelMasterService.factory.$inject = [ 'dataService' ];
export default TmPersonnelMasterService;
