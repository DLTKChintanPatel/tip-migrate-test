'use strict';

class GageRRAnalysisService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GageRRAnalysisService( dataService );
    }
}

GageRRAnalysisService.factory.$inject = [ 'dataService' ];
export default GageRRAnalysisService;
