// LINT_TAG E00A5AAD9321985089860B47668FFAEBC17DE8AA62B589446D1748C34905505C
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
