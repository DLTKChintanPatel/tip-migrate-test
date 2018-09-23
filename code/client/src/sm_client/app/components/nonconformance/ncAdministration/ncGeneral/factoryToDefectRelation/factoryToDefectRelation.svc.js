// LINT_TAG DBD300884BE68F3756914783BB0A545074D524AA1BB1D54C47D157ADAC701AA0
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
