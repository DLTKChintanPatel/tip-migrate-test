// LINT_TAG 89378041676820D9218BEBFAB31EF8819CC6E0DA365F2B705C6D9BB2819861CE
'use strict';

class CARiskAssessmentLevelService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CARiskAssessmentLevelService( dataService );
    }
}

CARiskAssessmentLevelService.factory.$inject = [ 'dataService' ];
export default CARiskAssessmentLevelService;
