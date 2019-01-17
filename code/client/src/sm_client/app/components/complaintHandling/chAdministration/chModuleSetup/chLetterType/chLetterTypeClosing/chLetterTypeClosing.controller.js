// LINT_TAG BD9ADE1B97E7AE317DDDDD7AF7A0D193DD9C50C84C6F8AAA223C2CE343160F16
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
