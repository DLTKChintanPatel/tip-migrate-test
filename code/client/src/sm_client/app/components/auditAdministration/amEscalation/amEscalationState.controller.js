// LINT_TAG 2048D620CA7DD5FB5A43EBFF6838E914E8684136571C164D47D2843DB3DCE899
'use strict';
import $log from 'hlog';
import AmEscalationController from './amEscalation.controller';

//This controller is used by the documentViewer directive.  It just passes the name to AuditTypeToCommmonRelationrController
//Place any required functionality for AuditTypeToCommmonRelation state in AuditTypeToCommmonRelationController, not here.
class AmEscalationStateController extends AmEscalationController {
    constructor(dataService, amescalationdomain, amescalationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('amescalation', dataService, amescalationdomain, amescalationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
        $log.info("AmEscalationStateController");
    }
    activate() {
        super.activate();
    }
}

export default AmEscalationStateController;