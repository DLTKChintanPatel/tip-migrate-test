// LINT_TAG B13AE0B4564C1CEF524A5257E770AC1327EAB89695D905F143BDDDF17231B454
'use strict';

import ApqTypeController from '../apqType.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../../attachmentBar/attachmentBar';

class ApqTypeCommentsController extends ApqTypeController {
    constructor(apqTypeCommentsService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, apqTypeService, messageDialogBoxService) {
        super("apqTypeComments", apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.apqTypeCommentsService = apqTypeCommentsService;
        this.loading = false;
        this.initializeAttachmentBar();
        this.loadApqTypeComments();

        this.scope.$on('APQ_TYPE_RECORD_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadApqTypeComments();
        });
        this.scope.$on('APQ_SHOW_HISTORY_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadApqTypeComments();
        });
    }

    initializeAttachmentBar() {
        this.apqTypeAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly,
            "moduleType":          "APQ",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.currentSelectedRecord.businessUnit,
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.apqTypeAttachmentSettings);
        this.domain.allAttachmentBarSettings = [ this.apqTypeAttachmentSettings ];
    }

    saveApqTypeAttachment(attachmentGrp) {
        this.dataModified();
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    loadApqTypeComments() {
        if (this.domain.currentSelectedRecord && !this.domain.isCommentsUpdated) {
            let params = {
                "moduleType":   "APQ",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (params.mtsn != null && params.mtsn != 0) {
                this.apqTypeCommentsService.getMemoText(params).then(data => {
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

export default ApqTypeCommentsController;