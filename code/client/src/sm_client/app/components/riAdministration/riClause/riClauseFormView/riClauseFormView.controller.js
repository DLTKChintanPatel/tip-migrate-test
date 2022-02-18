// LINT_TAG D8D995775A8FE443741B52942D27F2286332495E5824942FF3C0D8EEC2D80EF0
'use strict';
import $log from 'hlog';
import RiClauseController from '../riClause.controller';

class RiClauseFormViewController extends RiClauseController {
    constructor(riClauseFormViewService, dataService, $state, riClauseDomain, $stateParams, $q, $scope, $location, $timeout, riClauseService, messageDialogBoxService) {
        super("riClauseFormView", riClauseService, dataService, $state, riClauseDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.riClauseFormViewService = riClauseFormViewService;
        let self = this;

        this.commentLoading = false;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewRiClauseRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('RI_CLAUSE_RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewRiClauseRecord());
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });

        $scope.$on('SAVE_RI_CLAUSE_CHANGES', (event) => {
            this.saveData();
        });
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if (this.userData.menuAccessMap.RIfrmGClauseCode92 && this.userData.menuAccessMap.RIfrmGClauseCode92.accessType == 'E' && this.record && this.userData.businessUnit == this.record.businessUnit) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
            this.initializeAttachmentBar();
            this.loadClauseComments();
        }, 0);
    }

    updateClauseCommentsText() {
        if (!this.commentLoading && this.unusedModel != this.record.clauseCommentsText) {
            this.record.clauseCommentsUpdated = true;
            this.record.clauseCommentsText = this.unusedModel;
            setTimeout(() => {
                this.dataModified();
            }, 0);
        }
    }

    loadClauseComments() {
        $('#clauseMemo').attr('contenteditable', !this.domain.isScreenReadOnly);
        if (this.record && !this.record.clauseCommentsUpdated) {
            let clauseCommentsRequestDto = {
                "moduleType":   "RI",
                "rStatus":      "A",
                "mtsn":         this.record.clauseMtsn,
                "businessUnit": this.record.businessUnit
            };
            if (clauseCommentsRequestDto.mtsn != null && clauseCommentsRequestDto.mtsn != 0) {
                this.riClauseFormViewService.getMemoText( clauseCommentsRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.commentLoading = true;
                        this.record.clauseCommentsUpdated = false;
                        this.record.clauseCommentsText = data.memoHtml;
                        this.unusedModel = data.memoHtml;
                        setTimeout(() => {
                            this.commentLoading = false;
                        }, 300);
                    }
                });
            } else {
                this.record.clauseCommentsUpdated = false;
                this.record.clauseCommentsText = '';
                this.unusedModel = "";
            }
        }
    }

    getNewRiClauseRecord() {
        return {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      'A',
            "revisedBy":    this.userData.loginId
        };
    }

    initializeAttachmentBar() {
        this.clauseAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly || this.domain.currentSelectedRecord.RStatus == "I",
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.record.businessUnit,
            "attachmentGrp":       this.record.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.clauseAttachmentSettings);
        this.domain.allAttachmentBarSettings = [ this.clauseAttachmentSettings ];
    }

    validationCheck() {
        if (!this.record.clauseCode || !this.record.clauseCode.trim()) {
            this.messageDialogBoxService.show(this.vari[0].MISSING_CLAUSE_CODE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#clauseCode').focus();
            });
            return true;
        }
        return false;
    }

    saveClauseAttachment(attachmentGrp) {
        this.record.attachmentGrp = attachmentGrp;
        this.dataModified();
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "clauseCode": {
                ...this.record
            },
            "isNew":        this.domain.newRecord,
            "textUpdated":  this.record.clauseCommentsUpdated,
            "memoText":     this.record.clauseCommentsText,
            "businessUnit": this.userData.businessUnit
        };

        this.riClauseFormViewService.saveOrUpdateClauseCode(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                if (data.message.includes("DUPLICATE")) {
                    let warningMessage = this.getVariMessage(data.message);
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    warningMessage = warningMessage.replace("%1%", this.vari[0].CLAUSE);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        $('#clauseCode').focus();
                    });
                } else {
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else if (data.clauseCode) {
                this.domain.currentSelectedRecord = data.clauseCode;
                let index = this.domain.originalGridData.findIndex(item => item.clauseCode == this.domain.currentSelectedRecord.clauseCode);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.clauseCode == this.domain.currentSelectedRecord.clauseCode);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                this.domain.createMapSource();
                this.clearFlags();
                this.Scope.$broadcast('RI_CLAUSE_RECORD_CHANGED');
            }
        });
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.recordEdited) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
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
                    self.updateClauseCommentsText();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.unusedModel',
            "readOnly": 'vm.domain.isScreenReadOnly || vm.domain.currentSelectedRecord.RStatus == "I"',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default RiClauseFormViewController;
