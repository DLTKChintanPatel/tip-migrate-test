// LINT_TAG B0FCB3B2E68347DAC226350A2667A6D8D8BEA01797E735F92DC1AE369613AAA2
'use strict';

class DmHeaderPageService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DmHeaderPageService( dataService );
    }
}

DmHeaderPageService.factory.$inject = [ 'dataService' ];
export default DmHeaderPageService;


