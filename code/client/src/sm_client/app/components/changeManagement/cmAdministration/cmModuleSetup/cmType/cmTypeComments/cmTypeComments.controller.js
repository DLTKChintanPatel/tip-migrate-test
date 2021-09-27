// LINT_TAG 66A19315C33B7DCCFC5DF0CE6C684E21F7A7B02F5A2DD82D6355F8BBE97866C9
'use strict';

import CmTypeController from '../cmType.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../../attachmentBar/attachmentBar';

class CmTypeCommentsController extends CmTypeController {
    constructor(cmTypeCommentsService, dataService, $state, cmTypeDomain, $q, $scope, $timeout, cmTypeService, messageDialogBoxService) {
        super("cmTypeComments", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.cmTypeCommentsService = cmTypeCommentsService;
        this.loading = false;
        this.initializeAttachmentBar();
        this.loadCmTypeComments();

        this.scope.$on('CM_TYPE_RECORD_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadCmTypeComments();
        });
        this.scope.$on('CM_SHOW_HISTORY_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadCmTypeComments();
        });
    }

    initializeAttachmentBar() {
        this.cmTypeAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly,
            "moduleType":          "CM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.cmTypeAttachmentSettings);
        this.domain.allAttachmentBarSettings = [ this.cmTypeAttachmentSettings ];
    }

    saveCmTypeAttachment(attachmentGrp) {
        this.dataModified();
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    loadCmTypeComments() {
        if (this.domain.currentSelectedRecord && !this.domain.isCommentsUpdated) {
            let params = {
                "moduleType":   "CM",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (params.mtsn != null && params.mtsn != 0) {
                this.cmTypeCommentsService.getMemoText(params).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loading = true;
                        this.domain.isCommentsUpdated = false;
                        this.domain.comments = data.memoHtml;
                        setTimeout(() => {
                            this.loading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.isCommentsUpdated = false;
                this.domain.comments = "";
            }
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            //TODO: Check
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.domain.isCommentsUpdated = true;
                    self.dataModified();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.comments',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default CmTypeCommentsController;