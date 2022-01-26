// LINT_TAG C9619480268FEB61502966692B587986EE2FE1B47B71EDEA440D109B756A1569
'use strict';
import $log from 'hlog';
import AmTypeController from '../amType.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class AmTypeCommentsController extends AmTypeController {
    constructor(dataService, $state, amTypeDomain, $stateParams, $q, $scope, $location, $timeout, amTypeService) {
        super("amTypeComments", amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout);
        let self = this;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.domain = amTypeDomain;
        this.parentScope = $scope.$parent.$parent;
        this.amTypeService = amTypeService;
        this.suppressSave = false;
        this.hasSavedAttachmentBars = false;

        $scope.$on( 'tip:logout', () => {
            $log.info( "amTypeComments tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on('AM_TYPE_RECORD_CHANGED', function (event, arg) {
            self.loadCommentsMemoText();
        });

        $scope.$on('AM_SHOW_HISTORY_CHANGED', function (event, arg) {
            self.isScreenReadOnly = self.domain.isScreenReadOnly;
            self.initAttachmentBars();
            self.loadCommentsMemoText();
        });

        this.initAttachmentBars();
        this.loadCommentsMemoText();
    }

    initAttachmentBars () {
        this.commentsAttachSettings = {
            "isViewOnly":          this.isScreenReadOnly,
            "moduleType":          "AM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.commentsAttachSettings );
        this.domain.allAttachmentBarSettings = [ this.commentsAttachSettings ];
    }

    /**
     * This method is used to configure and setup attachment bars
     */
    setupAttachBars(settings) {
        let user = this.getUser();
        let userData = user.getUserData();
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        settings.businessUnit = userData.businessUnit;
    }

    commentAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
        if (!this.suppressSave) {
            this.domain.memoTextEdited = true;
            this.dataChanged();
        }
    }

    commentChanged() {
        this.domain.memoTextEdited = true;
        this.dataChanged();
    }

    loadCommentsMemoText () {
        this.commentsAttachSettings.attachmentGrp = this.domain.currentSelectedRecord.attachmentGrp;
        this.commentsAttachSettings.businessUnit = this.domain.currentSelectedRecord.businessUnit;
        var deferred = this.$q.defer();
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "AM",
            "rStatus":      "A",
            "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.dataService.getMemoText( memoTextReqDto )
                .then(result => result.data)
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.domain.memoText = data.memoHtml;
                    } else {
                        this.domain.memoText = '';
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                } );
        } else {
            this.domain.memoText = '';
            deferred.resolve();
        }

        return deferred.promise;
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
        editorConfig.readOnly = this.isScreenReadOnly;
        editorConfig.bindingOptions = {
            "value":    'vm.domain.memoText',
            "readOnly": 'vm.isScreenReadOnly',
            "disabled": 'vm.isScreenReadOnly'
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

export default AmTypeCommentsController;
