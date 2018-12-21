// LINT_TAG 81A58511E544E7C56DE33C869139B8D0F74058B49BB78357BF1BFF84B6330E39
'use strict';

class AuditTypeToCommonRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AuditTypeToCommonRelationService( dataService );
    }
}

AuditTypeToCommonRelationService.factory.$inject = [ 'dataService' ];
export default AuditTypeToCommonRelationService;
