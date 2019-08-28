// LINT_TAG 46297F30A84EAD28C602D15CB9FD685FA88A03E2C4380E9AA231D584DBDA821F
'use strict';
import $log from 'hlog';
import PopupCodeSetupController from './popupCodeSetup.controller';

class PopupCodeSetupStateController extends PopupCodeSetupController {
    constructor(popupcodesetupservice, dataService, $state, popupcodesetupdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('popupCodeSetupState', popupcodesetupservice, dataService, $state, popupcodesetupdomain, $stateParams, $q, $scope, messageDialogBoxService);
    }
}

export default PopupCodeSetupStateController;