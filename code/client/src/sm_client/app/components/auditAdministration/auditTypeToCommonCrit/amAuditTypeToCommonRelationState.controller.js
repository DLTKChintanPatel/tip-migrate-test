// LINT_TAG A77C4C19043FD7C24CE3D00DBE2AE32D5EC0EB4B111323B2ACA2D7B66CCB750A
'use strict';
import $log from 'hlog';
import AuditTypeToCommonRelationController from './amAuditTypeToCommonRelation.controller';

//This controller is used by the documentViewer directive.  It just passes the name to AuditTypeToCommmonRelationrController
//Place any required functionality for AuditTypeToCommmonRelation state in AuditTypeToCommmonRelationController, not here.
class AuditTypeToCommonRelationStateController extends AuditTypeToCommonRelationController {
    constructor ( dataService, amaudittypetocommonrelationdomain, amaudittypetocommonrelationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'amaudittypetocommonrelation', dataService, amaudittypetocommonrelationdomain, amaudittypetocommonrelationservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        super.activate();
    }
}

export default AuditTypeToCommonRelationStateController;