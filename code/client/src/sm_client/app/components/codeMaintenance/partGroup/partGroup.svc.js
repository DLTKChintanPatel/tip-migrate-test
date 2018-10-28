// LINT_TAG 779389585659DF37A0BFDB658B9F6515600B41E96BD60DCCA430DEFDC961814D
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
