// LINT_TAG B4809347E61BFC09F4772EA6497A69FFE46A6793BDC2A156EE31EC6C3CEFF972
'use strict';

class ClauseToCommonRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ClauseToCommonRelationService( dataService );
    }
}

ClauseToCommonRelationService.factory.$inject = [ 'dataService' ];
export default ClauseToCommonRelationService;
