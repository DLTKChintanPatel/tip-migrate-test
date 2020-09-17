// LINT_TAG 746DE9B7F96386888D0190C95BB44D8C01E604A5249C9CC58F1B39600114B634
'use strict';

import ApqTypeController from '../apqType.controller';

class ApqTypeVoidRevisionReassignmentController extends ApqTypeController {
    constructor(apqTypeVoidRevisionReassignmentService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, apqTypeService, messageDialogBoxService) {
        super("apqTypeVoidRevisionReassignment", apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.apqTypeVoidRevisionReassignmentService = apqTypeVoidRevisionReassignmentService;
    }

    reasCmntPrmptValueModified() {
        this.domain.currentSelectedRecord.forceReassignComment = this.domain.currentSelectedRecord.reasCmntPrmpt ? this.domain.currentSelectedRecord.forceReassignComment : false;
        this.dataModified();
    }
}

export default ApqTypeVoidRevisionReassignmentController;