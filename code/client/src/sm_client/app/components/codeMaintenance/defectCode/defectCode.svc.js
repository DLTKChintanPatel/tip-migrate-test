// LINT_TAG BFB894AD19C954A962EFBD6B82DC31F6ED87A2FC508F8BD904A4D4179753FFF2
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