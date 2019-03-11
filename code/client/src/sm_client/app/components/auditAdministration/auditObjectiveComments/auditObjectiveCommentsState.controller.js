// LINT_TAG 54D62D0CB14143AE6A0C39D919CD5D695CAE978019D9005DB7A3BB4E4CF3A9AD
'use strict';
import $log from 'hlog';
import AuditObjectiveCommentsController from './auditObjectiveComments.controller';

//This controller is used by the documentViewer directive.  It just passes the name to AuditTypeToCommmonRelationrController
//Place any required functionality for AuditTypeToCommmonRelation state in AuditTypeToCommmonRelationController, not here.
class AuditObjectiveCommentsStateController extends AuditObjectiveCommentsController {
    constructor(dataService, auditobjectivecommentsdomain, auditobjectivecommentsservice, $state, $stateParams, $q, $scope, $timeout) {
        super('auditobjectivecomments', dataService, auditobjectivecommentsdomain, auditobjectivecommentsservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
        $log.info("AuditObjectiveCommentsStateController");
    }
    activate() {
        super.activate();
    }
}

export default AuditObjectiveCommentsStateController;