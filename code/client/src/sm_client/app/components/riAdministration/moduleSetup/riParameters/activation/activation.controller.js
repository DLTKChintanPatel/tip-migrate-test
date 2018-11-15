// LINT_TAG 910AE1FBA6212E426853BDD2A55D5076B4202AB49AE8599F6F55A13AE65BFD1F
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
}

export default ActivationController;
