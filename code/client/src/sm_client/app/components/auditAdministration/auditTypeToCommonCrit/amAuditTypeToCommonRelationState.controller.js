// LINT_TAG 3DCCBF8D080FE984F7933AEA053695B19E0D3A088B78934222A32820B687DAC0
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