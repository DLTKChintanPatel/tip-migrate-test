// LINT_TAG 15693C1EEE6527F084006DB7170147835382E8B16EA1C5E13C40D14D53E26BE7
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller';

class VoidRevisionReassignmentController extends CaTypeController {
    constructor(voidRevisionReassignmentService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("voidRevisionReassignment", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.voidRevisionReassignmentService = voidRevisionReassignmentService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }

    reasCmntPrmptValueModified() {
        this.domain.currentSelectedRecord.forceReassignCommentValue = this.domain.currentSelectedRecord.reasCmntPrmptValue ?
            this.domain.currentSelectedRecord.forceReassignCommentValue : false;
        this.dataModified();
    }
}

export default VoidRevisionReassignmentController;