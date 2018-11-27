// LINT_TAG 6618068CD351524D3C7476402BBC338CC80BBC077729DCFFDA64B72C6CAA68C
'use strict';

class DefectToFactoryRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DefectToFactoryRelationService( dataService );
    }
}

DefectToFactoryRelationService.factory.$inject = [ 'dataService' ];
export default DefectToFactoryRelationService;
