// LINT_TAG 7E0283BB45FF034D55BC41C9DDF7EF93B58E6709D44060022DE5C33573DFDAF0
'use strict';
import $log from 'hlog';
import gtTypeController from '../gtType.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class gtTypeCommentsController extends gtTypeController {
    constructor(gtTypeCommentsService, dataService, $state, gttypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('gtTypeComments', dataService, gttypedomain, gtTypeCommentsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = gttypedomain;
        this.gtTypeCommentsService = gtTypeCommentsService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.manageScreenAccess();
        this.initAttachmentBars();
        this.loadCommentData(this.domain.gtType);
        this.hasSavedAttachmentBars = false;
        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.commentAttachmentSetting.attachmentGrp = 0;
            self.domain.gtType.isAttachmentModified = "F";
            self.domain.gtType.commentsTextEdited = false;
            self.loadCommentData(self.domain.gtType);
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.commentAttachmentSetting.attachmentGrp = 0;
            self.domain.gtType.isAttachmentModified = "F";
            self.domain.gtType.commentsTextEdited = false;
            self.loadCommentData(self.domain.gtType);
        } );

        $scope.$on( 'SAVE_DATA_GT_TYPE', function ( event, arg ) {
            self.commentAttachmentSetting.attachmentGrp = 0;
            self.domain.gtType.isAttachmentModified = "F";
            self.domain.gtType.commentsTextEdited = false;
            self.loadCommentData(self.domain.gtType);
        } );
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isGTTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    initAttachmentBars () {
        this.commentAttachmentSetting = {
            "isViewOnly":          this.screenIsViewOnly,
            "moduleType":          "GT",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.commentAttachmentSetting );
        this.domain.allAttachmentBarSettings = [ this.commentAttachmentSetting ];
    }

    loadCommentData (gtType) {
        this.commentAttachmentSetting.attachmentGrp = gtType.attachmentGrp;
        this.commentAttachmentSetting.businessUnit = gtType.businessUnit;
        if (gtType && gtType.commentsMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "GT",
                "rStatus":      "A",
                "mtsn":         gtType.commentsMtsn,
                "businessUnit": gtType.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.dataService.getMemo( memoRequestDto )
                    .then( data => {
                        this.commentsForType = data.data.memoHtml;
                    } );
            } else {
                this.commentsForType = "";
            }
        } else {
            this.commentsForType = "";
        }
    }

    commentAttachmentSaveEvent(attachmentGrp) {
        this.domain.gtType.attachmentGrp = attachmentGrp;
        this.domain.gtType.isAttachmentModified = "T";
        this.dataModified();
    }

    commentChanged() {
        this.domain.gtType.commentText = this.commentsForType;
        this.domain.gtType.commentsTextEdited = true;
        this.dataModified();
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#commentWarningMess' ).modal( 'show' );
                } else if (!this.hasSavedAttachmentBars) {
                    event.preventDefault();
                    let goingToState = super.getGoingToState();
                    let goingToStateParams = super.getGoingToStateParams();
                    saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                        this.hasSavedAttachmentBars = true;
                        this.$state.go(goingToState, goingToStateParams);
                    });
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

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 550;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.commentChanged();
                }
            });
        };
        editorConfig.readOnly = 'vm.screenIsViewOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.commentsForType',
            "readOnly": 'vm.screenIsViewOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default gtTypeCommentsController;