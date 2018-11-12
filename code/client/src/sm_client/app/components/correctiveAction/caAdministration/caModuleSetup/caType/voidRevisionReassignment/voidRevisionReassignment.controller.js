// LINT_TAG 562BD684C95D0898F83FA21DDF764882D4AE9FF95C1222DFDB81767611358E7F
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