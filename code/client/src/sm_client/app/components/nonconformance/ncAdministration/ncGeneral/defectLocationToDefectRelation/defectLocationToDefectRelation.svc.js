// LINT_TAG 25A8CFA5C96AD5E46259504FECA483CEDE4F7639C056FAD0CF09E3F7024F69B3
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
