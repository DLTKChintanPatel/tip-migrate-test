// LINT_TAG 6D70BA4A78A6D1B7451AC1DC60DCE16ACFFC4DF6FAF89C3CD026D5E3FC1D85FA
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class ActivationController extends RiParametersController {
    constructor(activationService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("activation", activationService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.activationService = activationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});

        this.dispRiNcBthHstOptions = ['N', 'R', 'C', 'B'];
        this.srStatusNotifyOptions = ['', 'A', 'D', 'U'];
        this.checkBoxes = [
            'activateSrcInsp',
            'prntNonReqInsp',
            'activateTimeTrac',
            'firstReceipt',
            'forceFiIfFirst',
            'activateFirstArticle',
            'forceFiIfFirstArticle',
            'activateFaiRslt',
            'notifyFai',
            'deactivateFaiForCots',
            'labelPrompt',
            'allowLblPrintingStarted',
        ];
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

export default ActivationController;
