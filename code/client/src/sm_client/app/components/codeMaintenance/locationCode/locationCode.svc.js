// LINT_TAG 86455BB230AD763F9B0957E93583E7604D8DC2D020CFEA992DBE0E302D863856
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
