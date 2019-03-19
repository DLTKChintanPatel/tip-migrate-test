// LINT_TAG 81A81F92CB782BC0A9C6E73C4E1501FBFC531C47B3E76E5A28AFE79ED46864DF
'use strict';
import $log from 'hlog';
import AmPassFailCodeController from './amPassFailCode.controller';

//This controller is used by the documentViewer directive.  It just passes the name to AuditTypeToCommmonRelationrController
//Place any required functionality for AuditTypeToCommmonRelation state in AuditTypeToCommmonRelationController, not here.
class AmPassFailCodeStateController extends AmPassFailCodeController {
    constructor(dataService, ampassfailcodedomain, ampassfailcodeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('auditobjectivecomments', dataService, ampassfailcodedomain, ampassfailcodeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
        $log.info("AmPassFailCodeStateController");
    }
    activate() {
        super.activate();
    }
}

export default AmPassFailCodeStateController;