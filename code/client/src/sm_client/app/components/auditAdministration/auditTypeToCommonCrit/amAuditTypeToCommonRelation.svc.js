// LINT_TAG 93F17B11BC8B2119DBAA690810ECE52C2D289533CBB372A0FDB866DF3FF2A6CD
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
