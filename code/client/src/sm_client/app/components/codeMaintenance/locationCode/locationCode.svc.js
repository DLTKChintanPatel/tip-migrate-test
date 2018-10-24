// LINT_TAG F20B37F1596015C8461A82D6DFB8D339814F27DF110B4AD69A8FACD21E2F043C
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
