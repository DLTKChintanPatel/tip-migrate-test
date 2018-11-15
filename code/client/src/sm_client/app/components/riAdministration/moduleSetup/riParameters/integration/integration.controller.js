// LINT_TAG EEFFD64ECB3E4C5FF73B795FA5CAB319FCAB666A5709E178C4C90FDECC5524FC
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class IntegrationController extends RiParametersController {
    constructor(integrationService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("integration", integrationService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.integrationService = integrationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});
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

    isFieldDisabled() {
        // TODO:
        return false;
    }

    isFieldReadOnly() {
        // TODO:
        return false;
    }

}

export default IntegrationController;
