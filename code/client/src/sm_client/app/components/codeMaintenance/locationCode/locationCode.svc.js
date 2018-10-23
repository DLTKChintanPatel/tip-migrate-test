// LINT_TAG 47BF8697F0623C48A3669055A806E1EA362B009428BF216A05E47E1DF6A19E59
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
