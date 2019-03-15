// LINT_TAG F9617A5B9B4FACCA2782F2A4309849FF6E5831E28C2059F1BD33C9C62E0CB5AD
'use strict';
import $log from 'hlog';
import AuditObjectiveCommentsController from './auditObjectiveComments.controller';

//This controller is used by the documentViewer directive.  It just passes the name to AuditTypeToCommmonRelationrController
//Place any required functionality for AuditTypeToCommmonRelation state in AuditTypeToCommmonRelationController, not here.
class AuditObjectiveCommentsStateController extends AuditObjectiveCommentsController {
    constructor(dataService, auditobjectivecommentsdomain, auditobjectivecommentsservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('auditobjectivecomments', dataService, auditobjectivecommentsdomain, auditobjectivecommentsservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
        $log.info("AuditObjectiveCommentsStateController");
    }
    activate() {
        super.activate();
    }
}

export default AuditObjectiveCommentsStateController;