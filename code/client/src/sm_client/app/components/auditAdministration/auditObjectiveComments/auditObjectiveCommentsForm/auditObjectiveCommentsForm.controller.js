// LINT_TAG BFABA2015CF6CD8A5F2C4EF66B15FAAD1B27CFA5A8CFEDCD7455E031B8BBCAC2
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
            $('#commentsMemo').attr('contenteditable', !self.domain.readOnly && !self.domain.notCurBU);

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
            $('#commentsMemo').attr('contenteditable', !self.domain.readOnly && !self.domain.notCurBU);
            // if (self.editorInstance) {
            //     if (self.domain.readOnly || self.domain.notCurBU) {
            //         self.editorInstance.option('readOnly', true);
            //     } else {
            //         self.editorInstance.option('readOnly', false);
            //     }
            // }
        });
        // let editable = document.getElementById('commentsMemo');
        // editable.addEventListener('input', () => {
        //     this.memoTextModified();
        // });
        $log.info("state: ", this.state);
        if (this.state.params.isNew) {
            this.createNewComment();
            // if (self.editorInstance) {
            //     self.editorInstance.option('readOnly', false);
            // }
            $('#commentsMemo').attr('contenteditable', true);
        } else {
            this.getMemo();
            $('#commentsMemo').attr('contenteditable', !this.domain.readOnly && !this.domain.notCurBU);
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
            params.businessUnit = this.userData.businessUnit;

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
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.setCurrentAOC(data.objectiveComment, self.userData.businessUnit);
                    this.domain.currentAOCRecord.memoText = memoTxt;
                    if (isNew) {
                        self.domain.currentRecordIndex = self.domain.aocListGridData.push(self.domain.origAOCRecord) - 1;
                    } else {
                        self.domain.aocListGridData[self.domain.currentRecordIndex] = self.domain.origAOCRecord;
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
        this.getMemo();
    }

    // getEditorConfig() {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 350;
    //     editorConfig.readOnly = self.domain.readOnly;
    //     editorConfig.onContentReady = (e) => {
    //         $log.info('onContentReady');
    //         let instance = e.component;
    //         self.editorInstance = e.component;
    //         let quillInstance = instance.getQuillInstance();
    //         quillInstance.on('text-change', function (delta, oldDelta, source) {
    //             if (source == 'user') {
    //                 self.domain.markChanged(true);
    //             }
    //         });
    //     };
    //     editorConfig.bindingOptions = {
    //         "value": 'vm.domain.currentAOCRecord.memoText'
    //     };
    //     return editorConfig;
    // }
                }

export default AuditObjectiveCommentsFormController;
