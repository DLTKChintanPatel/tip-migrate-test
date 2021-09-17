// LINT_TAG A07A5690C2565D466E8BF67D794A659A55F44A288BAC1C69CFF0CBFED0DED8E2
'use strict';
import CmTypeController from '../cmType.controller';

class CmIntegrationController extends CmTypeController {
    constructor(dataService, cmIntegrationService, cmTypeDomain, cmTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmIntegration", dataService, cmTypeService, cmTypeDomain,  $state, $q, $scope, $timeout, messageDialogBoxService);
        this.cmIntegrationService = cmIntegrationService;
    }
}

export default CmIntegrationController;
