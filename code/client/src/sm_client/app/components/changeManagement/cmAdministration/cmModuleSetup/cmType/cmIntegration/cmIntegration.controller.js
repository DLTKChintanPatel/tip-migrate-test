// LINT_TAG ADBD558B73B14BA184E09B3321C85EF7EB89F70426DF0013C9655406BA3E085D
'use strict';
import CmTypeController from '../cmType.controller';

class CmIntegrationController extends CmTypeController {
    constructor(dataService, cmIntegrationService, cmTypeDomain, cmTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmIntegration", dataService, cmTypeService, cmTypeDomain,  $state, $q, $scope, $timeout, messageDialogBoxService);
        this.cmIntegrationService = cmIntegrationService;
    }
}

export default CmIntegrationController;
