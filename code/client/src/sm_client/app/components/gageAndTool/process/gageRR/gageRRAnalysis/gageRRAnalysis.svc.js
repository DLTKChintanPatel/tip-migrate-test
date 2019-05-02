// LINT_TAG 246361AF0B6091239C20138FB1E784EEB3B7F8D3AE61995668C08E012CC718
'use strict';

class gageRRAnalysisService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new gageRRAnalysisService( dataService );
    }
}

gageRRAnalysisService.factory.$inject = [ 'dataService' ];
export default gageRRAnalysisService;
