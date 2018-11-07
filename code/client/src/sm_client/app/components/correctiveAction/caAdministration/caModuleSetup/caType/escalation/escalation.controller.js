// LINT_TAG 221A7BD42D9AD8433CD90842590015899009F2D1458626C40128BA46210CC898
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