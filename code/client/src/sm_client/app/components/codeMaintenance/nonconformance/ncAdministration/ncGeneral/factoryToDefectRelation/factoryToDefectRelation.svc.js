// LINT_TAG 636C824026E5E16DDF02DCCC315082D89C374436EE3CD7125776E501ABE19E14
'use strict';

class FactoryToDefectRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FactoryToDefectRelationService( dataService );
    }
}

FactoryToDefectRelationService.factory.$inject = [ 'dataService' ];
export default FactoryToDefectRelationService;
