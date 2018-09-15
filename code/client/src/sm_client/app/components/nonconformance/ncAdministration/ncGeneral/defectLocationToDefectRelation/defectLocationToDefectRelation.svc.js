// LINT_TAG 2495D9DD02A10F5ED990AFE6F55A064F388E5CFE851248A37BFE44F36499AC1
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
