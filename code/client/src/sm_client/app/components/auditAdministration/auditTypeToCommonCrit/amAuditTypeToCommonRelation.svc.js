// LINT_TAG 2EE87604BD6C961216F2010DAE6FDFE75402D545559A68CAEF8F57ADC1B10FDF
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
