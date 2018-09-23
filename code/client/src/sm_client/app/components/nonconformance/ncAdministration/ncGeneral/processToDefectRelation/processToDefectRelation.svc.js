// LINT_TAG CC8628FA9B7BE0DA14E94D16711A868AB323E0D73409E9EA6FB9AEACD53F432F
'use strict';

class ProcessToDefectRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProcessToDefectRelationService( dataService );
    }
}

ProcessToDefectRelationService.factory.$inject = [ 'dataService' ];
export default ProcessToDefectRelationService;
