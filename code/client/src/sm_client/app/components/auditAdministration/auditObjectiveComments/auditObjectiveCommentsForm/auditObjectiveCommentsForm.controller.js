// LINT_TAG A000E4126CDB28A32C4446DE43AB8F21955A5A8DACB73C30F1FB7CA49DDBDD4A
'use strict';
import $log from 'hlog';
import AuditObjectiveCommentsController from '../auditObjectiveComments.controller';

class AuditObjectiveCommentsFormController extends AuditObjectiveCommentsController {
    constructor(auditObjectiveCommentsFormService, dataService, $state, auditobjectivecommentsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('auditObjectiveCommentsForm', dataService, auditobjectivecommentsdomain, auditObjectiveCommentsFormService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.auditObjectiveCommentsFormService = auditObjectiveCommentsFormService;

        var self = this;

        $scope.$on('AOC_RECORD_CHANGED', function (event, arg) {
            self.getMemo();
            $('#commentsMemo').attr('contenteditable', !self.domain.readOnly && !self.domain.notCurBU);
            // if (self.editorInstance) {
            //     if (self.domain.readOnly || self.domain.notCurBU) {
            //         self.editorInstance.option('readOnly', true);
            //     } else {
            //         self.editorInstance.option('readOnly', false);
            //     }
            // }
        });

        $scope.$on('AOC_RECORD_CREATE', function (event, arg) {
            self.createNewComment();
            // if (self.editorInstance) {
            //     if (self.domain.readOnly || self.domain.notCurBU) {
            //         self.editorInstance.option('readOnly', true);
            //     } else {
            //         self.editorInstance.option('readOnly', false);
            //     }
            // }
        });

        $scope.$on('AOC_RECORD_DELETE', function (event, arg) {
            self.getMemo();
        });

        $scope.$on('AOC_RECORD_SAVE', function (event, arg) {
            self.saveRecord();
        });

        $scope.$on('AOC_RECORD_CANCEL', function (event, arg) {
            self.changeCancel();
        });
        $log.info("state: ", this.state);
        if (this.state.params.isNew) {
            this.createNewComment();
            // if (self.editorInstance) {
            //     self.editorInstance.option('readOnly', false);
            // }
        } else {
            this.getMemo();
            // if (this.editorInstance) {
            //     if (this.domain.readOnly || this.domain.notCurBU) {
            //         this.editorInstance.option('readOnly', true);
            //     } else {
            //         this.editorInstance.option('readOnly', false);
            //     }
            // }
        }
    }

    getMemo() {
        if (this.domain.currentAOCRecord && this.domain.currentAOCRecord.objCommentMtsn) {
            let params = {};
            params.moduleType = "AM";
            params.rStatus = this.domain.currentAOCRecord.rStatus;
            params.mtsn = this.domain.currentAOCRecord.objCommentMtsn;
            params.businessUnit = this.domain.currentAOCRecord.businessUnit;

            let self = this;
            this.auditObjectiveCommentsFormService.getMemoText(params).then(data => {
                $log.info("getMemoText result: ", data);
                if (data.message) {
                    let warningMessage = self.getVariMessage(data.message);
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.currentAOCRecord.commentChanged = false;
                    self.domain.currentAOCRecord.memoText = data.memoHtml;
                    $('#commentsMemo').html(data.memoHtml);
                }
            });
        }
    }

    validateRecord() {
        let result = false;
        if (this.domain.currentAOCRecord) {
            let rec = this.domain.currentAOCRecord;
            if (rec.businessUnit && rec.shortDesc && rec.businessUnit == this.userData.businessUnit) {
                result = true;
            }
            if (!rec.shortDesc) {
                let warningMessage = this.vari[0].PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
        return result;
    }

    saveRecord() {
        if (this.validateRecord()) {
            let params = angular.copy(this.domain.currentAOCRecord);

            if (params.dateModified) {
                params.dateModified = this.frmtDateDetailedToDate(params.dateModified, true);
            }
            let memoTxt = this.domain.currentAOCRecord.memoText;
            let isNew = (params.amObjCommentsPk ? false : true);
            let self = this;
            this.saveObjComment(params).then(data => {
                $log.info("saveObjComment result: ", data);
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    warningMessage = warningMessage.replace("%1%", this.vari[0].AUDIT_OBJECTIVE_COMMENTS);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    data.objectiveComment.dateModified = this.dateToFrmtDateDetailedCorrectHours(data.objectiveComment.dateModified);
                    self.domain.setCurrentAOC(data.objectiveComment, self.userData.businessUnit);
                    this.domain.currentAOCRecord.memoText = memoTxt;
                    if (isNew) {
                        self.domain.currentRecordIndex = self.domain.aocListGridData.push(self.domain.origAOCRecord) - 1;
                    } else {
                        self.domain.aocListGridData[self.domain.currentRecordIndex] = self.domain.origAOCRecord;
                    }
                    if (this.state.params) {
                        this.state.params.isNew = false;
                    }
                }
            });
        }
    }

    enableRecord() {
        let params = angular.copy(this.domain.currentAOCRecord);
        params.rStatus = 'A';

        this.auditObjectiveCommentsFormService.saveComment().then(data => {
            self.domain.recordChanged = false;

            self.domain.aocListGridData.splice(self.domain.currentRecordIndex, 1);
            if (self.domain.aocListGridData.length == self.domain.currentRecordIndex) {
                self.domain.currentRecordIndex--;
            }
            self.domain.origAOCRecord = self.domain.aocListGridData[self.domain.currentRecordIndex];
            self.domain.currentAOCRecord = angular.copy(self.domain.origAOCRecord);
            self.getMemo();
        });
    }

    memoTextModified() {
        this.domain.currentAOCRecord.commentChanged = true;
        this.domain.recordChanged = true;
        this.domain.markChanged(true);
    }

    changeCancel() {
        this.domain.setCurrentAOC(this.domain.origAOCRecord, this.userData.businessUnit);
        if ( this.domain.currentAOCRecord ) {
            this.domain.currentAOCRecord.commentChanged = false;
        }
        this.domain.recordChanged = false;
        this.state.params.isNew = false;
        this.getMemo();
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.memoTextModified();
                }
            });
        };
        editorConfig.readOnly = 'vm.isCommentMemoReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentAOCRecord.memoText',
            "readOnly": 'vm.isCommentMemoReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isCommentMemoReadOnly() {
        let readOnly = (this.domain.readOnly || this.domain.notCurBU || this.domain.currentAOCRecord.rStatus == 'I') ? true : false;
        if (this.state.params.isNew) {
            readOnly = false;
        }
        return readOnly;
    }
}

export default AuditObjectiveCommentsFormController;
