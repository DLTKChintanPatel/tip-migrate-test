// LINT_TAG AC9241D1E2E5BC24117EC94AE9C74D41480C7FCB6E6FBAEFCE2A7A96E3522D23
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

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.valueChanged();
                }
            });
        };
        editorConfig.readOnly = 'vm.isFieldReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.modifiedClosingText',
            "readOnly": 'vm.isFieldReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default ChLetterTypeClosingController;
