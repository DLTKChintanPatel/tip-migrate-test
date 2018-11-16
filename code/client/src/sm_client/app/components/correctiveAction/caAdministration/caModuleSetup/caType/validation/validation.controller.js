// LINT_TAG 57CA085A8D2F054C588870D7A4AA9117626159F87F8ED91321E786CE0A0F641E
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller'

class ValidationController extends CaTypeController {
    constructor(validationService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("validation", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.validationService = validationService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default ValidationController;
