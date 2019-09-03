// LINT_TAG B7BAC71B0A35B317D78B6FB05815B9335962B74E003D6179CBA86E6ED9970036
'use strict';
import $log from 'hlog';
import PopupCodeSetupController from './popupCodeSetup.controller';

class PopupCodeSetupStateController extends PopupCodeSetupController {
    constructor(popupcodesetupservice, dataService, $state, popupcodesetupdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('popupCodeSetupState', popupcodesetupservice, dataService, $state, popupcodesetupdomain, $stateParams, $q, $scope, messageDialogBoxService);
    }
}

export default PopupCodeSetupStateController;