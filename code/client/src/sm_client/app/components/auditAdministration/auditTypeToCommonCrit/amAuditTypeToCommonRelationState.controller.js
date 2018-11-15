// LINT_TAG 76EE779877C870AAE80B00A167B1DEDBB06157BCDF8804243A86C53239A4468C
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