// LINT_TAG 297D2D85FD1104C1789A5AE7AED9BAEE29ACDB9244A9B06DE0036E84CB81A06D
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller'

class IntegrationController extends CaTypeController {
    constructor(integrationService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("integration", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.integrationService = integrationService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default IntegrationController;