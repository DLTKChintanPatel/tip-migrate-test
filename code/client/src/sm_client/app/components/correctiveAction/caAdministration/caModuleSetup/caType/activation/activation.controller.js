// LINT_TAG 9F2B0AA7BFC3D78B03B48A2ED8FAF643C4C47809BEE0D5465C0EBE8CC0075355
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller'

class ActivationController extends CaTypeController {
    constructor(activationService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("activation", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.activationService = activationService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default ActivationController;