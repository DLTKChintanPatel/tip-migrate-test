// LINT_TAG 8E298E1A0C406BA287ECE94B7B87CE93EBCA52D39B361F6CA3D40AE44375BB04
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
