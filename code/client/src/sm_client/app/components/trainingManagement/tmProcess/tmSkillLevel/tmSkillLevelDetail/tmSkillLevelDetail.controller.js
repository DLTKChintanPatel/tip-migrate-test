// LINT_TAG 9BF8DB01FDEB3F62F2EA0C3A4966E9414F31B775D70CD0C460112DE850041E5C
'use strict';
import $log from 'hlog';
import TmSkillLevelController from '../tmSkillLevel.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../../grid/grid.controller';

class TmSkillLevelDetailController extends TmSkillLevelController {
    constructor(tmSkillLevelDetailService, dataService, $state, tmskillleveldomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('tmSkillLevelDetail', dataService, tmskillleveldomain, tmSkillLevelDetailService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = tmskillleveldomain;
        this.tmSkillLevelDetailService = tmSkillLevelDetailService;
        this.userData = this.dataService.getUser().getUserData();
        this.parentScope = $scope.$parent.$parent.vm;
        var self = this;
        if ( this.domain.selectedListRow != null) {
            this.domain.selectedListRow.allowSupervisorOverride = "T";
        }

        this.firstReceiptHistoryListGridContainer = this.enums.FIRST_RECEIPT_HISTORY_LIST_GRID_CONTAINER;
        this.firstReceiptHistoryListGenericName = this.enums.FIRST_RECEIPT_HISTORY_LIST_GENERIC_NAME;
        this.firstReceiptHistoryList = [];

        $scope.$on( 'tip:logout', () => {
            $log.info("tmSkillLevelDetail tip:logout");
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

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = this.dataService.returnLanguage();
        }, this);

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function (event, arg) {
            self.loadData();
        }, this);

        $scope.$on('$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
            if (!super.getGoingToState().includes("tmskillleveldetail") && !super.getGoingToState().includes("tmskillleveltraining") && !this.domain.saveDataDisable) {
                event.preventDefault();
                this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.initAttachmentBars();
        this.loadData();
    }

    initAttachmentBars () {
        this.commentAttachmentSetting = {
            "isViewOnly":          this.isTmSkillLevelViewOnly(),
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "isNotLegacy":         true
        };

        this.setupAttachBars( this.commentAttachmentSetting );
        this.domain.allAttachmentBarSettings = [ this.commentAttachmentSetting ];
    }

    loadCommentData () {
        if (this.domain && this.domain.selectedListRow) {
            this.commentAttachmentSetting.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.commentAttachmentSetting.businessUnit = this.domain.selectedListRow.businessUnit;
            if (this.domain.selectedListRow.isCommentTextRevised != "T" && this.domain.saveDataDisable) {
                if (this.domain.selectedListRow && this.domain.selectedListRow.skillLevelMtsn > 0) {
                    let memoRequestDto = {
                        "moduleType":   "G",
                        "rStatus":      "A",
                        "mtsn":         this.domain.selectedListRow.skillLevelMtsn,
                        "businessUnit": this.domain.selectedListRow.businessUnit
                    };
                    if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                        this.dataService.getMemo( memoRequestDto )
                            .then( data => {
                                this.commentsText = data.data.memoHtml;
                            } );
                    } else {
                        this.commentsText = "";
                    }
                } else {
                    this.commentsText = "";
                }
            } else {
                this.commentsText = this.domain.selectedListRow.commentText;
            }
        }
    }

    commentAttachmentSaveEvent(attachmentGrp) {
        this.domain.selectedListRow.attachmentGrp = attachmentGrp;
        this.domain.selectedListRow.isAttachmentModified = "T";
        this.dataModified();
    }

    commentsChanged() {
        this.domain.selectedListRow.isCommentTextRevised = "T";
        this.domain.selectedListRow.commentText = this.commentsText;
        this.dataModified();
    }

    dataModified () {
        if (!this.isTmSkillLevelViewOnly() ) {
            this.domain.dataChanged = true;
            // this.domain.recordModified = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            // this.domain.selectedListRow.isFirstReceiptModified = true;
        }
    }

    loadData() {
        if (this.domain.selectedListRow) {
            this.dateModified = this.domain.selectedListRow.dateModified ? this.dateToFrmtDateDetailed(this.domain.selectedListRow.dateModified) : null;
        }
        this.loadCommentData();
    }

    openAuditTrail() {
        this.scope.$emit("OPEN_AUDIT_TRAIL");
    }

    cleanup ( eventType, event ) {
        // return this.cleanupHandlerEvent ( eventType, event ) ;
    }

    getEditorConfigForComments() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.commentsChanged();
                }
            });
        };
        editorConfig.readOnly = 'vm.isTmSkillLevelViewOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.commentsText',
            "readOnly": 'vm.isTmSkillLevelViewOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default TmSkillLevelDetailController;
