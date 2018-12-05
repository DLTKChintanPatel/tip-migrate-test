// LINT_TAG AEE2E26B0F69127D334675A5D8E9CB328BB15CA1C8FA6E9D958F8A0D7FE8B12
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';
class CommentsController extends RiParametersController {
    constructor(commentsService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("comments", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.commentsService = commentsService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;
        this.timeout = $timeout;
        let self = this;

        $scope.$on('RI_SETUP_LOADED', () => {
            // TODO:
        });
        this.getAttachmentSettings();
        this.setContentEditableAttributes();
        this.memoLoading = false;
        let comments = document.getElementById('riSetupComments');
        comments.addEventListener('input', () => {
            this.updateRIParamsCommentsText();
        });
        this.loadMemoFields();
        this.scope.$on('CANCEL_RI_PARAMETERS_CHANGES', () => {
            this.setContentEditableAttributes();
            this.loadMemoFields();
            this.getAttachmentSettings();
        });
        this.scope.$on('SAVE_RI_PARAMETERS_CHANGES', () => {
            this.setContentEditableAttributes();
            this.loadMemoFields();
            this.getAttachmentSettings();
        });
    }

    setCommentsElement(){
        this.memoLoading = true;
        $('#riSetupComments').html(this.domain.currentSelectedRevision.commentsText);
        this.timeout(()=>{
            this.memoLoading = false;
        },300);
    }

    setContentEditableAttributes() {
        $('#riSetupComments').attr('contenteditable', !this.isFieldDisabled());
    }

    loadMemoFields() {
        if (!this.objectIsEmpty(this.domain.currentSelectedRevision)) {
            if (!this.domain.currentSelectedRevision.commentsTextUpdated) {
                this.loadCommentsMemo().then(() => {
                    this.setCommentsElement();
                });
            } else {
                this.setCommentsElement();
            }
        } else {
            $('#riSetupComments').html('');
        }
    }

    updateRIParamsCommentsText() {
        if (!this.memoLoading && $('#riSetupComments').html() != this.domain.currentSelectedRevision.commentsText) {
            this.domain.currentSelectedRevision.commentsTextUpdated = true;
            this.domain.currentSelectedRevision.commentsText = $('#riSetupComments').html();
        }
    }

    getAttachmentSettings() {
        this.commentsAttachSettings = {
            "isViewOnly": !this.domain.recordIsEdited,
            "moduleType": "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false,
        };
        this.setupAttachBars(this.commentsAttachSettings);
    }

    commentsAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentSelectedRevision.attachmentGrp = attachmentGrp;
    }

}

export default CommentsController;
