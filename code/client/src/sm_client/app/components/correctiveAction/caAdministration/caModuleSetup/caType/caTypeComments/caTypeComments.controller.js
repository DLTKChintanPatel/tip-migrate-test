// LINT_TAG 3537728BA9F87183966C2C71826236B34A34929E72C9F860931174CC2ABB366E
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller'

class CaTypeCommentsController extends CaTypeController {
    constructor(caTypeCommentsService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("caTypeComments", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.caTypeCommentsService = caTypeCommentsService;
        this.parentScope = $scope.$parent.$parent;
        this.loading = false;
        let editable = document.getElementById('commentsMemo');
        editable.addEventListener('input', () => { this.updateCaTypeCommentsText(); });
        this.scope.$on('CA_TYPE_RECORD_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadCaTypeComments();
        });
        this.scope.$on('CA_SHOW_HISTORY_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadCaTypeComments();
        });
        this.initializeAttachmentBar();
        this.loadCaTypeComments();
    }

    initializeAttachmentBar() {
        this.caTypeAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly,
            "moduleType":          "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.caTypeAttachmentSettings);
    }

    saveCaTypeAttachment(attachmentGrp) {
        this.dataModified();
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    updateCaTypeCommentsText() {
        if(!this.loading && $('#commentsMemo').html() != this.domain.currentSelectedRecord.caTypeCommentsText) {
            this.domain.currentSelectedRecord.caTypeCommentsUpdated = true;
            this.domain.currentSelectedRecord.caTypeCommentsText = $('#commentsMemo').html();
            setTimeout(() => { this.dataModified(); }, 0);
        }
    }

    loadCaTypeComments() {
        $('#commentsMemo').attr('contenteditable', !this.domain.isScreenReadOnly);
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.caTypeCommentsUpdated) {
            let caTypeCommentsRequestDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (caTypeCommentsRequestDto.mtsn != null && caTypeCommentsRequestDto.mtsn != 0) {
                this.caTypeCommentsService.getMemoText( caTypeCommentsRequestDto ).then( data => {
                    if(data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loading = true;
                        this.domain.currentSelectedRecord.caTypeCommentsUpdated = false;
                        this.domain.currentSelectedRecord.caTypeCommentsText = data.memoHtml;
                        $('#commentsMemo').html(data.memoHtml);
                        setTimeout(() => { this.loading = false; }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.caTypeCommentsUpdated = false;
                this.domain.currentSelectedRecord.caTypeCommentsText = '';
                $('#commentsMemo').html('');
            }
        }
    }
}

export default CaTypeCommentsController;