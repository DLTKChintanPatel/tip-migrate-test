// LINT_TAG B514A9299EB545DDAD710F0883D6BC4FC84CFD1390B6036B3976281076F73DFB
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

//insert code here
class AmPassFailCodeController extends ComponentController {
    constructor(name, dataService, ampassfailcodedomain, ampassfailcodeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, ampassfailcodedomain);
        this.domain = ampassfailcodedomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        this.state = $state;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.ampassfailcodeservice = ampassfailcodeservice;
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if (this.userData.menuAccessMap.AMfrmAmPassFailCodes398.accessType == 'E') {
            this.domain.readOnly = false;
        } else if (this.userData.menuAccessMap.AMfrmAmPassFailCodes398.accessType == 'V') {
            this.domain.readOnly = true;
        } else {
            // shouldn't be here
        }

        super.activate();

        var self = this;

        $scope.$on('tip:logout', () => {
            $log.info("amPassFailCode tip:logout");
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
                self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    setRecord(record) {
        this.domain.setCurrentAmPf(record, this.userData.businessUnit);
        this.relationScope.$broadcast('AMPF_RECORD_CHANGED');
    }

    // Navigation
    prevRecord() {
        if (this.domain.amPfMapList && this.domain.amPfMapList.length && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.amPfMapList[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.amPfMapList && this.domain.amPfMapList.length && this.domain.currentRecordIndex < this.domain.amPfMapList.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.amPfMapList[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.amPfMapList && this.domain.amPfMapList.length) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.amPfMapList[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.amPfMapList && this.domain.amPfMapList.length) {
            this.domain.currentRecordIndex = this.domain.amPfMapList.length - 1;
            this.setRecord(this.domain.amPfMapList[this.domain.currentRecordIndex]);
        }
    }

    allowPrev() {
        return this.domain.amPfMapList && this.domain.amPfMapList.length && this.domain.currentRecordIndex > 0 && !this.domain.recordChanged;
    }

    allowNext() {
        return this.domain.amPfMapList && this.domain.amPfMapList.length && this.domain.currentRecordIndex < (this.domain.amPfMapList.length - 1) && !this.domain.recordChanged;
    }

    createNewPfCode() {
        this.domain.currentAmPfRecord = {};
        this.domain.currentAmPfRecord.revisedBy = this.userData.loginId;
        this.domain.currentAmPfRecord.businessUnit = this.userData.businessUnit;
        this.domain.setNotCurBU(this.domain.currentAmPfRecord, this.userData.businessUnit);
        this.domain.markChanged(false);
    }

    addAmPassFailCode() {
        let params = {};
        params.isNew = true;
        this.$state.go('app.ampassfailcode.ampassfailcodeform', params, { "reload": 'app.ampassfailcode.ampassfailcodeform' });
        this.relationScope.$broadcast('AMPF_RECORD_CREATE');
    }

    clickDelete() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteAmPassFailCode();
            }
        });
    }

    deleteCurrentRow(self) {
        let index = self.domain.amPfListGridData.indexOf(self.domain.origAmPfRecord);
        if (index != -1) {
            self.domain.amPfListGridData.splice(index, 1);
        }
        self.domain.amPfMapList.splice(self.domain.currentRecordIndex, 1);
        if (self.domain.amPfMapList.length == self.domain.currentRecordIndex) {
            self.domain.currentRecordIndex--;
        }
        if (self.domain.currentRecordIndex > -1) {
            self.domain.setCurrentAmPf(self.domain.amPfMapList[self.domain.currentRecordIndex], self.userData.businessUnit);
        } else {
            self.domain.clearCurrent(self.userData.businessUnit);
        }
        this.relationScope.$broadcast('AMPF_RECORD_DELETE');
    }

    deleteAmPassFailCode() {
        let params = angular.copy(this.domain.currentAmPfRecord);
        params.rStatus = 'I';
        var self = this;
        this.saveAmPfCode(params).then(data => {
            $log.info("delete result: ", data);
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.deleteCurrentRow(self);
            }
        });
    }

    saveAmPassFailCode() {
        this.relationScope.$broadcast('AMPF_RECORD_SAVE');
    }

    saveAmPfCode(request) {
        return this.dataService.saveAmPassFailCode(request).then(result => result.data);
    }

    cancelChanges() {
        this.relationScope.$broadcast('AMPF_RECORD_CANCEL');
    }

    navToListTab() {
        this.$state.go('app.ampassfailcode.ampassfailcodelist');
    }

    reactivateAmPfCode() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PASS_OR_FAIL_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = angular.copy(this.domain.currentAmPfRecord);
                    params.rStatus = 'A';
                    params.reactivate = true;
                    var self = this;
                    this.saveAmPfCode(params).then(data => {
                        $log.info("Reactivate result: ", data);
                        if (data.message) {
                            let warningMessage = self.getVariMessage(data.message);
                            //DUPLICATE_RECORD_IN_OTHER_BU
                            warningMessage = warningMessage.replace("%1%", this.vari[0].PASS_OR_FAIL_CODE);
                            self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            self.deleteCurrentRow(self);
                        }
                    });
                }
            });
    }
}

export default AmPassFailCodeController;
