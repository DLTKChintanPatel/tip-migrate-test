// LINT_TAG BFE4B21CEC7FEA327F5AA207795797F5058F7144ED1CA392D4360861F6219387
'use strict';

class PartGroupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PartGroupService( dataService );
    }
}

PartGroupService.factory.$inject = [ 'dataService' ];
export default PartGroupService;
