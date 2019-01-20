// LINT_TAG D4B83E2C0787BD0F02BB18A1A864D67E445386D568E390C13C6FE27671E7A89
'use strict';
import $log from 'hlog';
import ChLetterTypeController from '../chLetterType.controller'

class ChLetterTypeGeneralController extends ChLetterTypeController {
    constructor(chLetterTypeGeneralService, dataService, $state, chLetterTypeDomain, $stateParams, $q, $scope, $location, $timeout, chLetterTypeService, messageDialogBoxService) {
        super("chLetterTypeGeneral", chLetterTypeService, dataService, $state, chLetterTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.chLetterTypeGeneralService = chLetterTypeGeneralService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.chLetterTypeService = chLetterTypeService;
        this.timeout = $timeout;
    }

    onNumberChanged(field) {
        if (this.domain.modifiedRecord[field] < 0) {
            this.domain.modifiedRecord[field] = -this.domain.modifiedRecord[field];
        }
        if (this.domain.modifiedRecord[field] > 9999999999) {
            this.domain.modifiedRecord[field] = Math.floor(this.domain.modifiedRecord[field] / 10);
        }
        this.valueChanged();
    }
}

export default ChLetterTypeGeneralController;
