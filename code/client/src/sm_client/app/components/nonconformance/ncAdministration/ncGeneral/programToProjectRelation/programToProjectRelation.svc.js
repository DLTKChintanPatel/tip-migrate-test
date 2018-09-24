// LINT_TAG 65F5D17F635523CB2F51F97D188C1FF8661BE57FCFE646E602762A93E0D23B93
'use strict';

class ProgramToProjectRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProgramToProjectRelationService( dataService );
    }
}

ProgramToProjectRelationService.factory.$inject = [ 'dataService' ];
export default ProgramToProjectRelationService;
