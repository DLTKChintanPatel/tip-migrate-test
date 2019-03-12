// LINT_TAG DAEEBF1F721D057B1001EA6A544D03ECBC631307E45FCFC82340BD87A5212349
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
        });

        $scope.$on('AOC_RECORD_CREATE', function (event, arg) {
            self.createNewComment();
        });

        $scope.$on('AOC_RECORD_DELETE', function (event, arg) {
            self.deleteRecord();
        });

        $scope.$on('AOC_RECORD_SAVE', function (event, arg) {
            self.saveRecord();
        });

        $scope.$on('AOC_RECORD_CANCEL', function (event, arg) {
            self.changeCancel();
        });

        this.getMemo();
        
        
    }

    getMemo() {
        if (this.domain.currentAOCRecord && this.domain.currentAOCRecord.objCommentMtsn) {
            let params = {};
            params.moduleType = "AM";
            params.rStatus = this.domain.currentAOCRecord.rStatus;
            params.mtsn = this.domain.currentAOCRecord.objCommentMtsn;
            params.businessUnit = this.userData.businessUnit;

            let self = this;
            this.auditObjectiveCommentsFormService.getMemoText(params).then( data => {
                $log.info("getMemoText result: ", data);
                if(data.message) {
                    let warningMessage = self.getVariMessage(data.message);
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.currentAOCRecord.commentChanged = false;
                    self.domain.currentAOCRecord.memoText = data.memoHtml;
                }
            });
        }
        
    }

    validateRecord() {
        let result = false;
        if(this.domain.currentAOCRecord) {
            let rec = this.domain.currentAOCRecord;
            if(rec.businessUnit && rec.shortDesc && rec.businessUnit == this.userData.businessUnit) {
                result = true;
            }
            if(!rec.shortDesc) {
                let warningMessage = this.vari[0].PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
        return result;
    }

    saveRecord() {
        if(this.validateRecord()) {
            let params = angular.copy(this.domain.currentAOCRecord);
            let isNew = (params.amObjCommentsPk ? false : true);
            let self = this;
            this.auditObjectiveCommentsFormService.saveObjComment(params).then( data => {
                $log.info("saveObjComment result: ", data);
                if(data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.recordChanged = false;

                    self.domain.origAOCRecord = data.record;
                    self.domain.currentAOCRecord = angular.copy(self.domain.origAOCRecord);
                    
                    if(isNew) {
                        self.domain.currentRecordIndex = self.domain.aocListGridData.push(self.domain.origAOCRecord) - 1;
                    } else {
                        self.domain.aocListGridData[self.domain.currentRecordIndex] = self.domain.origAOCRecord;
                    }
                }
            });
        } else {

        }
    }

    deleteRecord() {
        let params = angular.copy(this.domain.currentAOCRecord);
        params.rStatus = 'I';

        this.auditObjectiveCommentsFormService.saveComment().then( data => {
            self.domain.recordChanged = false;

            self.domain.aocListGridData.splice(self.domain.currentRecordIndex, 1);
            if(self.domain.aocListGridData.length == self.domain.currentRecordIndex) {
                self.domain.currentRecordIndex--;
            }
            self.domain.origAOCRecord = self.domain.aocListGridData[self.domain.currentRecordIndex];
            self.domain.currentAOCRecord = angular.copy(self.domain.origAOCRecord);
            self.getMemo();
        });
    }

    enableRecord() {
        let params = angular.copy(this.domain.currentAOCRecord);
        params.rStatus = 'A';

        this.auditObjectiveCommentsFormService.saveComment().then( data => {
            self.domain.recordChanged = false;

            self.domain.aocListGridData.splice(self.domain.currentRecordIndex, 1);
            if(self.domain.aocListGridData.length == self.domain.currentRecordIndex) {
                self.domain.currentRecordIndex--;
            }
            self.domain.origAOCRecord = self.domain.aocListGridData[self.domain.currentRecordIndex];
            self.domain.currentAOCRecord = angular.copy(self.domain.origAOCRecord);
            self.getMemo();
        });
    }

    changeCancel() {
        this.domain.recordChanged = false;
        this.domain.currentAOCRecord = angular.copy(this.domain.origAOCRecord);
        this.getMemo();
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'vm.domain.readOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.markChanged(true);
                }
            });
        }
        editorConfig.bindingOptions = {
            value: 'vm.domain.currentAOCRecord.memoText'
        }
        return editorConfig;
    }

}

export default AuditObjectiveCommentsFormController;