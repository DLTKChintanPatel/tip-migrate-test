// LINT_TAG 6188A88AE8403C73367F2EF4C62062325E14392EABF5B3FB5647BE1334DD05F1
'use strict';

import FmeTypeController from '../fmeType.controller';

class FmeTypeVoidRevisionReassignmentController extends FmeTypeController {
    constructor(fmeTypeVoidRevisionReassignmentService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, fmeTypeService, messageDialogBoxService) {
        super("fmeTypeVoidRevisionReassignment", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.fmeTypeVoidRevisionReassignmentService = fmeTypeVoidRevisionReassignmentService;
    }

    reasCmntPrmptValueModified() {
        this.domain.currentSelectedRecord.forceReassignComment = this.domain.currentSelectedRecord.reasCmntPrmpt ? this.domain.currentSelectedRecord.forceReassignComment : false;
        this.dataModified();
    }
}

export default FmeTypeVoidRevisionReassignmentController;