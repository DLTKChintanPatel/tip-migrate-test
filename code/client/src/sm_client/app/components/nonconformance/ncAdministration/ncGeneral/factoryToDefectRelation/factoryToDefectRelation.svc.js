// LINT_TAG FE8C9020133B6C71355F2D3C99F2884DEECC2C1833ADCBE2624333A3133E25A2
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
