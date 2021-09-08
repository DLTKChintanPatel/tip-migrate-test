// LINT_TAG 7AD0C475C07EE5592B1E52DDC049D25206E55E63A4AF05F23181BFE07900E7E1
'use strict';
import $log from 'hlog';
import CmTypeController from '../../cmType.controller';

class CmModuleIntegrationeController extends CmTypeController {
    constructor(dataService, cmModuleIntegrationService, cmTypeDomain, cmTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmModuleIntegration", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.cmModuleIntegrationService = cmModuleIntegrationService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default CmModuleIntegrationeController;
