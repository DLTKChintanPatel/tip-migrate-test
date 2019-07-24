// LINT_TAG 83BF186C1782CCBC2959401C9141CA55113CF27644FBCEAC8EED4F1E17BC7DFE
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class ActivationController extends RiParametersController {
    constructor(activationService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("activation", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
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
            'enableRiCriteriaImport',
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
        this.dispRiNcBthHstOptions = [
            { "option": 'N', "label": this.vari[0].NRCB_NONE },
            { "option": 'R', "label": this.vari[0].NRCB_RI },
            { "option": 'C', "label": this.vari[0].NRCB_NC },
            { "option": 'B', "label": this.vari[0].NRCB_BOTH }
        ];
        this.srStatusNotifyOptions = [
            { "option": '', "label": '' },
            { "option": 'A', "label": this.vari[0].AUD_APPROVED },
            { "option": 'U', "label": this.vari[0].AUD_UNAPPROVED },
            { "option": 'D', "label": this.vari[0].AUD_DISAPPROVED }
        ];
    }
}

export default ActivationController;
