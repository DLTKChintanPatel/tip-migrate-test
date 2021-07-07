// LINT_TAG 15E1631EC9AD8A8FFF4B2E882F47E6A8AEF7DDF69493415A30CC548722D3B378
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import TmSetupController from '../tmSetup.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../attachmentBar/attachmentBar';

class TmSetupCommentsController extends TmSetupController {
    constructor(tmSetupCommentsService, dataService, $state, tmsetupdomain, $stateParams, $q, $scope, $location, $timeout, tmsetupservice) {
        super(tmSetupCommentsService, dataService, $state, tmsetupdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmSetupCommentsService = tmSetupCommentsService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmSetupService = tmsetupservice;
        this.domain = tmsetupdomain;
        this.hasSavedAttachmentBars = false;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("tmParamsComments tip:logout");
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
            self.loadTmSetupCommentsData();
        });

        $scope.$on('RECORD_EDITABLE', function(event, arg) {
            //$('#setupMemo').attr('contenteditable', true);
            self.setupAttachSettings.isViewOnly = !self.domain.setScreenAccess();
        });

        this.initAttachmentBars();
        if (this.domain.saveDataDisable) {
            this.loadTmSetupCommentsData();
        } else {
            this.tmComments = lodash.get(this, 'domain.currentSelectedRecord.commentsText');
            this.setupAttachSettings.attachmentGrp = lodash.get(this, 'domain.currentSelectedRecord.attachmentGrp');
            this.setupAttachSettings.isViewOnly = !this.domain.setScreenAccess();
        }
    }

    initAttachmentBars () {
        this.setupAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "TM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "isNotLegacy":         true
        };

        this.setupAttachBars( this.setupAttachSettings );
        this.domain.allAttachmentBarSettings = [ this.setupAttachSettings ];
    }

    loadTmSetupCommentsData() {
        this.setupAttachSettings.attachmentGrp = 0;
        if (this.domain.currentSelectedRecord) {
            this.setupAttachSettings.attachmentGrp = this.domain.currentSelectedRecord.attachmentGrp;
            this.setupAttachSettings.isViewOnly = this.domain.accessType != 'E';
            let memoTextReqDto = {
                "moduleType":   "TM",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            if (this.domain.currentSelectedRecord.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.dataService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data.data && data.data.memoHtml !== null && data.data.memoHtml !== "") {
                            this.tmComments = data.data.memoHtml;
                            this.domain.currentSelectedRecord.commentsText = this.tmComments;
                        } else {
                            this.tmComments = "";
                        }
                    });
            } else {
                this.tmComments = "";
            }
        } else {
            this.setupAttachSettings.attachmentGrp = 0;
            this.setupAttachSettings.isViewOnly = true;
            this.tmComments = "";
        }
    }

    saveSetupAttachments(attachmentGrp) {
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    commentChanged() {
        this.domain.currentSelectedRecord.commentsText = this.tmComments;
        this.domain.currentSelectedRecord.isCommentRevised = "T";
        this.dataChanged();
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.currentSelectedRecord) {
                    if (this.domain.dataChanged && (!super.getGoingToState().includes("tmsetup") || super.getGoingToState().includes("tmsetuplist"))) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        angular.element( '#tmParamsCommentsWarningModal' ).modal( 'show' );
                    } else {
                        if (!this.hasSavedAttachmentBars) {
                            event.preventDefault();
                            let goingToState = super.getGoingToState();
                            let goingToStateParams = super.getGoingToStateParams();
                            saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                                this.hasSavedAttachmentBars = true;
                                this.$state.go(goingToState, goingToStateParams);
                            });
                        } else {
                            // this.hasSavedAttachmentBars = false;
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
            "value":    'vm.tmComments',
            "readOnly": '!vm.domain.setScreenAccess()',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default TmSetupCommentsController;
