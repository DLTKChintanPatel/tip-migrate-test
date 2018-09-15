// LINT_TAG A095B1061D1CBA92A0F56EEAC59B56B7C6B7517ED4B9EE126B359F7E2E63FAE0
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