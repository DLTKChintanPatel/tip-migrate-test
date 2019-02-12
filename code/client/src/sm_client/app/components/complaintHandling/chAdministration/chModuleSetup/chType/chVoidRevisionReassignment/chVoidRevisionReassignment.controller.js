// LINT_TAG 56B2383570A76A8E36E74BF4E70E1B430EE14D3F9A067C470A702E8CA30B893D
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller'

class ChVoidRevisionReassignmentController extends ChTypeController {
    constructor(chVoidRevisionReassignmentService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chVoidRevisionReassignment", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chVoidRevisionReassignmentService = chVoidRevisionReassignmentService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default ChVoidRevisionReassignmentController;