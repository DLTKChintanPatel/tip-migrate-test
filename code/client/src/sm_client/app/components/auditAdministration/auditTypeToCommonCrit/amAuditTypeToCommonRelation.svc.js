// LINT_TAG F50DFC331957EE993BA9E953219FFAF02DC64592623BFEC57FEB9B7CDC1C01B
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
