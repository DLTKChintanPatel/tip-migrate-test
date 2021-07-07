// LINT_TAG 5C1927D7B7D3C1385AF9CAB292E486EAD30D01A3043D0107EBFE76E98A120752
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../attachmentBar/attachmentBar';

class ncTypeSetupCommentsController extends ncTypeSetupController {
    constructor(ncTypeSetupCommentsService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout) {
        super('ncTypeSetupComments', dataService, nctypesetupdomain, ncTypeSetupCommentsService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupCommentsService = ncTypeSetupCommentsService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.manageScreenAccess();
        this.initAttachmentBars();
        this.loadCommentData(this.domain.ncType);
        let self = this;
        this.suppressSave = false;
        this.hasSavedAttachmentBars = false;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.commentAttachmentSetting.attachmentGrp = 0;
            self.domain.ncType.isAttachmentModified = "F";
            self.domain.ncType.isCommentRevised = "F";
            self.loadCommentData(self.domain.ncType);
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.commentAttachmentSetting.attachmentGrp = 0;
            self.domain.ncType.isAttachmentModified = "F";
            self.domain.ncType.isCommentRevised = "F";
            self.loadCommentData(self.domain.ncType);
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.commentAttachmentSetting.attachmentGrp = 0;
            self.domain.ncType.isAttachmentModified = "F";
            self.domain.ncType.isCommentRevised = "F";
            self.loadCommentData(self.domain.ncType);
        } );
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isNcTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    initAttachmentBars () {
        this.commentAttachmentSetting = {
            "isViewOnly":          this.screenIsViewOnly,
            "moduleType":          "NC",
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

    loadCommentData (ncType) {
        this.commentAttachmentSetting.attachmentGrp = ncType.attachmentGrp;
        if (ncType && ncType.commentsMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         ncType.commentsMtsn,
                "businessUnit": ncType.businessUnit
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
        this.domain.ncType.attachmentGrp = attachmentGrp;
        if (!this.suppressSave) {
            this.domain.ncType.isAttachmentModified = "T";
            this.dataModified();
        }
    }

    commentChanged() {
        this.domain.ncType.commentText = this.commentsForType;
        this.domain.ncType.isCommentRevised = "T";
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

export default ncTypeSetupCommentsController;