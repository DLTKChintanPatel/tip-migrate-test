// LINT_TAG F5E200F93E5DD74767CB66AD1A03BB7162F4C63875244B49BA0987BFE9F99297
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
        let self = this;
        this.domain.currentSelectedRecord.caTypeCommentsUpdated = false;
        this.scope.$on('CA_TYPE_RECORD_CHANGED',function(event,arg){
            self.initializeAttachmentBar.call(self);
            self.loadCaTypeComments.call(self);
        });
        this.initializeAttachmentBar();
        this.loadCaTypeComments();
    }

    initializeAttachmentBar() {
        this.caTypeAttachmentSettings = {
            "isViewOnly":          false,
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
        this.dataModified();
        this.domain.currentSelectedRecord.caTypeCommentsUpdated = true;
    }

    loadCaTypeComments() {
        if (this.domain.currentSelectedRecord) {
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
                        this.domain.currentSelectedRecord.caTypeCommentsUpdated = false;
                        this.domain.currentSelectedRecord.caTypeCommentsText = data.memoHtml;
                    }
                });
            }
        }
    }
}

export default CaTypeCommentsController;