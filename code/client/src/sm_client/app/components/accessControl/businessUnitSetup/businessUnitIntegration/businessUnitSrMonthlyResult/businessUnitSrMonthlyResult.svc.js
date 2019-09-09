// LINT_TAG 27BFED12143066E881238A98929F4969A4BD16ACFA3EE4F4AD935D0EED2D0AB4
'use strict';

class businessUnitRiRoutingsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new businessUnitRiRoutingsService( dataService );
    }
}

businessUnitRiRoutingsService.factory.$inject = [ 'dataService' ];
export default businessUnitRiRoutingsService;
