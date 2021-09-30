// LINT_TAG 8BFCC3DC9E95246BE3D6F904EFD0B56CE499384F23E15159EE7A7C4E739A542B
'use strict';
import CmTypeController from '../../cmType.controller';

class CmModuleIntegrationeController extends CmTypeController {
    constructor(dataService, cmModuleIntegrationService, cmTypeDomain, cmTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmModuleIntegration", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.cmModuleIntegrationService = cmModuleIntegrationService;
    }
}

export default CmModuleIntegrationeController;
