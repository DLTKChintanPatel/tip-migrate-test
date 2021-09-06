// LINT_TAG 3360DA3D27774670F3E7B8590E571F8F1C1427063181870DB93EE7B9DD20BEC8
'use strict';
import $log from 'hlog';
import CmTypeController from '../../cmType.controller';

class CmIntegrationIntegrationController extends CmTypeController {
    constructor(dataService, cmIntegrationIntegrationService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmIntegrationIntegration", dataService, cmIntegrationIntegrationService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.cmIntegrationIntegrationService = cmIntegrationIntegrationService;
        this.parentScope = $scope.$parent.$parent;
    }
}

export default CmIntegrationIntegrationController;
