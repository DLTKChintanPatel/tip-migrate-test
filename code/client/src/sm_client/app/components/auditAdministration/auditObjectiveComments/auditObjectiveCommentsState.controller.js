// LINT_TAG 67BC66D066B68D88399BCAEF02D9D133817ADC50783A6CDFE2CB2A036809E483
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