// LINT_TAG DE5F0779DFCA59BFAF0CBDD2F1702E380E59E33CC10C978ADEFA018E3273467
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
