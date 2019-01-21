// LINT_TAG 9C8DE9F916348A897DAA0E9165F117605C7FE602F1969A78757CF3EB7608EB84
'use strict';
import $log from 'hlog';
import ChLetterTypeController from '../chLetterType.controller'

class ChLetterTypeClosingController extends ChLetterTypeController {
    constructor(chLetterTypeClosingService, dataService, $state, chLetterTypeDomain, $stateParams, $q, $scope, $location, $timeout, chLetterTypeService, messageDialogBoxService) {
        super("chLetterTypeClosing", chLetterTypeService, dataService, $state, chLetterTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.chLetterTypeClosingService = chLetterTypeClosingService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.chLetterTypeService = chLetterTypeService;
        this.timeout = $timeout;
        $scope.$on('CH_LETTER_TYPE_RECORD_CHANGED', () => {
            this.loadAllMemoText();
        });
        $scope.$on('DELETE_CH_LETTER_TYPE_RECORD', () => {
            this.loadAllMemoText();
        });
        if (this.domain.loadClosingMemo) {
            this.loadAllMemoText();
        }
    }

    loadAllMemoText() {
        this.domain.loadClosingMemo = false;
        this.loadMemoText(this.domain.modifiedRecord.closingMtsn, 'modifiedClosingText', 'originalClosingText', this.domain.modifiedRecord.chLetterType);
    }
}

export default ChLetterTypeClosingController;
