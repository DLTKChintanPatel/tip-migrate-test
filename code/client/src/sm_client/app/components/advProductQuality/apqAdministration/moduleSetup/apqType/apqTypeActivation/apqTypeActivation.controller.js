// LINT_TAG 9C03063A77F459AAACA7C63DB6181D247944284CB384FD0B8F10D96AC071F46
'use strict';

import ApqTypeController from '../apqType.controller';

class ApqTypeActivationController extends ApqTypeController {
    constructor(apqTypeActivationService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, apqTypeService, messageDialogBoxService) {
        super("apqTypeActivation", apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.apqTypeActivationService = apqTypeActivationService;
    }
}

export default ApqTypeActivationController;
