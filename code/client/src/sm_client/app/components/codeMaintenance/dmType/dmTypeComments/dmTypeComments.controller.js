// LINT_TAG F99C82CD046A9DB3C52A66C7D55FB4171BADB2E7402FB4FF5270643D35241F56
'use strict';
import $log from 'hlog';
import dmTypeController from '../dmType.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class dmTypeCommentsController extends dmTypeController {
    constructor(dmTypeCommentsService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmTypeComments', dataService, dmtypedomain, dmTypeCommentsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmtypedomain;
        this.dmTypeCommentsService = dmTypeCommentsService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.manageScreenAccess();
        this.initAttachmentBars();
        this.loadCommentData(this.domain.dmType);
        let self = this;
        this.hasSavedAttachmentBars = false;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.commentAttachmentSetting.attachmentGrp = 0;
            self.domain.dmType.isAttachmentModified = "F";
            self.domain.dmType.isCommentRevised = "F";
            self.loadCommentData(self.domain.dmType);
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.commentAttachmentSetting.attachmentGrp = 0;
            self.domain.dmType.isAttachmentModified = "F";
            self.domain.dmType.isCommentRevised = "F";
            self.loadCommentData(self.domain.dmType);
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.commentAttachmentSetting.attachmentGrp = 0;
            self.domain.dmType.isAttachmentModified = "F";
            self.domain.dmType.isCommentRevised = "F";
            self.loadCommentData(self.domain.dmType);
        } );
    }

    // manageScreenAccess(){
    //     this.screenIsViewOnly= false;
    //     if(this.isDMTypeModuleViewOnly()){
    //         this.screenIsViewOnly = true;
    //     }
    // }

    manageScreenAccess() {
        this.screenIsViewOnly = this.domain.screenIsViewOnly;
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
        if (this.userData.businessUnit != this.domain.dmType.businessUnit) {
            this.screenIsViewOnly = true;
            this.gridCanEdit = !this.screenIsViewOnly;
        }
    }

    initAttachmentBars () {
        this.commentAttachmentSetting = {
            "isViewOnly":          this.screenIsViewOnly,
            "moduleType":          "DM",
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

    loadCommentData (dmType) {
        this.commentAttachmentSetting.attachmentGrp = dmType.attachmentGrp;
        this.commentAttachmentSetting.businessUnit = dmType.businessUnit;
        if (dmType && dmType.commentsMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "DM",
                "rStatus":      "A",
                "mtsn":         dmType.commentsMtsn,
                "businessUnit": dmType.businessUnit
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
        this.domain.dmType.attachmentGrp = attachmentGrp;
        this.domain.dmType.isAttachmentModified = "T";
        this.dataModified();
    }

    commentChanged() {
        this.domain.dmType.commentsStringMtsn = this.commentsForType;
        this.domain.dmType.isCommentRevised = "T";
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
                        let goingToState = super.getGoingToState();
                        let goingToStateParams = super.getGoingToStateParams();
                        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.$state.go(goingToState, goingToStateParams);
                        });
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
        editorConfig.height = 250;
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

export default dmTypeCommentsController;