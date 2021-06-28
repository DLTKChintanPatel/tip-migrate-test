// LINT_TAG F4EDF033435D1A912FDDE719AA8740710553B3838C7BA494639E798849ED407D
'use strict';

import FmeTypeController from '../fmeType.controller';

class FmeTypeCommentsController extends FmeTypeController {
    constructor(fmeTypeCommentsService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, fmeTypeService, messageDialogBoxService) {
        super("fmeTypeComments", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.fmeTypeCommentsService = fmeTypeCommentsService;
        this.loading = false;
        this.initializeAttachmentBar();
        this.loadFmeTypeComments();

        this.scope.$on('FME_TYPE_RECORD_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadFmeTypeComments();
        });
        this.scope.$on('FME_SHOW_HISTORY_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadFmeTypeComments();
        });
    }

    initializeAttachmentBar() {
        this.fmeTypeAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly,
            "moduleType":          "FME",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.fmeTypeAttachmentSettings);
    }

    saveFmeTypeAttachment(attachmentGrp) {
        this.dataModified();
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    loadFmeTypeComments() {
        if (this.domain.currentSelectedRecord && !this.domain.isCommentsUpdated) {
            let params = {
                "moduleType":   "FME",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (params.mtsn != null && params.mtsn != 0) {
                this.fmeTypeCommentsService.getMemoText(params).then(data => {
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

export default FmeTypeCommentsController;