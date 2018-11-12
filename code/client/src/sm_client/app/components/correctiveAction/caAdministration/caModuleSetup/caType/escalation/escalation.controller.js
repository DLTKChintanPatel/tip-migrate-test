// LINT_TAG DF71DE6544179429598BE8D49A011FE3A3A69125C71F8CB476ACE7B4F04B631F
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