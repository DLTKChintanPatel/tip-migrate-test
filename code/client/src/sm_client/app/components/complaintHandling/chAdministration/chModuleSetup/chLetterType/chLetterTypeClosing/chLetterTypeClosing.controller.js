// LINT_TAG AB32113001E31DB6377AFC51D566EA3562C90E1BAE7413E4DF2BAB763DF008A9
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
