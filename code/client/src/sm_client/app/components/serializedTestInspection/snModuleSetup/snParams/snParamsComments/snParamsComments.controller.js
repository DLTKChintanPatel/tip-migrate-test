// LINT_TAG 9DAEAAB7054038290116782F3E053AE8CD08B0E6714CFBB13E439CC8120F93C3
'use strict';
import $log from 'hlog';
import SnParamsController from '../snParams.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../attachmentBar/attachmentBar';

class SnParamsCommentsController extends SnParamsController {
    constructor(snParamsCommentsService, dataService, $state, snparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snParamsComments', dataService, snparamsdomain, snParamsCommentsService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snparamsdomain;
        this.snParamsCommentsService = snParamsCommentsService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.hasSavedAttachmentBars = false;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snParamsComments tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.loadSnSetupCommentsData();
        });

        $scope.$on('RECORD_EDITABLE', function(event, arg) {
            self.snParamsAttachmentSettings.isViewOnly = !self.domain.setScreenAccess();
        });

        this.initAttachmentBars();
        this.loadSnSetupCommentsData();
    }

    initAttachmentBars () {
        this.snParamsAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.snParamsAttachmentSettings );
        this.domain.allAttachmentBarSettings = [ this.snParamsAttachmentSettings ];
    }

    loadSnSetupCommentsData() {
        this.snParamsAttachmentSettings.attachmentGrp = 0;
        if (this.domain.selectedListRow) {
            this.snParamsAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.snParamsAttachmentSettings.isViewOnly = !this.domain.setScreenAccess();

            if (this.domain.selectedListRow.isCommentRevised == 'T' && this.domain.dataChanged == true) {
                this.snComments = this.domain.selectedListRow.commentsText;
                return ;
            }

            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.domain.selectedListRow.commentsMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };
            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.snParamsCommentsService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snComments = data.memoHtml;
                            this.domain.selectedListRow.commentsText = this.snComments;
                        } else {
                            this.snComments = "";
                        }
                    });
            } else {
                this.snComments = "";
            }
        } else {
            this.snComments = "";
        }
    }

    snParamsAttachmentSaveEvent(attachmentGrp) {
        this.domain.selectedListRow.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    commentChanged() {
        this.domain.selectedListRow.commentsText = this.snComments;
        this.domain.selectedListRow.isCommentRevised = "T";
        this.dataChanged();
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.selectedListRow) {
                    if (this.domain.dataChanged && (!super.getGoingToState().includes("snparams") || super.getGoingToState().includes("snparamsuiconfig"))) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        angular.element( '#snParamsCommentsWarningModal' ).modal( 'show' );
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
        editorConfig.readOnly = '!vm.domain.setScreenAccess()';
        editorConfig.bindingOptions = {
            "value":    'vm.snComments',
            "readOnly": '!vm.domain.setScreenAccess()',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default SnParamsCommentsController;
