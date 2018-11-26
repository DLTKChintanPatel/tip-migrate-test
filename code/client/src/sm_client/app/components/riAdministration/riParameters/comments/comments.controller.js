// LINT_TAG 4D422AE2A0287771C3357D93995DCC94BEB8787514A002566168639906B8980E
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';
class CommentsController extends RiParametersController {
    constructor(commentsService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("comments", commentsService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.commentsService = commentsService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;
        this.timeout = $timeout;
        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});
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
