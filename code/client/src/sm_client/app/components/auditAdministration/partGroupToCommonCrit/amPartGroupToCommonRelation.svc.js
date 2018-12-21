// LINT_TAG 4CB31E43FF5DED64609BB0DF67D6E9D1CDE688E1B2FC980D3EB6308D373D6507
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
