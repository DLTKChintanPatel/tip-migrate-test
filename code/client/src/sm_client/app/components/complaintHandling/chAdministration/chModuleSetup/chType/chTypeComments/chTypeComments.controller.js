// LINT_TAG 2987593B5324F6FC4A3CFB88563BCCCECC5E2CFCC04AD8F2A77E3A1676513E86
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller';

class ChTypeCommentsController extends ChTypeController {
    constructor(chTypeCommentsService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chTypeComments", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chTypeCommentsService = chTypeCommentsService;
        this.parentScope = $scope.$parent.$parent;
        this.loading = false;
        this.scope.$on('CH_TYPE_RECORD_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadChTypeComments();
        });
        this.scope.$on('CH_SHOW_HISTORY_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadChTypeComments();
        });
        this.scope.$on('CANCEL_CH_TYPE_CHANGES', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadChTypeComments();
        });
        this.initializeAttachmentBar();
        this.loadChTypeComments();
    }

    initializeAttachmentBar() {
        this.chTypeAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly,
            "moduleType":          "CH",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.chTypeAttachmentSettings);
        this.domain.allAttachmentBarSettings = [ this.chTypeAttachmentSettings ];
    }

    saveChTypeAttachment(attachmentGrp) {
        this.dataModified();
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    loadChTypeComments() {
        if (this.domain.currentSelectedRecord && !this.domain.memoTextEdited) {
            let chTypeCommentsRequestDto = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (chTypeCommentsRequestDto.mtsn != null && chTypeCommentsRequestDto.mtsn != 0) {
                this.chTypeCommentsService.getMemoText( chTypeCommentsRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loading = true;
                        this.domain.memoTextEdited = false;
                        this.domain.currentSelectedRecord.memoText = data.memoHtml;
                        setTimeout(() => {
                            this.loading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.memoTextEdited = false;
                this.domain.currentSelectedRecord.memoText = '';
            }
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.domain.memoTextEdited = true;
                    self.dataModified();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.memoText',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default ChTypeCommentsController;