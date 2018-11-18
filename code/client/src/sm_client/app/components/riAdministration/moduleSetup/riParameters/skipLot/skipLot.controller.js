// LINT_TAG B8E2BC264AF5015C1610D98B2E2FBFE304D0EE465D58A0181139535C4D8E52DF
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class SkipLotController extends RiParametersController {
    constructor(skipLotService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("skipLot", skipLotService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.skipLotService = skipLotService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});
        this.checkBoxes = [
            'skipactive',
            'skipLotReject',
            'skipLotScrap',
            'skipLotMrb',
        ];
    }

}

export default SkipLotController;
