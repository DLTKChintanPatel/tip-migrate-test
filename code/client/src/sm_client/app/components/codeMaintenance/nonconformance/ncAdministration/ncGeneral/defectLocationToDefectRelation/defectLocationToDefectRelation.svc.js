// LINT_TAG 7FC456D90F29E80BFB151CBA3F79E7618FF2B797F9C95CE7F8936577DFAC9D40
'use strict';

class DefectLocationToDefectRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DefectLocationToDefectRelationService( dataService );
    }
}

DefectLocationToDefectRelationService.factory.$inject = [ 'dataService' ];
export default DefectLocationToDefectRelationService;
