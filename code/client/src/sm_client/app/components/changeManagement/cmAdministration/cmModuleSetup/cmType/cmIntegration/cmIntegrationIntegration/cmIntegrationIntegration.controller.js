// LINT_TAG 2CE70895985CC41DE7AC5B29840605C82D7E4DE7E7E0B9513D8CB040CD670DFB
'use strict';
import $log from 'hlog';
import CmTypeController from '../../cmType.controller';

class CmIntegrationIntegrationController extends CmTypeController {
    constructor(dataService, cmIntegrationIntegrationService, cmTypeDomain, cmTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmIntegrationIntegration", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.cmIntegrationIntegrationService = cmIntegrationIntegrationService;
        this.parentScope = $scope.$parent.$parent;
    }
}

export default CmIntegrationIntegrationController;
