// LINT_TAG C90FEFE88574F200766E737DC81FCFCC24961A19D93C4246F8D118FE3FBDAEA6
'use strict';

class DefectLocationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DefectLocationService( dataService );
    }
}

DefectLocationService.factory.$inject = [ 'dataService' ];
export default DefectLocationService;