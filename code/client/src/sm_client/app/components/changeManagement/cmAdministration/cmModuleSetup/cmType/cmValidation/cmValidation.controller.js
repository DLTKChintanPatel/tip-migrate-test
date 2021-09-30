// LINT_TAG 14340BAFB82CC30A79186C54F5F4C73BD3DEBA592E4137509C1C924389B6D9E0
'use strict';
import CmTypeController from '../cmType.controller';

class CmValidationController extends CmTypeController {
    constructor(cmValidationService, dataService, cmTypeDomain, cmTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmValidationController", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.cmValidationService = cmValidationService;
    }
}

export default CmValidationController;

