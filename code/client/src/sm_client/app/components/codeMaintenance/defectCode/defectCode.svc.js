// LINT_TAG 5C8A127FA8E00BA8D4873EE241E7367E1F401220CD9228886C51ADAEEDB98D28
'use strict';

class DefectCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DefectCodeService( dataService );
    }
}

DefectCodeService.factory.$inject = [ 'dataService' ];
export default DefectCodeService;