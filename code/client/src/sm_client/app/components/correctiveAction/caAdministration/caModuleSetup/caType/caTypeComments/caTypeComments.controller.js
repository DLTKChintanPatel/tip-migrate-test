// LINT_TAG 9EEAAC1D946A8387E347F4117177AA16A4D029FBEC53AA02CDF63553B06D9A64
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../../attachmentBar/attachmentBar';

class CaTypeCommentsController extends CaTypeController {
    constructor(caTypeCommentsService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("caTypeComments", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.caTypeCommentsService = caTypeCommentsService;
        this.parentScope = $scope.$parent.$parent;
        this.loading = false;
        this.suppressSave = false;
        this.hasSavedAttachmentBars = false;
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
            "businessUnit":        this.domain.currentSelectedRecord.businessUnit,
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.caTypeAttachmentSettings);
        this.domain.allAttachmentBarSettings = [ this.caTypeAttachmentSettings ];
    }

    saveCaTypeAttachment(attachmentGrp) {
        if (!this.suppressSave) {
            this.dataModified();
        }
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    loadCaTypeComments() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.caTypeCommentsUpdated) {
            let caTypeCommentsRequestDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (caTypeCommentsRequestDto.mtsn != null && caTypeCommentsRequestDto.mtsn != 0) {
                this.caTypeCommentsService.getMemoText( caTypeCommentsRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loading = true;
                        this.domain.currentSelectedRecord.caTypeCommentsUpdated = false;
                        this.domain.currentSelectedRecord.caTypeCommentsText = data.memoHtml;
                        setTimeout(() => {
                            this.loading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.caTypeCommentsUpdated = false;
                this.domain.currentSelectedRecord.caTypeCommentsText = '';
            }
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
                    self.domain.currentSelectedRecord.caTypeCommentsUpdated = true;
                    self.dataModified();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.caTypeCommentsText',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (!this.hasSavedAttachmentBars) {
                    event.preventDefault();
                    this.suppressSave = true;
                    let goingToState = super.getGoingToState();
                    let goingToStateParams = super.getGoingToStateParams();
                    saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                        this.hasSavedAttachmentBars = true;
                        this.$state.go(goingToState, goingToStateParams);
                    });
                } else {
                    this.suppressSave = false;
                    this.hasSavedAttachmentBars = false;
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default CaTypeCommentsController;