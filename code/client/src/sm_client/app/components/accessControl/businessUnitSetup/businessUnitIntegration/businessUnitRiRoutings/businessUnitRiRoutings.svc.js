// LINT_TAG 309EB2D4D4C076A8FF8C52E6DC22095598C2AE03F85C22BE377A96F53D429332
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
