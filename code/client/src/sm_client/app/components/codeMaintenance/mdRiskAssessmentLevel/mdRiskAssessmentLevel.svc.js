// LINT_TAG 89378041676820D9218BEBFAB31EF8819CC6E0DA365F2B705C6D9BB2819861CE
'use strict';

class MDRiskAssessmentLevelService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new MDRiskAssessmentLevelService( dataService );
    }
}

MDRiskAssessmentLevelService.factory.$inject = [ 'dataService' ];
export default MDRiskAssessmentLevelService;
