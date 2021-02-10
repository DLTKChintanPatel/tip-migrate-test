// LINT_TAG 3E8E4B61A94117C8F9C6FA0DF7B65D0CD7FDD7A8528684ADCAA6BB7FC91A82D
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class AcWorkDayController extends ComponentController {
    constructor(name, dataService, acworkdaydomain, acworkdayservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = acworkdaydomain;
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.acworkdayservice = acworkdayservice;
        this.messageDialogBoxService = messageDialogBoxService;

        this.userData = this.dataService.getUser().getUserData();

        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        super.activate();

        this.domain.viewOnly = this.userData.menuAccessMap.ACfrmGWorkDays332.accessType == 'E' ? false : true;

        let self = this;
        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });
    }

    allowPrev() {
        return (this.domain.currentGridResults && !this.domain.recordEdited && this.domain.currentRecordIndex > 0);
    }

    allowNext() {
        return (this.domain.currentGridResults && !this.domain.recordEdited && this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1));
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.getCurrentIdxRecord();
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.getCurrentIdxRecord();
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.getCurrentIdxRecord();
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        this.getCurrentIdxRecord();
    }

    getCurrentIdxRecord() {
        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
        this.scope.$broadcast('WORK_DAY_RECORD_CHANGE');
    }

    triggerNew() {
        angular.element('#addRange').modal('show');
    }

    triggerDelete() {
        let params = {
            'workDay': this.domain.currentSelectedRecord
        };
        this.dataService.deleteWorkDay(params).then( data => {
            $log.info("deleteWorkDay: ", data);
            let idx;
            if (data.data.success) {
                idx = this.domain.currentGridResults.indexOf(this.domain.currentSelectedRecord);
                if (idx >= 0) {
                    this.domain.currentGridResults.splice(idx, 1);
                }
                idx = this.domain.acwdGridData.indexOf(this.domain.currentSelectedRecord);
                if (idx >= 0) {
                    this.domain.acwdGridData.splice(idx, 1);
                }
                this.domain.currentSelectedRecord = (this.domain.currentGridResults.length > 0 ? this.domain.currentGridResults[0] : null);
                this.domain.currentRecordIndex = 0;
                this.scope.$broadcast('WORK_DAY_RECORD_CHANGE');
            }
        });
    }

    saveData() {
        this.scope.$broadcast('WORK_DAY_RECORD_SAVE');
    }

    cancelData() {
        this.scope.$broadcast('WORK_DAY_RECORD_CANCEL');
    }

    addRangeClickOk() {
        //validate
        if (!this.newStart) {
            let message = this.vari[0].ENTER_START_END;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                $('#sdate').focus();
            });
            return;
        }
        if (!this.newEnd) {
            let message = this.vari[0].ENTER_START_END;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                $('#edate').focus();
            });
            return;
        }
        if (this.newEnd < this.newStart) {
            let message = this.vari[0].END_BEFORE_START;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                $('#edate').focus();
            });
            return;
        }
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.rangeStart = this.dateToFrmtDate(this.newStart);
        params.rangeEnd = this.dateToFrmtDate(this.newEnd);
        params.sun = this.sun;
        params.mon = this.mon;
        params.tue = this.tue;
        params.wed = this.wed;
        params.thu = this.thu;
        params.fri = this.fri;
        params.sat = this.sat;
        var self = this;
        this.dataService.newWorkDays(params).then( data => {
            $log.info("addRangeClickOK: ", data);
            if (data.data.message) {
                let warningMessage = self.getVariMessage(data.data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    if (self.sdate) {
                        $('#edate').focus();
                    } else {
                        $('#sdate').focus();
                    }
                });
            } else {
                self.domain.acwdGridData = data.data.records;
                self.acwdGridData = self.domain.getGridData();
                self.domain.currentRecordIndex = 0;
                if (data.records && data.records.length > 0) {
                    self.domain.currentSelectedRecord = data.records[0];
                } else {
                    self.domain.currentSelectedRecord = null;
                }
                angular.element('#addRange').modal('hide');
                self.scope.$broadcast('WORK_DAY_RECORD_CREATED');
            }
        });
    }
}

export default AcWorkDayController;
