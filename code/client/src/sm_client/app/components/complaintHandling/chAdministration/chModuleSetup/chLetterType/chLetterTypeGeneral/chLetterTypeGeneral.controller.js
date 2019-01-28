// LINT_TAG 31A605E0039C6091C50A5D6CDBDC7CF932D58EC2C5FB1A85AB6D01B07805DB95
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
        while (this.domain.modifiedRecord[field] > 9999999999) {
            this.domain.modifiedRecord[field] = Math.floor(this.domain.modifiedRecord[field] / 10);
        }
        this.valueChanged();
    }
}

export default ChLetterTypeGeneralController;
