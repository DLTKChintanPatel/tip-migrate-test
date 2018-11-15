// LINT_TAG 9DCD5C1DC3B12AA8D408615A8FE9062F97F6AC83BC3B5B15E267719BA29E77FC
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