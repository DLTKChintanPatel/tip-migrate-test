// LINT_TAG 1F91AB110AF87104321AFDC67877C3BF35777695C58F649B6FBA8C6C8FE2AED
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