// LINT_TAG F66C5769621A0FEE85A25413F697B8F38A9C3B83F2D67D8CA7B76B9B1B68CF84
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