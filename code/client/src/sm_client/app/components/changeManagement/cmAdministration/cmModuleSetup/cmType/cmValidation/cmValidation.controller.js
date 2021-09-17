// LINT_TAG B4C21CB79F17AC4210792CF1BE5DEF8309C701ED02789ED9CD370FA59D8A8F0D
'use strict';
import CmTypeController from '../cmType.controller';

class CmValidationController extends CmTypeController {
    constructor(cmValidationService, dataService, cmTypeDomain, cmTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmValidationController", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.cmValidationService = cmValidationService;
    }
}

export default CmValidationController;

