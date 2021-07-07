// LINT_TAG F3BA35FD1781CC680558F829D67E5B3AB890F0291B1570EB84A6E34B47EAB6F2
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class CommentsController extends RiParametersController {
    constructor(commentsService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("comments", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.commentsService = commentsService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;
        this.timeout = $timeout;
        this.suppressSave = false;
        this.hasSavedAttachmentBars = false;
        let self = this;

        this.getAttachmentSettings();
        this.setContentEditableAttributes();
        this.memoLoading = false;
        this.loadMemoFields();
        this.scope.$on('CANCEL_RI_PARAMETERS_CHANGES', () => {
            this.setContentEditableAttributes();
            this.loadMemoFields();
            this.getAttachmentSettings();
        });
        this.scope.$on('CREATE_RI_PARAMETER_REVISION', () => {
            this.setContentEditableAttributes();
            this.loadMemoFields();
            this.getAttachmentSettings();
        });
        $scope.$on('RI_SETUP_LOADED', () => {
            this.setContentEditableAttributes();
            this.loadMemoFields();
            this.getAttachmentSettings();
        });
    }

    setCommentsElement() {
        this.memoLoading = true;
        this.unusedHeaderModel = this.domain.currentSelectedRevision.commentsText;
        this.timeout(()=>{
            this.memoLoading = false;
        }, 300);
    }

    setContentEditableAttributes() {
    }

    loadMemoFields() {
        if (!this.objectIsEmpty(this.domain.currentSelectedRevision)) {
            if (!this.domain.commentsTextUpdated) {
                this.loadCommentsMemo().then(() => {
                    this.setCommentsElement();
                });
            } else {
                this.setCommentsElement();
            }
        } else {
            this.unusedHeaderModel = "";
        }
    }

    updateRIParamsCommentsText() {
        if (!this.memoLoading && this.unusedHeaderModel != this.domain.currentSelectedRevision.commentsText) {
            this.domain.commentsTextUpdated = true;
            this.domain.currentSelectedRevision.commentsText = this.unusedHeaderModel;
            this.domain.recordIsEdited = true;
        }
        this.scope.$apply();
    }

    getAttachmentSettings() {
        this.commentsAttachSettings = {
            "isViewOnly":          this.isFieldDisabled(),
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRevision.attachmentGrp,
            "viewingDoc":          false,
        };
        this.setupAttachBars(this.commentsAttachSettings);
        this.domain.allAttachmentBarSettings = [ this.commentsAttachSettings ];
    }

    commentsAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentSelectedRevision.attachmentGrp = attachmentGrp;
        this.domain.recordIsEdited = this.domain.recordIsEdited || !this.suppressSave;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateRIParamsCommentsText();
                }
            });
        };
        editorConfig.readOnly = 'vm.isFieldDisabled()';
        editorConfig.bindingOptions = {
            "value":    'vm.unusedHeaderModel',
            "readOnly": 'vm.isFieldDisabled()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (((super.getGoingToState() == 'app.riparameters.revisionhistory' || !super.getGoingToState().includes('app.riparameters')) && this.checkNavigationValidity())
                        || this.domain.identificationUILayoutChanged || this.domain.traceableResultUILayoutChanged || this.domain.nontraceableResultUILayoutChanged) {
                    // event.preventDefault();
                    // this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    // this.openSaveCancelWarningModal();
                } else {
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
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default CommentsController;
