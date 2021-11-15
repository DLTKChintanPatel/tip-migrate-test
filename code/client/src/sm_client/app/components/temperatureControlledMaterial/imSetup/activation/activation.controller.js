// LINT_TAG 80AAA6D731CEDE4FBF481C4D1785B97CA1FDF6A132F435E3DC93AF8D70EF90B5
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
