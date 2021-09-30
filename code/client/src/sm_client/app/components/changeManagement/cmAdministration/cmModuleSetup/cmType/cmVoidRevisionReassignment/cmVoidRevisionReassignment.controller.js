// LINT_TAG 620D5128532333672CEA0B1E01C7185F35B056891ECB86111811B187AE0F5DD6
'use strict';
import CmTypeController from '../cmType.controller';

class CmVoidRevisionReassignmentController extends CmTypeController {
    constructor(cmVoidRevReasService, dataService, cmTypeDomain, cmTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmVoidRevisionReassignment", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.cmVoidRevReasService = cmVoidRevReasService;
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
