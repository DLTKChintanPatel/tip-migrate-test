// LINT_TAG 97CF7F136CACF529E3BFED6A2F6EE63B731C761F55A75FAD1EA655CE061A3837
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
