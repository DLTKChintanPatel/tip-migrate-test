// LINT_TAG 6BC16DD7DE10213CC74AF61E6D37DA484B2EA452E582C4E63912DDEBC03DA52C
'use strict';

class PartGroupToCommonRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PartGroupToCommonRelationService( dataService );
    }
}

PartGroupToCommonRelationService.factory.$inject = [ 'dataService' ];
export default PartGroupToCommonRelationService;
