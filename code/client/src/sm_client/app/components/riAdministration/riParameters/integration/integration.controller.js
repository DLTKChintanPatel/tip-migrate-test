// LINT_TAG 10A15B22486728C0A3D2A92EAE7176AC5625400119FCB98533CAB4CEFE3AB00D
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class IntegrationController extends RiParametersController {
    constructor(integrationService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("integration", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.integrationService = integrationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        this.checkBoxes = [
            'usingNcTrace',
            'preventCompleteWoNc',
            'holdOpenInMrb',
            'allowNcWoMrb',
            'activatePurchOutbound',
            'enableConfigUpdate',
            'critInstToNc',
            'critInstHeaderToNc',
            'critRmrkToNc',
            'critRmrkHeaderToNc',
            'unknown',
            'reqArdOrNc',
            'ardNumAtTrace',
            'promptToAssociateInventory'
        ];
    }

}

export default IntegrationController;
