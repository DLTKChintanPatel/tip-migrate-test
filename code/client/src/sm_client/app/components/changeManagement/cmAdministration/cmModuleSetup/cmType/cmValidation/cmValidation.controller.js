// LINT_TAG 97D7475C434D11887039C19EEFF1A4E8D8613AC70F5A69C751C4C7A3854DE368
'use strict';
import $log from 'hlog';
import CmTypeController from '../cmType.controller';

class CmValidationController extends CmTypeController {
    constructor(cmValidationService, dataService, cmTypeDomain, cmTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmValidationController", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.cmValidationService = cmValidationService;
        this.parentScope = $scope.$parent.$parent;
    }
}

export default CmValidationController;

