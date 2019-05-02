// LINT_TAG 42B5D7FE8DF0E8BD072E0F037CA0CC4F33A90FD213F232B9AC1794B2860E8AEC
'use strict';
import $log from 'hlog';
import ImSetupController from '../imSetup.controller';

class ValidationController extends ImSetupController {
    constructor(dataService, $state, imSetupDomain, $stateParams, $q, $scope, $location, $timeout, imSetupService, messageDialogBoxService) {
        super("validation", imSetupService, dataService, $state, imSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.parentScope = $scope.$parent.$parent.vm;
        this.imSetupService = imSetupService;
        this.messageDialogBoxService = messageDialogBoxService;

        let self = this;
        this.olnvOptions = ['O','L','N','V'];
    }

}

export default ValidationController;
