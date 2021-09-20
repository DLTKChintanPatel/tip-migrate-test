// LINT_TAG D971AE26A260A0C9EF8ACF46EEEA8A5FCCB280ACB4BEDCD717C532660DEE4D2D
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
