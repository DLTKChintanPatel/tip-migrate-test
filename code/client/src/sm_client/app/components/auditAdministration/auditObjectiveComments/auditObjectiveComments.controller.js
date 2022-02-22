// LINT_TAG FBE985EBEF54A89BF16C7AE2DF3B67599C5CF0422D04E3501C874B1534BE9397
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

//insert code here
class AuditObjectiveCommentsController extends ComponentController {
    constructor(name, dataService, auditobjectivecommentsdomain, auditObjectiveCommentsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, auditobjectivecommentsdomain);
        this.domain = auditobjectivecommentsdomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        this.state = $state;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.auditObjectiveCommentsService = auditObjectiveCommentsService;
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if (this.userData.menuAccessMap.AMfrmAmObjectiveComments398.accessType == 'E') {
            this.domain.readOnly = false;
        } else if (this.userData.menuAccessMap.AMfrmAmObjectiveComments398.accessType == 'V') {
            this.domain.readOnly = true;
        } else {
            // shouldn't be here
        }

        var self = this;

        $scope.$on('tip:logout', () => {
            $log.info("auditObjectiveComments tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.recordChanged) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#aocSaveWarningModal').modal('show');
            }
        });
    }

    setRecord(record) {
        this.domain.setCurrentAOC(record, this.userData.businessUnit);
        this.relationScope.$broadcast('AOC_RECORD_CHANGED');
        if (this.state.params) {
            this.state.params.isNew = false;
        }
    }

    // Navigation
    prevRecord() {
        if (this.domain.aocMapList && this.domain.aocMapList.length && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.aocMapList[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.aocMapList && this.domain.aocMapList.length && this.domain.currentRecordIndex < this.domain.aocMapList.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.aocMapList[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.aocMapList && this.domain.aocMapList.length) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.aocMapList[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.aocMapList && this.domain.aocMapList.length) {
            this.domain.currentRecordIndex = this.domain.aocMapList.length - 1;
            this.setRecord(this.domain.aocMapList[this.domain.currentRecordIndex]);
        }
    }

    allowPrev() {
        return this.domain.aocMapList && this.domain.aocMapList.length && this.domain.currentRecordIndex > 0 && !this.domain.recordChanged;
    }

    allowNext() {
        return this.domain.aocMapList && this.domain.aocMapList.length && this.domain.currentRecordIndex < (this.domain.aocMapList.length - 1) && !this.domain.recordChanged;
    }

    createNewComment() {
        this.domain.currentAOCRecord = {};
        this.domain.currentAOCRecord.whoModified = this.userData.loginId;
        // this.domain.currentAOCRecord.dateModified = new Date();
        this.domain.currentAOCRecord.businessUnit = this.userData.businessUnit;
        this.domain.currentAOCRecord.memoText = "";
        this.domain.setNotCurBU(this.domain.currentAOCRecord, this.userData.businessUnit);
        this.domain.markChanged(false);
    }

    addObjectiveComment() {
        let params = {};
        params.isNew = true;
        this.$state.go('app.auditobjectivecomments.auditobjectivecommentsform', params, { "reload": 'app.auditobjectivecomments.auditobjectivecommentsform' });
        this.relationScope.$broadcast('AOC_RECORD_CREATE');
    }

    clickDelete() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteObjectiveComment();
            }
        });
    }

    deleteCurrentRow(self) {
        self.domain.aocListGridData.splice(self.domain.currentRecordIndex, 1);
        if (self.domain.aocListGridData.length == self.domain.currentRecordIndex) {
            self.domain.currentRecordIndex--;
        }
        if (self.domain.currentRecordIndex > -1) {
            self.domain.setCurrentAOC(self.domain.aocListGridData[self.domain.currentRecordIndex], self.userData.businessUnit);
        } else {
            self.domain.clearCurrent(self.userData.businessUnit);
        }
        this.relationScope.$broadcast('AOC_RECORD_DELETE');
    }

    deleteObjectiveComment() {
        let params = angular.copy(this.domain.currentAOCRecord);
        params.rStatus = 'I';
        var self = this;
        this.saveObjComment(params).then(data => {
            $log.info("saveObjComment result: ", data);
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.deleteCurrentRow(self);
            }
        });
    }

    saveObjComment(request) {
        return this.dataService.saveAmObjectiveComment(request).then(result => result.data);
    }

    saveObjectiveComment() {
        this.relationScope.$broadcast('AOC_RECORD_SAVE');
    }

    cancelChanges() {
        this.relationScope.$broadcast('AOC_RECORD_CANCEL');
    }

    navToListTab() {
        this.$state.go('app.auditobjectivecomments.auditobjectivecommentslist');
    }

    reactivateComment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].AUDIT_OBJECTIVE_COMMENTS);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = angular.copy(this.domain.currentAOCRecord);
                    params.rStatus = 'A';
                    params.reactivate = true;
                    var self = this;
                    this.saveObjComment(params).then(data => {
                        $log.info("saveObjComment result: ", data);
                        if (data.message) {
                            let warningMessage = self.getVariMessage(data.message);
                            //DUPLICATE_RECORD_IN_OTHER_BU
                            warningMessage = warningMessage.replace("%1%", this.vari[0].AUDIT_OBJECTIVE_COMMENTS);
                            self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            self.deleteCurrentRow(self);
                        }
                    });
                }
            });
    }
}

export default AuditObjectiveCommentsController;
