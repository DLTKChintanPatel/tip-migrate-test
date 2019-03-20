// LINT_TAG 8F719DDD99460A14AFDE86C90D566D1B2DA624976B3471DA954EC89F8FAED3F1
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