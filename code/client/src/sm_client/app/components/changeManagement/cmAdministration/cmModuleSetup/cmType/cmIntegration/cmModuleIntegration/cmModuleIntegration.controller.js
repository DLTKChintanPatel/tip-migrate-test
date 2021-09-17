// LINT_TAG 7D3EA842862A09AA0F18689E0886337225414E2441615BAB33F5D8A802F5EFDE
'use strict';
import CmTypeController from '../../cmType.controller';

class CmModuleIntegrationeController extends CmTypeController {
    constructor(dataService, cmModuleIntegrationService, cmTypeDomain, cmTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmModuleIntegration", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.cmModuleIntegrationService = cmModuleIntegrationService;
    }
}

export default CmModuleIntegrationeController;
