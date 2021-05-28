// LINT_TAG 15693C1EEE6527F084006DB7170147835382E8B16EA1C5E13C40D14D53E26BE7
'use strict';
import $log from 'hlog';
import RskTypeController from '../rskType.controller';

class RskTypeVoidRevisionReassignmentController extends RskTypeController {
    constructor(rskTypeVoidRevisionReassignmentService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $location, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskTypeVoidRevisionReassignment", rskTypeService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.rskTypeVoidRevisionReassignmentService = rskTypeVoidRevisionReassignmentService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }

    reasCmntPrmptValueModified() {
        this.domain.currentSelectedRecord.forceReassignCommentValue = this.domain.currentSelectedRecord.reasCmntPrmptValue ?
            this.domain.currentSelectedRecord.forceReassignCommentValue : false;
        this.dataModified();
    }
}

export default RskTypeVoidRevisionReassignmentController;