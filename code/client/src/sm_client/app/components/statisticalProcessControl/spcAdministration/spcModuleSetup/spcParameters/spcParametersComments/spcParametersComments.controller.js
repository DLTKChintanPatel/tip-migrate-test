// LINT_TAG 930083924DCEAA024C818BA50F878D1097AF11A7A4B9859ED24641CC31CE0745
'use strict';
import $log from 'hlog';
import SpcParametersController from '../spcParameters.controller';

class SpcParametersCommentsController extends SpcParametersController {
    constructor(spcParametersCommentsService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $location, $timeout, spcParametersService, messageDialogBoxService) {
        super("spcParametersComments", spcParametersService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.spcParametersCommentsService = spcParametersCommentsService;
        this.parentScope = $scope.$parent.$parent;
        this.timeout = $timeout;
        let self = this;

        this.loading = false;
        this.scope.$on('SPC_PARAMETERS_RECORD_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadSpcParametersComments();
        });

        this.initializeAttachmentBar();
        this.loadSpcParametersComments();
    }

    initializeAttachmentBar() {
        this.spcParametersAttachmentSettings = {
            "isViewOnly":          !this.domain.creatingNewRecord,
            "moduleType":          "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.spcParametersAttachmentSettings);
    }

    saveSpcParametersAttachment(attachmentGrp) {
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    updateSpcParametersCommentsText() {
        if (!this.loading && this.unusedModel != this.domain.currentSelectedRecord.commentsText) {
            this.domain.currentSelectedRecord.commentsUpdated = true;
            this.domain.currentSelectedRecord.commentsText = this.unusedModel;
        }
    }

    loadSpcParametersComments() {
        $('#commentsMemo').attr('contenteditable', this.domain.creatingNewRecord);
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.commentsUpdated) {
            let commentsRequestDto = {
                "moduleType":   "SPC",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (commentsRequestDto.mtsn != null && commentsRequestDto.mtsn != 0) {
                this.spcParametersCommentsService.getMemoText( commentsRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loading = true;
                        this.domain.currentSelectedRecord.commentsUpdated = false;
                        this.domain.currentSelectedRecord.commentsText = data.memoHtml;
                        this.unusedModel = this.domain.currentSelectedRecord.commentsText;
                        this.timeout(() => {
                            this.loading = false;
                        }, 300);
                    }
                });
            } else {
                this.loading = true;
                this.domain.currentSelectedRecord.commentsUpdated = false;
                this.domain.currentSelectedRecord.commentsText = '';
                this.unusedModel = "";
                this.timeout(() => {
                    this.loading = false;
                }, 300);
            }
        } else if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commentsUpdated) {
            this.loading = true;
            this.unusedModel = this.domain.currentSelectedRecord.commentsText;
            this.timeout(() => {
                this.loading = false;
            }, 300);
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
                    self.updateSpcParametersCommentsText();
                }
            });
        };
        editorConfig.readOnly = '!vm.domain.creatingNewRecord';
        editorConfig.bindingOptions = {
            "value":    'vm.unusedModel',
            "readOnly": '!vm.domain.creatingNewRecord',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default SpcParametersCommentsController;