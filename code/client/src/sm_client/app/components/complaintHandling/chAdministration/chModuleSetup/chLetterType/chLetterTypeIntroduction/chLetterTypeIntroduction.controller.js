// LINT_TAG AC1C9EAD7FAD5D7C2D14608EDC2C8CD3DFD96BE7063097B25003DE4EE75F06DC
'use strict';
import $log from 'hlog';
import ChLetterTypeController from '../chLetterType.controller'

class ChLetterTypeIntroductionController extends ChLetterTypeController {
    constructor(chLetterTypeIntroductionService, dataService, $state, chLetterTypeDomain, $stateParams, $q, $scope, $location, $timeout, chLetterTypeService, messageDialogBoxService) {
        super("chLetterTypeIntroduction", chLetterTypeService, dataService, $state, chLetterTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.chLetterTypeIntroductionService = chLetterTypeIntroductionService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.chLetterTypeService = chLetterTypeService;
        this.timeout = $timeout;
        $scope.$on('CH_LETTER_TYPE_RECORD_CHANGED', () => {
            this.loadAllMemoText();
        });
        $scope.$on('DELETE_CH_LETTER_TYPE_RECORD', () => {
            this.loadAllMemoText();
        });
        if (this.domain.loadIntroductionMemo) {
            this.loadAllMemoText();
        }
    }
    loadAllMemoText(){
        this.domain.loadIntroductionMemo = false;
        this.loadMemoText(this.domain.modifiedRecord.introductionMtsn, 'modifiedIntroductionText', 'originalIntroductionText', this.domain.modifiedRecord.chLetterType);
    }
}

export default ChLetterTypeIntroductionController;
