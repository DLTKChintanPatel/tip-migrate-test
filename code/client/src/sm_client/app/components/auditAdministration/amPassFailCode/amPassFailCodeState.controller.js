// LINT_TAG A4DA8A0450297C6B7F4E1C00FDDCBC90FCF0ECA2967F2242F6A415F195AACE98
'use strict';
import $log from 'hlog';
import AmPassFailCodeController from './amPassFailCode.controller';

//This controller is used by the documentViewer directive.  It just passes the name to AuditTypeToCommmonRelationrController
//Place any required functionality for AuditTypeToCommmonRelation state in AuditTypeToCommmonRelationController, not here.
class AmPassFailCodeStateController extends AmPassFailCodeController {
    constructor(dataService, ampassfailcodedomain, ampassfailcodeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('ampassfailcode', dataService, ampassfailcodedomain, ampassfailcodeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
        $log.info("AmPassFailCodeStateController");
    }
    activate() {
        super.activate();
    }
}

export default AmPassFailCodeStateController;