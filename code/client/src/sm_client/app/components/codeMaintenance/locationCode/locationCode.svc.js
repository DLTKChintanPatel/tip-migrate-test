// LINT_TAG 633676DBD80F0DA30667DF2A380970502820AE9293802159F1BD315CEEFFCED9
'use strict';

class LocationCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new LocationCodeService( dataService );
    }
}

LocationCodeService.factory.$inject = [ 'dataService' ];
export default LocationCodeService;
