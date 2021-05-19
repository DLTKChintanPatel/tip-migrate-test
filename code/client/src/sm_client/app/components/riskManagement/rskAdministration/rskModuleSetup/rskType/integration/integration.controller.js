// LINT_TAG 297D2D85FD1104C1789A5AE7AED9BAEE29ACDB9244A9B06DE0036E84CB81A06D
'use strict';
import $log from 'hlog';
import RskTypeController from '../rskType.controller'

class IntegrationController extends RskTypeController {
    constructor(integrationService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $location, $timeout, rskTypeService, messageDialogBoxService) {
        super("integration", rskTypeService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.integrationService = integrationService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default IntegrationController;