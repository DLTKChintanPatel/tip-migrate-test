// LINT_TAG 7F0B5CE42708FCA6D978C121E72139F43ADA6992AEF6071EA06F6C452957334E
'use strict';
import $log from 'hlog';
import RiParametersController from '../../riParameters.controller';

class GeneralController extends RiParametersController {
    constructor(generalService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("riGeneralSampling", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.generalService = generalService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        this.checkBoxes = [
            'insertAutoSamp',
            'allowAllNcSamp',
            'activateSamplingOverride',
        ];
        this.ncStatusRateOptions = ['WA','WCL','CLS'];
    }

}

export default GeneralController;
