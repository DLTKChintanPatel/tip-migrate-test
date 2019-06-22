// LINT_TAG 9351374CAAFC2C9D4EBACBD32B1950130235493BFA6FCDFE4D47429933C3CAAA
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller'

class ChTypeCommentsController extends ChTypeController {
    constructor(chTypeCommentsService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chTypeComments", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chTypeCommentsService = chTypeCommentsService;
        this.parentScope = $scope.$parent.$parent;
        this.loading = false;
        let editable = document.getElementById('commentsMemo');
        editable.addEventListener('input', () => { this.updatememoText(); });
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
    }

    saveChTypeAttachment(attachmentGrp) {
        this.dataModified();
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    updatememoText() {
        if(!this.loading && $('#commentsMemo').html() != this.domain.currentSelectedRecord.memoText) {
            this.domain.memoTextEdited = true;
            this.domain.currentSelectedRecord.memoText = $('#commentsMemo').html();
            setTimeout(() => { this.dataModified(); }, 0);
        }
    }

    loadChTypeComments() {
        $('#commentsMemo').attr('contenteditable', !this.domain.isScreenReadOnly);
        if (this.domain.currentSelectedRecord && !this.domain.memoTextEdited) {
            let chTypeCommentsRequestDto = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (chTypeCommentsRequestDto.mtsn != null && chTypeCommentsRequestDto.mtsn != 0) {
                this.chTypeCommentsService.getMemoText( chTypeCommentsRequestDto ).then( data => {
                    if(data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loading = true;
                        this.domain.memoTextEdited = false;
                        this.domain.currentSelectedRecord.memoText = data.memoHtml;
                        $('#commentsMemo').html(data.memoHtml);
                        setTimeout(() => { this.loading = false; }, 300);
                    }
                });
            } else {
                this.domain.memoTextEdited = false;
                this.domain.currentSelectedRecord.memoText = '';
                $('#commentsMemo').html('');
            }
        }
    }
}

export default ChTypeCommentsController;