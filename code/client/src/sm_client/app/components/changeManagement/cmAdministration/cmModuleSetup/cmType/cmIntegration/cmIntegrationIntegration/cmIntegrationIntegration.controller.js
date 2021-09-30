// LINT_TAG C4E5FEFAD1C8BF3EE3325FE05CE55591A9F35EE240A00214022D7491819416EC
'use strict';
import CmTypeController from '../../cmType.controller';

class CmIntegrationIntegrationController extends CmTypeController {
    constructor(dataService, cmIntegrationIntegrationService, cmTypeDomain, cmTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmIntegrationIntegration", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.cmIntegrationIntegrationService = cmIntegrationIntegrationService;
    }
}

export default CmIntegrationIntegrationController;
