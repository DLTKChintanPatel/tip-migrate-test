// LINT_TAG 6285E1C3B6726D67613E256B56CFA6F6CB336F66D330A265758B15345A551FCE
'use strict';
import $log from 'hlog';
import CmTypeController from '../cmType.controller';

class CmVoidRevisionReassignmentController extends CmTypeController {
    constructor(cmVoidRevReasService, dataService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmVoidRevisionReassignment", dataService, cmVoidRevReasService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.cmVoidRevReasService = cmVoidRevReasService;
        this.parentScope = $scope.$parent.$parent;
    }

    rvrsCmntPrmptValueModified() {
        this.domain.currentSelectedRecord.forceReverseComment = this.domain.currentSelectedRecord.rvrsCmntPrmpt ?
            this.domain.currentSelectedRecord.forceReverseComment :
            false;
        this.dataModified();
    }

    reasCmntPrmptValueModified() {
        this.domain.currentSelectedRecord.forceReassignComment = this.domain.currentSelectedRecord.reasCmntPrmpt ?
            this.domain.currentSelectedRecord.forceReassignComment :
            false;
        this.dataModified();
    }
}

export default CmVoidRevisionReassignmentController;
