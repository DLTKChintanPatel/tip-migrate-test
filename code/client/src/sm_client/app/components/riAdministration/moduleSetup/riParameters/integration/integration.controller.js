// LINT_TAG 32C897885887B60EBD31986B67FC7E78688188C9AA2B80536AABA509B79E5E27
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

}

export default IntegrationController;
