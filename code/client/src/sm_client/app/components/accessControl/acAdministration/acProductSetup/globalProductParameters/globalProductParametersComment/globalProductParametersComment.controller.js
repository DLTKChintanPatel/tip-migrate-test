// LINT_TAG 6532F4B966B53659D86B9B90AD05FBFCF78589E9BF25056AD2ACD82D4AF6292D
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

        if ( !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.gsetupSn) {
            this.getGSetup();
        }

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

    getGSetup() {
        let params = {
        };
        this.dataService.getGSetup(params)
            .then(result => {
                if (result.data.message) {
                    this.warningMessage = result.data.message;
                    angular.element('#globalCommentWarningModal').modal('show');
                } else {
                    if (result.data.gsetupSn) {
                        this.domain.currentSelectedRecord = result.data;
                    } else {
                        this.secGrpToSprTypeRelationGridData = [];
                    }
                    this.domain.currentSelectedRecordOriginal = angular.copy(this.domain.currentSelectedRecord);
                }
            });
    }
}

export default globalProductParametersCommentController;