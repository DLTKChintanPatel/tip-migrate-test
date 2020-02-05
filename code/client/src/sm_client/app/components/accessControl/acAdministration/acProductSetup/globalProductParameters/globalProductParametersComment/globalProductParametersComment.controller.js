// LINT_TAG 5D8C7F94D95639AE063B2DDCAB0D79644B398F61085C50D4D77D72907AC6713A
'use strict';
import $log from 'hlog';
import globalProductParametersController from '../globalProductParameters.controller';

class globalProductParametersCommentController extends globalProductParametersController {
    constructor(globalProductParametersCommentService, dataService, $state, globalproductparametersdomain, $stateParams, $q, $scope, $timeout) {
        super('globalProductParametersComment', dataService, globalproductparametersdomain, globalProductParametersCommentService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = globalproductparametersdomain;
        this.globalProductParametersCommentService = globalProductParametersCommentService;
        this.userData = this.dataService.getUser().getUserData();

        // hard coded bu of "???" as gSetup is not bu specific
        this.globalParamsAttachmentSettings = {
            "isViewOnly":          this.domain.viewOnly,
            "moduleType":          "AC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "???",
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };

        let self = this;

        $scope.$on('RECORD_SAVED', function (event, arg) {
            self.populateComment(self);
        });

        $scope.$on('HISTORY_RECORD_CHANGED', () => {
            self.populateComment(self);
        });

        this.populateComment(this);
    }

    populateComment(self) {
        if (self.domain.currentSelectedRecord && self.domain.currentSelectedRecord.commentsMtsn && self.domain.currentSelectedRecord.commentsMtsn > 0) {
            // hard coded businessunit of '???' as gSetup doesn't have a business unit
            let params = {
                "moduleType":   "AC",
                "mtsn":         self.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": "???"
            };
            this.globalProductParametersCommentService.getMemoText(params).then(data => {
                $log.info("getMemoText: ", data);
                self.domain.currentSelectedRecord.isCommentsUpdating = false;
                self.domain.currentSelectedRecord.commentsText = data.memoHtml;
                self.domain.currentSelectedRecordOriginal.commentsText = data.memoHtml;
            });
        } else {
            self.domain.currentSelectedRecord.commentsText = "";
            self.domain.currentSelectedRecordOriginal.commentsText = "";
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = this.domain.viewOnly;
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', function (delta, oldDelta, source) {
                if (source == 'user') {
                    self.domain.currentSelectedRecord.isCommentsUpdating = true;
                    self.domain.recordIsEdited();
                }
            });
        };
        editorConfig.bindingOptions = {
            "value": 'vm.domain.currentSelectedRecord.commentsText'
        };
        return editorConfig;
    }

    saveGlobalParamsAttachment(attachGrp) {
        self.domain.currentSelectedRecord.attachmentGrp = attachGrp;
        self.domain.recordIsEdited();
    }
}

export default globalProductParametersCommentController;