// LINT_TAG 455333BE575E1BC4EAFA14518FA505871FEEAF82B533431B0A0AC1696B24AC64
'use strict';
import $log from 'hlog';
import CmTypeController from '../cmType.controller';

class CmIntegrationController extends CmTypeController {
    constructor(dataService, cmIntegrationService, cmTypeDomain, cmTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmIntegration", dataService, cmTypeService, cmTypeDomain,  $state, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.cmIntegrationService = cmIntegrationService;
        this.parentScope = $scope.$parent.$parent;
    }
}

export default CmIntegrationController;
