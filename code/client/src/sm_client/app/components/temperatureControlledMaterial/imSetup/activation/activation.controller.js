// LINT_TAG 566F2C25DC28954DA3D1361B3AC30EE581C6B30B0C4CC9CA7DE47692E9D510FF
'use strict';
import $log from 'hlog';
import ImSetupController from '../imSetup.controller';

class ActivationController extends ImSetupController {
    constructor(dataService, $state, imSetupDomain, $stateParams, $q, $scope, $location, $timeout, imSetupService, messageDialogBoxService) {
        super("activation", imSetupService, dataService, $state, imSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.parentScope = $scope.$parent.$parent.vm;
        this.imSetupService = imSetupService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.loadData();
    }

    loadData() {
        this.getGtLocationsList();
    }
}

export default ActivationController;
