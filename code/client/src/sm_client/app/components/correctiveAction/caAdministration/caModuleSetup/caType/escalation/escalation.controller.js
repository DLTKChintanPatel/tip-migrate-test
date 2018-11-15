// LINT_TAG 2D616930695A642A0DCCB9D30202C93433FCC57AFDFF4E1C7F5F6A924F199475
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller'

class EscalationController extends CaTypeController {
    constructor(escalationService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("escalation", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.escalationService = escalationService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default EscalationController;