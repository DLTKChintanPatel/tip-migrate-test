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
