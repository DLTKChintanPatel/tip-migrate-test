// LINT_TAG 1F850A7B1A78F555124DAA774C734F895218074D2D4A84FE268106D1098D04A2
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