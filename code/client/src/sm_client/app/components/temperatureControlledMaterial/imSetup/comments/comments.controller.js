// LINT_TAG B80FE6D422F7DC5B8B04D242698F3D5C3432F12167F5C856037712A9B0B5FEA8
'use strict';
import ImSetupController from '../imSetup.controller';

class CommentsController extends ImSetupController {
    constructor(dataService, $state, imSetupDomain, $stateParams, $q, $scope, $location, $timeout, imSetupService, messageDialogBoxService) {
        super("comments", imSetupService, dataService, $state, imSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.parentScope = $scope.$parent.$parent.vm;
        this.imSetupService = imSetupService;
        this.messageDialogBoxService = messageDialogBoxService;

        let self = this;
        this.setCommentsAttachSettings();
        this.loadMemoText(this.domain.currentSelectedRecord.commentsMtsn);

        $scope.$on('IM_REVISION_HISTORY_RECORD_CHANGED', () => {
            this.setCommentsAttachSettings();
            this.loadMemoText(this.domain.currentSelectedRecord.commentsMtsn);
        });
    }

    setCommentsAttachSettings() {
        this.commentsAttachSettings = {
            "isViewOnly": !this.domain.recordEdited,
            "moduleType": "TCM",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false,
        };
        this.commentsAttachSettings.canInsertAttachment = (this.userData.businessUnitObj.attachmentInsert == "T");
        this.commentsAttachSettings.maxAttachmentSize = this.userData.setupObj.maxAttachmentSize;
        this.commentsAttachSettings.allowProprietary = (this.userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        this.commentsAttachSettings.canShowProprietary = (this.userData.businessUnitObj.proprietaryAttachments == "T");
        this.commentsAttachSettings.businessUnit = this.userData.businessUnit;
        this.commentsAttachSettings.attachmentGrp = this.domain.currentSelectedRecord.commentsAttachmentGrp;
    }

    loadMemoText(mtsn) {
        if(this.domain.recordEdited) {
            return;
        }
        let memoTextReqDto = {
            "moduleType": "TCM",
            "rStatus": "A",
            "mtsn": mtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.mtsnMap[mtsn]) {
            this.setMemoText(mtsn, this.domain.mtsnMap[mtsn]);
        } else {
            if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                this.dataService.getMemoText(memoTextReqDto).then(result => result.data)
                    .then(data => {
                        if(data.message) {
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
        if(mtsn == this.domain.currentSelectedRecord.commentsMtsn) {
            this.$timeout(()=> {
                this.domain.currentSelectedRecord.commentText = text;
            }, 0);
        }
    }

    commentsAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentSelectedRecord.commentsAttachmentGrp = attachmentGrp;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'vm.isFieldReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.commentText',
            "readOnly": 'vm.isFieldReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

}

export default CommentsController;
