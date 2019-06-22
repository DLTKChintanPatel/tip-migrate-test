// LINT_TAG 92C3B22A21CA6CD395D76EE205E2AEC705A0906231C162DAEE456B00FEF5AE1E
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