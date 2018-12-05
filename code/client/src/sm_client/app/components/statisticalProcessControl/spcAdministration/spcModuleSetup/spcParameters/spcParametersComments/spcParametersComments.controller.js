// LINT_TAG 4E3E79BC09F792EBEEBA53074EA6B89766A1B3F36F0956489BF781568B37F4F2
'use strict';
import $log from 'hlog';
import SpcParametersController from '../spcParameters.controller'

class SpcParametersCommentsController extends SpcParametersController {
    constructor(spcParametersCommentsService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $location, $timeout, spcParametersService, messageDialogBoxService) {
        super("spcParametersComments", spcParametersService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.spcParametersCommentsService = spcParametersCommentsService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;

        this.loading = false;
        let editable = document.getElementById('commentsMemo');
        editable.addEventListener('input', () => { this.updateSpcParametersCommentsText(); });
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
        if(!this.loading && $('#commentsMemo').html() != this.domain.currentSelectedRecord.spcSetupCommentsText) {
            this.domain.currentSelectedRecord.spcSetupCommentsUpdated = true;
            this.domain.currentSelectedRecord.spcSetupCommentsText = $('#commentsMemo').html();
            setTimeout(() => { this.dataModified(); }, 0);
        }
    }

    loadSpcParametersComments() {
        $('#commentsMemo').attr('contenteditable', this.domain.creatingNewRecord);
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.spcSetupCommentsUpdated) {
            let spcSetupCommentsRequestDto = {
                "moduleType":   "SPC",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (spcSetupCommentsRequestDto.mtsn != null && spcSetupCommentsRequestDto.mtsn != 0) {
                this.spcSetupCommentsService.getMemoText( spcSetupCommentsRequestDto ).then( data => {
                    if(data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loading = true;
                        this.domain.currentSelectedRecord.spcSetupCommentsUpdated = false;
                        this.domain.currentSelectedRecord.spcSetupCommentsText = data.memoHtml;
                        $('#commentsMemo').html(data.memoHtml);
                        setTimeout(() => { this.loading = false; }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.spcSetupCommentsUpdated = false;
                this.domain.currentSelectedRecord.spcSetupCommentsText = '';
                $('#commentsMemo').html('');
            }
        }
    }
       
}

export default SpcParametersCommentsController;