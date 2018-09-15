// LINT_TAG 9FD799636C1B79EB6B4B0AC8B052308A111F508ED83EC012A8D7B37F55C28E37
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