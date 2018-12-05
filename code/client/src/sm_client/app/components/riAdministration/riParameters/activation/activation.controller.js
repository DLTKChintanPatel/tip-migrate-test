// LINT_TAG D404A752B247D6F0146B92829DD5AA188965BA5725129D968040AC6F00A7D438
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class ActivationController extends RiParametersController {
    constructor(activationService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("activation", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.activationService = activationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_SETUP_LOADED', () => {
            this.loadOptions();
        });
        this.loadOptions();
        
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

    loadOptions() {
        this.dispRiNcBthHstOptions = ['N', 'R', 'C', 'B'];
        this.srStatusNotifyOptions = ['', 'A', 'D', 'U'];
    }
}

export default ActivationController;
