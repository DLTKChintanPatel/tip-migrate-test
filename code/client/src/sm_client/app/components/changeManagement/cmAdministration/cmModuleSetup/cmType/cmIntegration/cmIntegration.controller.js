// LINT_TAG E59215454638A780D92331736C3D611B5E50F501A5C6F53CC3F1B2C28233095C
'use strict';
import $log from 'hlog';
import CmTypeController from '../cmType.controller';

class CmIntegrationController extends CmTypeController {
    constructor(dataService, cmIntegrationService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmIntegration", dataService, cmIntegrationService, cmTypeDomain,  $state, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.cmIntegrationService = cmIntegrationService;
        this.parentScope = $scope.$parent.$parent;
    }
}

export default CmIntegrationController;
