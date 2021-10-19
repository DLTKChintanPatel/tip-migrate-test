// LINT_TAG 47E82E9B395DFAB7B3AB8A09C4E8AC2D455F6235F7FDBD3FB9443771AAF7DCEF
'use strict';
import ImSetupController from '../imSetup.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class CommentsController extends ImSetupController {
    constructor(dataService, $state, imSetupDomain, $stateParams, $q, $scope, $location, $timeout, imSetupService, messageDialogBoxService) {
        super("comments", imSetupService, dataService, $state, imSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.parentScope = $scope.$parent.$parent.vm;
        this.imSetupService = imSetupService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.hasSavedAttachmentBars = false;

        let self = this;
        this.memoLoading = false;
        this.setCommentsAttachSettings();
        this.loadMemoText(this.domain.currentSelectedRecord.commentsMtsn);

        $scope.$on('IM_REVISION_HISTORY_RECORD_CHANGED', () => {
            this.setCommentsAttachSettings();
            this.loadMemoText(this.domain.currentSelectedRecord.commentsMtsn);
        });
    }

    setCommentsAttachSettings() {
        this.commentsAttachSettings = {
            "isViewOnly":          !this.domain.recordEdited,
            "moduleType":          "TCM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };
        this.commentsAttachSettings.canInsertAttachment = (this.userData.businessUnitObj.attachmentInsert == "T");
        this.commentsAttachSettings.maxAttachmentSize = this.userData.setupObj.maxAttachmentSize;
        this.commentsAttachSettings.allowProprietary = (this.userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        this.commentsAttachSettings.canShowProprietary = (this.userData.businessUnitObj.proprietaryAttachments == "T");
        this.commentsAttachSettings.businessUnit = this.userData.businessUnit;
        this.commentsAttachSettings.attachmentGrp = this.domain.currentSelectedRecord.commentsAttachmentGrp;
        this.domain.allAttachmentBarSettings = [ this.commentsAttachSettings ];
    }

    loadMemoText(mtsn) {
        if (this.domain.recordEdited) {
            return;
        }
        let memoTextReqDto = {
            "moduleType":   "TCM",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.mtsnMap[mtsn]) {
            this.setMemoText(mtsn, this.domain.mtsnMap[mtsn]);
        } else {
            if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                this.dataService.getMemoText(memoTextReqDto).then(result => result.data)
                    .then(data => {
                        if (data.message) {
                            this.showWarningMessage(data.message);
                        } else {
                            this.domain.mtsnMap[mtsn] = data.memoHtml;
                            this.setMemoText(mtsn, this.domain.mtsnMap[mtsn]);
                        }
                    });
            } else {
                this.setMemoText(mtsn, "");
            }
        }
    }

    setMemoText(mtsn, text) {
        if (mtsn == this.domain.currentSelectedRecord.commentsMtsn) {
            this.memoLoading = true;
            this.$timeout(()=> {
                this.domain.currentSelectedRecord.commentText = text;
                this.actualCommentsText = text;
                this.memoLoading = false;
            }, 0);
        }
    }

    commentsAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentSelectedRecord.commentsAttachmentGrp = attachmentGrp;
        this.domain.recordEdited = true;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'vm.isFieldReadOnly()';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateTcmParamsCommentsText();
                }
            });
        };
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.commentText',
            "readOnly": 'vm.isFieldReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    updateTcmParamsCommentsText() {
        if (!this.memoLoading && this.domain.actualCommentsText != this.domain.currentSelectedRecord.commentText) {
            this.domain.commentsTextUpdated = true;
            this.domain.recordEdited = true;
        }
    }

    cleanup(eventType, event) {
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if ((super.getGoingToState() != 'app.imsetup.activation' && super.getGoingToState() != 'app.imsetup.comments'  &&  super.getGoingToState() != 'app.imsetup.validation') && this.checkNavigationValidity()) {
                    event.preventDefault();
                } else if (!this.hasSavedAttachmentBars) {
                    event.preventDefault();
                    let goingToState = super.getGoingToState();
                    let goingToStateParams = super.getGoingToStateParams();
                    saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                        this.hasSavedAttachmentBars = true;
                        this.$state.go(goingToState, goingToStateParams);
                    });
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default CommentsController;
