// LINT_TAG 1E07D61A0167679DFE03105D40605ED054164717ECB9DD5675AA21054155B6EB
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
        
    }

    getMemo() {
        if (this.domain.currentAOCRecord && this.domain.currentAOCRecord.objCommentMtsn) {
            let params = {};
            params.moduleType = "AM";
            params.rStatus = this.domain.currentAOCRecord.rStatus;
            params.mtsn = this.domain.currentAOCRecord.objCommentMtsn;
            params.businessUnit = this.userData.businessUnit;

            this.auditObjectiveCommentsFormService.getMemoText().then( data => {
                self.domain.currentAOCRecord.commentChanged = false;
                self.domain.currentAOCRecord.memoText = data.memoHtml;
            });
        }
    }

    saveRecord() {
        let params = angular.copy(this.domain.currentAOCRecord);
        let isNew = (params.amObjCommentsPk ? false : true);
        let self = this;
        this.auditObjectiveCommentsFormService.saveComment().then( data => {
            self.domain.recordChanged = false;

            self.domain.origAOCRecord = data.record;
            self.domain.currentAOCRecord = angular.copy(self.domain.origAOCRecord);
            
            if(isNew) {
                self.domain.currentRecordIndex = self.domain.aocListGridData.push(self.domain.origAOCRecord) - 1;
            } else {
                self.domain.aocListGridData[self.domain.currentRecordIndex] = self.domain.origAOCRecord;
            }
        });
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

    markChanged(commentChanged) {
        this.domain.recordChanged = true;
        if(commentChanged) {
            this.domain.currentAOCRecord.commentChanged = true;
        }
    }

    createNewComment() {
        this.domain.currentAOCRecord = {};
        this.domain.currentAOCRecord.whoModified = this.userData.loginId;
        this.domain.currentAOCRecord.dateModified = new Date();
        this.domain.currentAOCRecord.businessUnit = this.userData.businessUnit;
        this.markChanged(false);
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