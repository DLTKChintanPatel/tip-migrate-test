// LINT_TAG 7C86191C26B3DA25A6905A3FCECF0084F4F472E3701908A29A4B7FCFC89D232A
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