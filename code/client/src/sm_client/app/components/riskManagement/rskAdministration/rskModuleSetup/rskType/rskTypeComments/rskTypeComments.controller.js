// LINT_TAG 2AC8EBB62F8B9A190985254EFEC9D6B6CDEDFF00076991344CA272624C330E88
'use strict';
import $log from 'hlog';
import RskTypeController from '../rskType.controller';

class RskTypeCommentsController extends RskTypeController {
    constructor(rskTypeCommentsService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskTypeComments", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.rskTypeCommentsService = rskTypeCommentsService;
        this.parentScope = $scope.$parent.$parent;
        this.loading = false;
        this.scope.$on('RSK_TYPE_RECORD_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadRskTypeComments();
        });
        this.scope.$on('CA_SHOW_HISTORY_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadRskTypeComments();
        });
        this.initializeAttachmentBar();
        this.loadRskTypeComments();
    }

    initializeAttachmentBar() {
        this.rskTypeAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly,
            "moduleType":          "RSK",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.rskTypeAttachmentSettings);
    }

    saveRskTypeAttachment(attachmentGrp) {
        this.dataModified();
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    loadRskTypeComments() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.rskTypeCommentsUpdated) {
            let rskTypeCommentsRequestDto = {
                "moduleType":   "RSK",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (rskTypeCommentsRequestDto.mtsn != null && rskTypeCommentsRequestDto.mtsn != 0) {
                this.rskTypeCommentsService.getMemoText( rskTypeCommentsRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loading = true;
                        this.domain.currentSelectedRecord.rskTypeCommentsUpdated = false;
                        this.domain.currentSelectedRecord.rskTypeCommentsText = data.memoHtml;
                        setTimeout(() => {
                            this.loading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.rskTypeCommentsUpdated = false;
                this.domain.currentSelectedRecord.rskTypeCommentsText = '';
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
                    self.domain.currentSelectedRecord.rskTypeCommentsUpdated = true;
                    self.dataModified();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.rskTypeCommentsText',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default RskTypeCommentsController;