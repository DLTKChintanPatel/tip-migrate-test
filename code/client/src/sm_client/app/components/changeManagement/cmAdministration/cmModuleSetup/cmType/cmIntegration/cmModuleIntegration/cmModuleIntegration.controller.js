// LINT_TAG B6464F2CA7C64BE4FA5CE2E33BE5DC994C6103A49E2DFA696CB589027222F6C
'use strict';
import $log from 'hlog';
import CmTypeController from '../../cmType.controller';

class CmModuleIntegrationeController extends CmTypeController {
    constructor(dataService, cmModuleIntegrationService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmModuleIntegration", dataService, cmModuleIntegrationService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.cmModuleIntegrationService = cmModuleIntegrationService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default CmModuleIntegrationeController;
