// LINT_TAG 67EA271679D1649F19FB31671AF8044547C590397055EE7A6A19967870FFD4E5
'use strict';
import $log from 'hlog';
import RskTypeController from '../rskType.controller';

class RskTypeVoidRevisionReassignmentController extends RskTypeController {
    constructor(rskTypeVoidRevisionReassignmentService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskTypeVoidRevisionReassignment", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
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