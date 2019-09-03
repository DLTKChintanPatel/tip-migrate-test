// LINT_TAG 6CD0B5BC1763AA531EFAF463DC3B595B0B28C26D0663B3BF0CE05FE2314DC64E
'use strict';
import $log from 'hlog';
import PopupCodeSetupController from './popupCodeSetup.controller';

class PopupCodeSetupStateController extends PopupCodeSetupController {
    constructor(popupcodesetupservice, dataService, $state, popupcodesetupdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('popupCodeSetupState', popupcodesetupservice, dataService, $state, popupcodesetupdomain, $stateParams, $q, $scope, messageDialogBoxService);
    }
}

export default PopupCodeSetupStateController;