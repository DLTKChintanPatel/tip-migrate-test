// LINT_TAG CCFCA252F6EE24FF54E059B7E908A8F20355406ED435BC384DF5B7183557BB07
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller'

class VoidRevisionReassignmentController extends CaTypeController {
    constructor(voidRevisionReassignmentService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("voidRevisionReassignment", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.voidRevisionReassignmentService = voidRevisionReassignmentService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default VoidRevisionReassignmentController;