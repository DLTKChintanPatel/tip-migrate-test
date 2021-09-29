// LINT_TAG C2F1186E4D0A0456B19F6375F221E0F9CC7FFFE820CE41E2F4D99913C9DD4F38
'use strict';
import CmTypeController from '../../cmType.controller';

class CmIntegrationIntegrationController extends CmTypeController {
    constructor(dataService, cmIntegrationIntegrationService, cmTypeDomain, cmTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmIntegrationIntegration", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.cmIntegrationIntegrationService = cmIntegrationIntegrationService;
    }
}

export default CmIntegrationIntegrationController;
