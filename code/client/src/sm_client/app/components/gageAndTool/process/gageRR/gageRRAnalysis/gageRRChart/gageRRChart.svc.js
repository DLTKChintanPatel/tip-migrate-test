// LINT_TAG 2D07795C5BB6C274492332A5A82144DBA5E2FD67A1E415ACD014FEF8A8761A49
'use strict';

class GageRRChartService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GageRRChartService( dataService );
    }
}

GageRRChartService.factory.$inject = [ 'dataService' ];
export default GageRRChartService;
