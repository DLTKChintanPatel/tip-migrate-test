// LINT_TAG F2F39F68C6787FDDFD30DE08C14D20D32942A482565364A2E4FA2E87A2B14530
'use strict';
import $log from 'hlog';
import AmPassFailCodeController from './amPassFailCode.controller';

//This controller is used by the documentViewer directive.  It just passes the name to AuditTypeToCommmonRelationrController
//Place any required functionality for AuditTypeToCommmonRelation state in AuditTypeToCommmonRelationController, not here.
class AmPassFailCodeStateController extends AmPassFailCodeController {
    constructor(dataService, auditobjectivecommentsdomain, auditobjectivecommentsservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('auditobjectivecomments', dataService, auditobjectivecommentsdomain, auditobjectivecommentsservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
        $log.info("AmPassFailCodeStateController");
    }
    activate() {
        super.activate();
    }
}

export default AmPassFailCodeStateController;