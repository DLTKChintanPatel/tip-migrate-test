// LINT_TAG 488C1A56CF41B79CB455E107E0C57F9762AF222316BABAFB57FE68B0FAB778FD
'use strict';
import $log from 'hlog';
import CmTypeController from '../cmType.controller';

class CmVoidRevisionReassignmentController extends CmTypeController {
    constructor(cmVoidRevReasService, dataService, cmTypeDomain, cmTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmVoidRevisionReassignment", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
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
