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
