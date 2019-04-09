// LINT_TAG D2D2CA1998F4F502D57BA00F34FFF20BF6DF42466D993C238D84125B6D944430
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
