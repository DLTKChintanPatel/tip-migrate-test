// LINT_TAG 6857C833B65369462D732560C9EC2D2524399315A3B3A729052B950B757787B2
'use strict';
import $log from 'hlog';
import CmTypeController from '../cmType.controller';

class CmValidationController extends CmTypeController {
    constructor(cmValidationService, dataService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmValidationController", dataService, cmValidationService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.cmValidationService = cmValidationService;
        this.parentScope = $scope.$parent.$parent;
    }
}

export default CmValidationController;

