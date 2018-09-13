// LINT_TAG A7964516AEC03BEBDAAE1DE32A6B06F3A6528C2A829810E7B632C2AB874F161A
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
