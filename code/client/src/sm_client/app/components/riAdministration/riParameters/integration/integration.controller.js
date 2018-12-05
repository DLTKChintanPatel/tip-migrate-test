// LINT_TAG A42231CC15BC19EF375F7F055B0E882FFB50E0282624DD518A20DDE5E986CFEC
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
        ];
        // TODO: checkBox field need to be moved from char to bool and vice versa
    }

}

export default IntegrationController;
